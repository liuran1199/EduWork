import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { mkdtemp, mkdir, writeFile, readFile, readdir, rename, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createSubmissionBridge, cleanSubmission, SUBMISSION_LIMITS } from '../../dsh-plugins/client-ui-extensions/lib/submission-service.js'

const submission = () => ({
  name: '@cppu/dsh-example', version: '1.0.0', titleZh: '示例插件', titleEn: 'Example plugin',
  descriptionZh: '一句话说明。', descriptionEn: 'One sentence.', author: '示例作者', license: 'MIT',
  homepage: 'https://example.test/plugin', repositoryUrl: 'https://example.test/repo', changelog: '首次提交',
  enginesDsh: '>=0.3.0-rc.5', usage: '安装后在扩展页启用。',
  permissions: { network: false, files: false, commands: false, credentials: false, dataUpload: false, background: false, notifications: false },
  selfTest: { testedVersion: '0.1.0-dev.20270101.4', platforms: ['windows'], knownIssues: '', uosSupport: 'untested' },
})

function backend(responder) {
  const calls = []
  const accounts = {
    async authorizedFetch(profileID, endpoint, init, authorization) {
      const payload = JSON.parse(init.body)
      calls.push({ profileID, endpoint, method: init.method, headers: init.headers, payload, authorization })
      const answer = await responder(payload, calls.length)
      if (answer instanceof Error) throw answer
      return new Response(JSON.stringify(answer.body ?? answer), { status: answer.status ?? 200, headers: { 'content-type': 'application/json' } })
    },
  }
  return { calls, accounts }
}

function bridgeWith(accounts, options = {}) {
  return createSubmissionBridge({ getAccounts: () => accounts, profileID: 'cppu-ai', gatewayUrl: 'https://school.example', ...options })
}

async function call(bridge, input) { return JSON.parse(await bridge.request(JSON.stringify(input))) }

async function upload(bridge, kind, name, bytes) {
  const begin = await call(bridge, { action: 'upload.begin', kind, name, size: bytes.length })
  assert.equal(begin.ok, true, JSON.stringify(begin))
  for (let offset = 0; offset < bytes.length; offset += SUBMISSION_LIMITS.chunkBytes) {
    const part = bytes.subarray(offset, offset + SUBMISSION_LIMITS.chunkBytes)
    const result = await call(bridge, { action: 'upload.chunk', uploadId: begin.uploadId, data: part.toString('base64') })
    assert.equal(result.ok, true, JSON.stringify(result))
  }
  const finish = await call(bridge, { action: 'upload.finish', uploadId: begin.uploadId })
  assert.equal(finish.ok, true, JSON.stringify(finish))
  return begin.uploadId
}

const ZIP = Buffer.concat([Buffer.from([0x50, 0x4b, 0x03, 0x04]), Buffer.from('synthetic zip payload')])
const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00])
const WEBP = Buffer.concat([Buffer.from('RIFF'), Buffer.alloc(4), Buffer.from('WEBP'), Buffer.alloc(4)])

test('the host forwards submissions with the signed-in OIDC profile and never exposes a token', async () => {
  const { calls, accounts } = backend(payload => payload.files
    ? { ok: true, submission: { id: 'sub-1', status: 'submitted', fields: submission() } }
    : { ok: true, submissions: [{ id: 'sub-1', status: 'submitted' }] })
  const bridge = bridgeWith(accounts)
  const source = await upload(bridge, 'source', 'demo.zip', ZIP)
  const icon = await upload(bridge, 'icon', 'icon.png', PNG)
  const shot = await upload(bridge, 'screenshot', 'shot.webp', WEBP)
  const created = await call(bridge, { action: 'create', submission: submission(), uploads: { source, icon, screenshots: [shot] } })
  assert.equal(created.ok, true)
  assert.equal(created.submission.id, 'sub-1')
  assert.equal(calls.length, 1)
  const sent = calls[0]
  assert.equal(sent.profileID, 'cppu-ai')
  assert.equal(sent.endpoint, 'https://school.example/plugins/api/plugin-submissions/create')
  assert.equal(sent.method, 'POST')
  assert.equal(sent.headers['content-type'], 'application/json')
  assert.equal(sent.authorization.retryUnauthorized, true)
  assert.equal(sent.authorization.issuerServicePath, '/plugins/api/plugin-submissions/create')
  assert.equal(sent.payload.submission.name, '@cppu/dsh-example')
  assert.equal(sent.payload.submission.permissions.network, false)
  assert.equal(sent.payload.files.source.name, 'demo.zip')
  assert.equal(sent.payload.files.source.base64, ZIP.toString('base64'))
  assert.equal(sent.payload.files.icon.name, 'icon.png')
  assert.equal(sent.payload.files.screenshots.length, 1)
  assert.equal(sent.payload.files.screenshots[0].name, 'shot.webp')
  assert.equal(bridge.pendingCount(), 0)
  const listed = await call(bridge, { action: 'list' })
  assert.deepEqual(listed.submissions, [{ id: 'sub-1', status: 'submitted' }])
  assert.equal(calls[1].endpoint, 'https://school.example/plugins/api/plugin-submissions/list')
  assert.deepEqual(calls[1].payload, {})
})

test('revise can reuse old files or replace only one file, and comment/withdraw use their own routes', async () => {
  const { calls, accounts } = backend(payload => {
    if (payload.id === 'sub-1' && payload.files) return { ok: true, submission: { id: 'sub-2', previousId: 'sub-1', status: 'submitted' } }
    if (payload.id === 'sub-1' && payload.message) return { ok: true, submission: { id: 'sub-1', status: 'precheck-passed' } }
    if (payload.id === 'sub-1') return { ok: true, submission: { id: 'sub-1', status: 'withdrawn' } }
    return { ok: true, submission: { id: 'sub-1', status: 'needs-changes', fields: submission() } }
  })
  const bridge = bridgeWith(accounts)
  const icon = await upload(bridge, 'icon', 'icon.png', PNG)
  const revised = await call(bridge, { action: 'revise', id: 'sub-1', submission: { ...submission(), version: '1.0.1' }, uploads: { icon } })
  assert.equal(revised.ok, true)
  assert.equal(revised.submission.id, 'sub-2')
  assert.equal(calls[0].endpoint.endsWith('/revise'), true)
  assert.equal(calls[0].payload.files.icon.name, 'icon.png')
  assert.equal(calls[0].payload.files.source, undefined)
  const noFiles = await call(bridge, { action: 'revise', id: 'sub-1', submission: submission() })
  assert.equal(noFiles.ok, true)
  assert.equal(Object.hasOwn(calls[1].payload, 'files'), false)
  const noted = await call(bridge, { action: 'comment', id: 'sub-1', message: '  已补充说明  ' })
  assert.equal(noted.ok, true)
  assert.equal(calls[2].endpoint.endsWith('/comment'), true)
  assert.deepEqual(calls[2].payload, { id: 'sub-1', message: '已补充说明' })
  assert.equal(calls[2].authorization.issuerServicePath, '/plugins/api/plugin-submissions/comment')
  const withdrawn = await call(bridge, { action: 'withdraw', id: 'sub-1' })
  assert.equal(withdrawn.ok, true)
  assert.equal(calls[3].endpoint.endsWith('/withdraw'), true)
  assert.deepEqual(calls[3].payload, { id: 'sub-1' })
})

test('the limited upload store rejects oversize, wrong-type, mismatched or expired uploads', async () => {
  const { accounts } = backend(() => ({ ok: true }))
  let clock = 1000
  const bridge = bridgeWith(accounts, { now: () => clock, limits: SUBMISSION_LIMITS })
  const tooLarge = await call(bridge, { action: 'upload.begin', kind: 'source', name: 'big.zip', size: SUBMISSION_LIMITS.sourceBytes + 1 })
  assert.equal(tooLarge.code, 'FILE_TOO_LARGE')
  const badKind = await call(bridge, { action: 'upload.begin', kind: 'plugin', name: 'x.zip', size: 10 })
  assert.equal(badKind.code, 'INVALID_UPLOAD')
  const wrongName = await call(bridge, { action: 'upload.begin', kind: 'source', name: 'x.tar', size: 10 })
  assert.equal(wrongName.code, 'INVALID_FIELDS')
  const tiny = await call(bridge, { action: 'upload.begin', kind: 'icon', name: 'icon.svg', size: 5 })
  assert.equal(tiny.ok, true)
  const over = await call(bridge, { action: 'upload.chunk', uploadId: tiny.uploadId, data: Buffer.from('123456').toString('base64') })
  assert.equal(over.code, 'INVALID_UPLOAD')
  const badBase64 = await call(bridge, { action: 'upload.chunk', uploadId: tiny.uploadId, data: 'not base64!' })
  assert.equal(badBase64.code, 'INVALID_UPLOAD')
  clock += SUBMISSION_LIMITS.uploadTtlMs + 1
  const expired = await call(bridge, { action: 'upload.chunk', uploadId: tiny.uploadId, data: Buffer.from('1234').toString('base64') })
  assert.equal(expired.code, 'UPLOAD_EXPIRED')
  const fakeZip = await call(bridge, { action: 'upload.begin', kind: 'source', name: 'fake.zip', size: 3 })
  await call(bridge, { action: 'upload.chunk', uploadId: fakeZip.uploadId, data: Buffer.from('abc').toString('base64') })
  const badMagic = await call(bridge, { action: 'upload.finish', uploadId: fakeZip.uploadId })
  assert.equal(badMagic.code, 'INVALID_FILE')
  const fakePng = await call(bridge, { action: 'upload.begin', kind: 'icon', name: 'icon.png', size: 3 })
  await call(bridge, { action: 'upload.chunk', uploadId: fakePng.uploadId, data: Buffer.from('abc').toString('base64') })
  const badIcon = await call(bridge, { action: 'upload.finish', uploadId: fakePng.uploadId })
  assert.equal(badIcon.code, 'INVALID_FILE')
  const svg = await upload(bridge, 'icon', 'icon.svg', Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"/>'))
  assert.equal(typeof svg, 'string')
})

test('too many screenshots and missing/invalid fields are rejected before any backend call', async () => {
  const { calls, accounts } = backend(() => ({ ok: true }))
  const bridge = bridgeWith(accounts)
  const shots = []
  for (let index = 0; index < 4; index++) shots.push(await upload(bridge, 'screenshot', `shot${index}.png`, PNG))
  const tooMany = await call(bridge, { action: 'create', submission: submission(), uploads: { screenshots: shots } })
  assert.equal(tooMany.code, 'INVALID_FIELDS')
  assert.equal(calls.length, 0)
  const source = await upload(bridge, 'source', 'demo.zip', ZIP)
  const missing = await call(bridge, { action: 'create', submission: { ...submission(), titleEn: '' }, uploads: { source } })
  assert.equal(missing.code, 'INVALID_FIELDS')
  const badName = await call(bridge, { action: 'create', submission: { ...submission(), name: 'Example Plugin' }, uploads: { source } })
  assert.equal(badName.code, 'INVALID_FIELDS')
  const badVersion = await call(bridge, { action: 'create', submission: { ...submission(), version: '1.0' }, uploads: { source } })
  assert.equal(badVersion.code, 'INVALID_FIELDS')
  const badHome = await call(bridge, { action: 'create', submission: { ...submission(), homepage: 'ftp://example.test' }, uploads: { source } })
  assert.equal(badHome.code, 'INVALID_FIELDS')
  const noPlatforms = await call(bridge, { action: 'create', submission: { ...submission(), selfTest: { ...submission().selfTest, platforms: [] } }, uploads: { source } })
  assert.equal(noPlatforms.code, 'INVALID_FIELDS')
  const ok = await call(bridge, { action: 'create', submission: submission(), uploads: { source } })
  // The fake backend answered {ok:true} without a record, which is still success.
  assert.equal(ok.ok, true)
  assert.equal(calls.length, 1)
})

test('cleanSubmission trims text and rejects malformed permission declarations', () => {
  const cleaned = cleanSubmission({ ...submission(), titleZh: '  标题  ', permissions: { ...submission().permissions, network: true, networkTargets: '  api.example.test  ' } })
  assert.equal(cleaned.titleZh, '标题')
  assert.equal(cleaned.permissions.network, true)
  assert.equal(cleaned.permissions.networkTargets, 'api.example.test')
  assert.throws(() => cleanSubmission({ ...submission(), permissions: { ...submission().permissions, network: 'yes' } }), /权限声明格式不正确/)
  assert.throws(() => cleanSubmission({ ...submission(), permissions: undefined }), /权限声明/)
  assert.throws(() => cleanSubmission({ ...submission(), selfTest: { ...submission().selfTest, uosSupport: 'maybe' } }), /UOS/)
})

test('authentication and API failures become bounded, displayable codes', async () => {
  const login = new Error('sign in'); login.code = 'oidc_login_required'
  const denied = new Error('denied'); denied.code = 'oidc_authorized_origin_denied'
  const thrown = bridgeWith({ authorizedFetch: async () => { throw login } })
  assert.deepEqual(await call(thrown, { action: 'list' }), { ok: false, code: 'NOT_CONNECTED', message: '请先完成学校统一身份认证登录。' })
  const originDenied = bridgeWith({ authorizedFetch: async () => { throw denied } })
  assert.equal((await call(originDenied, { action: 'list' })).code, 'NOT_CONFIGURED')
  const missing = bridgeWith(undefined)
  assert.equal((await call(missing, { action: 'list' })).code, 'NOT_READY')
  const http = backend(() => ({ status: 422, body: { ok: false, code: 'validation_failed', message: '版本格式不正确' } }))
  const refused = await call(bridgeWith(http.accounts), { action: 'list' })
  assert.deepEqual(refused, { ok: false, code: 'validation_failed', message: '版本格式不正确' })
  const tooBig = backend(() => ({ status: 413, body: {} }))
  assert.equal((await call(bridgeWith(tooBig.accounts), { action: 'list' })).code, 'FILE_TOO_LARGE')
  const unauth = backend(() => ({ status: 401, body: {} }))
  assert.equal((await call(bridgeWith(unauth.accounts), { action: 'list' })).code, 'NOT_CONNECTED')
  const nonJson = backend(() => '<html>bad gateway</html>')
  assert.equal((await call(bridgeWith(nonJson.accounts), { action: 'list' })).code, 'BAD_RESPONSE')
})

test('the client never handles the OIDC token and the Host exposes a bounded Typert entry', () => {
  const root = new URL('../../dsh-plugins/client-ui-extensions/', import.meta.url)
  const read = path => readFileSync(fileURLToPath(new URL(path, root)), 'utf8')
  const client = read('src/submission-ui.js')
  const main = read('src/client.js')
  assert.doesNotMatch(client, /access_token|refresh_token|Authorization|Bearer /)
  assert.doesNotMatch(main, /access_token|refresh_token|Authorization|Bearer /)
  assert.match(client, /\/api\/cppuPluginSubmissions\/request/)
  assert.match(client, /cppuPluginSubmissions\/request/)
  assert.match(read('lib/typert.host.js'), /cppuPluginSubmissions\/request/)
  assert.match(read('lib/index.js'), /authorizedFetch|createSubmissionBridge/)
  const manifest = JSON.parse(read('package.json'))
  assert.equal(manifest.exports['./typert'], './lib/typert.host.js')
  assert.ok(manifest.peerDependencies['@deepseek-ai/dsh-typert-protocol'])
  assert.match(read('lib/strings.js'), /提交插件到警大插件市场/)
})

test('safe mode can explicitly disable optional bundles in the normal profile with backups', async t => {
  const home = await mkdtemp(join(tmpdir(), 'eduwork-safe-recovery-'))
  t.after(() => rm(home, { recursive: true, force: true }))
  const profiles = join(home, 'profiles')
  const safeDir = join(profiles, 'desktop-017-safe')
  const normalDir = join(profiles, 'desktop-017')
  await mkdir(safeDir, { recursive: true })
  await mkdir(normalDir, { recursive: true })
  const required = ['@deepseek-ai/dsh-base', '@deepseek-ai/dsh-web-app', '@eduwork/dsh-memory', '@eduwork/dsh-academic-calendar', '@eduwork/generated-profile']
  const normalBefore = ['@deepseek-ai/dsh-base', '@deepseek-ai/dsh-web-app', '@eduwork/dsh-memory', '@eduwork/dsh-academic-calendar', 'dshmarket', '@eduwork/dsh-annotation', '@eduwork/generated-profile']
  await writeFile(join(safeDir, 'package.json'), JSON.stringify({ name: 'eduwork-desktop-profile', dsh: { profile: { bundles: required } } }))
  await writeFile(join(normalDir, 'package.json'), JSON.stringify({ name: 'eduwork-desktop-profile', eduwork: { optionalBundles: ['dshmarket', '@eduwork/dsh-annotation'] }, dsh: { profile: { bundles: normalBefore } } }))
  await writeFile(join(normalDir, 'cordis.patch.yml'), '- id: suspicious-plugin\n  disabled: false\n')
  const calls = []
  const sanitize = async (bin, dir, bundles) => {
    calls.push({ bin, dir, bundles })
    await rename(join(dir, 'cordis.patch.yml'), join(dir, 'cordis.patch.yml.bak-test'))
    const manifest = JSON.parse(await readFile(join(dir, 'package.json'), 'utf8'))
    manifest.dsh.profile.bundles = [...bundles]
    await writeFile(join(dir, 'package.json'), JSON.stringify(manifest, null, 2) + '\n')
    return join(dir, 'cordis.patch.yml.bak-test')
  }
  const bridge = createSubmissionBridge({
    getAccounts: () => undefined, gatewayUrl: 'https://school.example', isSafeMode: () => true, dshHome: () => home, sanitizeProfile: sanitize,
  })
  assert.deepEqual(await call(bridge, { action: 'recovery.status' }), { ok: true, safeMode: true, recoveryAvailable: true })
  const result = await call(bridge, { action: 'recovery.disableOptionalBundles' })
  assert.equal(result.ok, true)
  assert.equal(result.restartRequired, true)
  assert.deepEqual(result.bundles, required)
  assert.equal(calls.length, 1)
  assert.equal(calls[0].bin, 'dsh')
  assert.equal(calls[0].dir, normalDir)
  assert.deepEqual(calls[0].bundles, required)
  const manifest = JSON.parse(await readFile(join(normalDir, 'package.json'), 'utf8'))
  assert.deepEqual(manifest.dsh.profile.bundles, required)
  // Installation metadata is preserved so a later normal launch does not seed
  // default-enabled optional bundles back over the recovery decision.
  assert.deepEqual(manifest.eduwork.optionalBundles, ['dshmarket', '@eduwork/dsh-annotation'])
  const files = await readdir(normalDir)
  assert.ok(files.some(name => name.startsWith('package.json.bak-safe-recovery-')))
  assert.ok(files.includes('cordis.patch.yml.bak-test'))
  assert.equal(files.includes('cordis.patch.yml'), false)
  assert.ok(result.backups.some(name => name.startsWith('package.json.bak-safe-recovery-')))
  assert.ok(result.backups.includes('cordis.patch.yml.bak-test'))
  assert.equal((await readFile(join(normalDir, 'cordis.patch.yml.bak-test'), 'utf8')).includes('suspicious-plugin'), true)
  // The safe profile itself is only a source of the required bundle list.
  assert.deepEqual(JSON.parse(await readFile(join(safeDir, 'package.json'), 'utf8')).dsh.profile.bundles, required)
  const normalBridge = createSubmissionBridge({ getAccounts: () => undefined, gatewayUrl: 'https://school.example', isSafeMode: () => false, dshHome: () => home })
  assert.deepEqual(await call(normalBridge, { action: 'recovery.status' }), { ok: true, safeMode: false, recoveryAvailable: false })
  assert.equal((await call(normalBridge, { action: 'recovery.disableOptionalBundles' })).code, 'INVALID_STATE')
})
