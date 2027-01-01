// Host-only bridge for school plugin submissions. The renderer never sees an
// OIDC token: it uploads file chunks to this Host, which forwards them to the
// school submission API with the signed-in account's access token. Files are
// stored and forwarded only; nothing here executes or extracts submitted code.
import { randomUUID } from 'node:crypto'
import { existsSync } from 'node:fs'
import { copyFile, readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const SUBMISSION_PROFILE_ID = 'cppu-ai'
export const SUBMISSION_GATEWAY_URL = 'https://jdwork.cppu.edu.cn'
export const SUBMISSION_API_PATH = '/plugins/api/plugin-submissions'

export const SUBMISSION_LIMITS = Object.freeze({
  sourceBytes: 10 * 1024 * 1024,
  iconBytes: 32 * 1024,
  screenshotBytes: 2 * 1024 * 1024,
  screenshots: 3,
  chunkBytes: 128 * 1024,
  uploadTtlMs: 30 * 60 * 1000,
  pendingUploads: 12,
  requestBytes: 24 * 1024 * 1024,
  responseCharacters: 4 * 1024 * 1024,
})

const LIMIT_FOR_KIND = Object.freeze({ source: 'sourceBytes', icon: 'iconBytes', screenshot: 'screenshotBytes' })
const IMAGE_EXTENSIONS = /\.(?:png|jpe?g|webp)$/i
const SOURCE_EXTENSIONS = /\.zip$/i
const NAME_PATTERN = /^[^\\/:*?"<>|\u0000-\u001f]{1,200}$/
const PACKAGE_PATTERN = /^(?:@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*$/
const SEMVER_PATTERN = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/
const TEXT_FIELDS = Object.freeze({
  name: [214, true], version: [64, true], titleZh: [160, true], titleEn: [160, true],
  descriptionZh: [3000, true], descriptionEn: [3000, true], author: [160, true], license: [100, true],
  homepage: [500, true], repositoryUrl: [500, false], changelog: [6000, true], enginesDsh: [160, true],
  usage: [12000, true],
})
const PERMISSION_FLAGS = Object.freeze(['network', 'files', 'commands', 'credentials', 'dataUpload', 'background', 'notifications'])
const PERMISSION_TEXT = Object.freeze({ networkTargets: 1000, fileScope: 1000, dataDestination: 1000 })

export class SubmissionError extends Error {
  constructor(code, message) { super(message); this.name = 'SubmissionError'; this.code = code }
}
const fail = (code, message) => { throw new SubmissionError(code, message) }

function normalizeGateway(value) {
  let url
  try { url = new URL(value) } catch { fail('NOT_CONFIGURED', '插件提交服务地址配置不正确。') }
  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash) {
    fail('NOT_CONFIGURED', '插件提交服务必须使用 HTTPS 地址。')
  }
  return url.origin + url.pathname.replace(/\/+$/, '')
}

function textField(raw, key, max, required) {
  const value = raw[key]
  if (value === undefined || value === null || value === '') {
    if (required) fail('INVALID_FIELDS', '请填写所有必填项。')
    return ''
  }
  if (typeof value !== 'string') fail('INVALID_FIELDS', `字段格式不正确：${key}`)
  const text = value.trim()
  if (!text && required) fail('INVALID_FIELDS', '请填写所有必填项。')
  if (text.length > max) fail('INVALID_FIELDS', `字段内容过长：${key}`)
  return text
}

function webAddress(value) {
  if (!/^https?:\/\//i.test(value)) fail('INVALID_FIELDS', '主页或仓库地址需以 http:// 或 https:// 开头。')
  try { new URL(value) } catch { fail('INVALID_FIELDS', '主页或仓库地址格式不正确。') }
  return value
}

function cleanPermissions(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) fail('INVALID_FIELDS', '请填写权限声明。')
  const out = {}
  for (const key of PERMISSION_FLAGS) {
    if (raw[key] !== undefined && typeof raw[key] !== 'boolean') fail('INVALID_FIELDS', `权限声明格式不正确：${key}`)
    out[key] = raw[key] === true
  }
  for (const [key, max] of Object.entries(PERMISSION_TEXT)) {
    const value = raw[key] ?? ''
    if (typeof value !== 'string') fail('INVALID_FIELDS', `权限说明格式不正确：${key}`)
    if (value.trim().length > max) fail('INVALID_FIELDS', `权限说明内容过长：${key}`)
    out[key] = value.trim()
  }
  return out
}

function cleanSelfTest(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) fail('INVALID_FIELDS', '请填写自测记录。')
  const testedVersion = textField({ testedVersion: raw.testedVersion }, 'testedVersion', 120, true)
  if (!Array.isArray(raw.platforms) || raw.platforms.length < 1 || raw.platforms.length > 8) fail('INVALID_FIELDS', '请选择至少一个自测平台。')
  const platforms = [...new Set(raw.platforms.map(value => {
    if (typeof value !== 'string' || !value.trim() || value.length > 40) fail('INVALID_FIELDS', '自测平台格式不正确。')
    return value.trim()
  }))]
  const knownIssues = raw.knownIssues ?? ''
  if (typeof knownIssues !== 'string' || knownIssues.trim().length > 4000) fail('INVALID_FIELDS', '已知问题内容过长。')
  const uosSupport = raw.uosSupport ?? 'untested'
  if (!['tested', 'unsupported', 'untested'].includes(uosSupport)) fail('INVALID_FIELDS', 'UOS 自测状态格式不正确。')
  return { testedVersion, platforms, knownIssues: knownIssues.trim(), uosSupport }
}

// Validate and whitelist the form. The backend validates the same values again;
// this keeps malformed or oversized renderer input from leaving this Host.
export function cleanSubmission(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) fail('INVALID_FIELDS', '提交内容格式不正确。')
  const out = {}
  for (const [key, [max, required]] of Object.entries(TEXT_FIELDS)) out[key] = textField(raw, key, max, required)
  if (!PACKAGE_PATTERN.test(out.name)) fail('INVALID_FIELDS', '插件名称需为 npm 包名格式（如 @cppu/dsh-example）。')
  if (!SEMVER_PATTERN.test(out.version)) fail('INVALID_FIELDS', '版本号需为精确的 SemVer（如 1.0.0）。')
  webAddress(out.homepage)
  if (out.repositoryUrl && !/^(?:https?:\/\/|git@)/i.test(out.repositoryUrl)) fail('INVALID_FIELDS', '仓库地址格式不正确。')
  out.permissions = cleanPermissions(raw.permissions)
  out.selfTest = cleanSelfTest(raw.selfTest)
  return out
}

function cleanFileName(value, kind) {
  if (typeof value !== 'string' || !NAME_PATTERN.test(value)) fail('INVALID_FIELDS', '文件名不正确。')
  if (kind === 'source' && !SOURCE_EXTENSIONS.test(value)) fail('INVALID_FIELDS', '源码/安装包需为 .zip 文件。')
  if (kind === 'icon' && !(IMAGE_EXTENSIONS.test(value) || /\.svg$/i.test(value))) fail('INVALID_FIELDS', '图标需为 SVG/PNG/JPEG/WebP 文件。')
  if (kind === 'screenshot' && !IMAGE_EXTENSIONS.test(value)) fail('INVALID_FIELDS', '截图需为 PNG/JPEG/WebP 文件。')
  return value
}

function decodeBase64(value) {
  if (typeof value !== 'string' || value.length === 0 || value.length % 4 !== 0 || !/^[A-Za-z0-9+/]+={0,2}$/.test(value)) {
    fail('INVALID_UPLOAD', '上传数据格式不正确。')
  }
  const bytes = Buffer.from(value, 'base64')
  if (bytes.toString('base64') !== value) fail('INVALID_UPLOAD', '上传数据校验失败。')
  return bytes
}

function verifyFileMagic(kind, name, bytes) {
  if (kind === 'source' && !(bytes[0] === 0x50 && bytes[1] === 0x4b)) fail('INVALID_FILE', '源码/安装包需要是有效的 zip 文件。')
  const extension = (name.slice(name.lastIndexOf('.') + 1) || '').toLowerCase()
  if (extension === 'png' && !(bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47)) fail('INVALID_FILE', '图片文件内容与扩展名不一致。')
  if ((extension === 'jpg' || extension === 'jpeg') && !(bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff)) fail('INVALID_FILE', '图片文件内容与扩展名不一致。')
  if (extension === 'webp' && !(bytes.subarray(0, 4).toString('latin1') === 'RIFF' && bytes.subarray(8, 12).toString('latin1') === 'WEBP')) fail('INVALID_FILE', '图片文件内容与扩展名不一致。')
}

export function createSubmissionBridge({
  getAccounts = () => undefined, profileID = SUBMISSION_PROFILE_ID, gatewayUrl = SUBMISSION_GATEWAY_URL,
  now = () => Date.now(), limits = SUBMISSION_LIMITS,
  isSafeMode = () => process.env.EDUWORK_SAFE_MODE_ACTIVE === '1',
  dshHome = () => process.env.DSH_HOME, sanitizeProfile = null,
} = {}) {
  const gateway = normalizeGateway(gatewayUrl)
  const uploads = new Map()
  let disposed = false

  const cleanup = () => {
    const threshold = now() - limits.uploadTtlMs
    for (const [id, upload] of uploads) if (upload.createdAt < threshold) uploads.delete(id)
  }
  const upload = (id) => {
    cleanup()
    const entry = typeof id === 'string' ? uploads.get(id) : undefined
    if (!entry) fail('UPLOAD_EXPIRED', '上传已过期，请重新选择文件。')
    return entry
  }

  // Safe mode keeps the normal profile byte-for-byte untouched. Recovery is
  // offered only as an explicit, backed-up action from the safe profile.
  const safeRecoveryPaths = () => {
    const home = dshHome()
    if (typeof home !== 'string' || !home) return undefined
    const profiles = join(home, 'profiles')
    for (const [safeName, normalName] of [['desktop-017-safe', 'desktop-017'], ['desktop-safe', 'desktop']]) {
      const safeDir = join(profiles, safeName)
      if (existsSync(join(safeDir, 'package.json'))) return { safeDir, normalDir: join(profiles, normalName) }
    }
    return undefined
  }

  const readUpload = (id, expectedKind) => {
    const entry = upload(id)
    if (entry.kind !== expectedKind) fail('INVALID_UPLOAD', '上传文件类型不匹配。')
    if (!entry.done) fail('UPLOAD_INCOMPLETE', '文件尚未上传完成。')
    return entry
  }

  const buildFiles = (ids, { requireSource }) => {
    const files = {}, consumed = []
    const include = (slot, id, kind) => {
      if (!id) return
      const entry = readUpload(id, kind)
      files[slot] = { name: entry.name, base64: entry.bytes.toString('base64') }
      consumed.push(id)
    }
    if (!ids || typeof ids !== 'object' || Array.isArray(ids)) {
      if (requireSource) fail('INVALID_FIELDS', '请选择要提交的源码 zip。')
      return { files: undefined, consumed }
    }
    if (requireSource && !ids.source) fail('INVALID_FIELDS', '请选择要提交的源码 zip。')
    include('source', ids.source, 'source')
    include('icon', ids.icon, 'icon')
    const screenshots = ids.screenshots ?? []
    if (!Array.isArray(screenshots)) fail('INVALID_FIELDS', '截图列表格式不正确。')
    if (screenshots.length > limits.screenshots) fail('TOO_MANY_FILES', `截图最多 ${limits.screenshots} 张。`)
    if (screenshots.length) files.screenshots = screenshots.map(id => {
      const entry = readUpload(id, 'screenshot')
      consumed.push(id)
      return { name: entry.name, base64: entry.bytes.toString('base64') }
    })
    if (!Object.keys(files).length) fail('INVALID_FIELDS', '请至少选择一个要上传的文件。')
    return { files, consumed }
  }

  const callBackend = async (action, payload, timeout) => {
    if (disposed) fail('HOST_DISPOSED', '插件提交服务已停止。')
    const accounts = getAccounts()
    if (!accounts || typeof accounts.authorizedFetch !== 'function') {
      return { ok: false, code: 'NOT_READY', message: '学校统一认证服务尚未就绪，请稍后重试。' }
    }
    const path = `${SUBMISSION_API_PATH}/${action}`
    let response
    try {
      response = await accounts.authorizedFetch(profileID, gateway + path, {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify(payload), redirect: 'error', signal: AbortSignal.timeout(timeout),
      }, { retryUnauthorized: true, issuerServicePath: path })
    } catch (error) {
      const code = error?.code ?? error?.cause?.code
      if (code === 'oidc_login_required') return { ok: false, code: 'NOT_CONNECTED', message: '请先完成学校统一身份认证登录。' }
      if (code === 'oidc_authorized_origin_denied' || code === 'NOT_CONFIGURED') return { ok: false, code: 'NOT_CONFIGURED', message: '插件提交服务未被当前学校认证配置授权。' }
      if (error?.name === 'TimeoutError' || error?.name === 'AbortError') return { ok: false, code: 'TIMEOUT', message: '提交服务响应超时，请稍后重试。' }
      return { ok: false, code: 'NETWORK_ERROR', message: '暂时无法连接插件提交服务，请稍后重试。' }
    }
    let text = ''
    try { text = await response.text() } catch { return { ok: false, code: 'NETWORK_ERROR', message: '读取提交服务响应失败。' } }
    if (text.length > limits.responseCharacters) return { ok: false, code: 'BAD_RESPONSE', message: '提交服务返回内容过大。' }
    let body
    try { body = text ? JSON.parse(text) : {} } catch { body = undefined }
    if (!response.ok) {
      const code = body?.code || (response.status === 401 ? 'NOT_CONNECTED' : response.status === 403 ? 'FORBIDDEN' : response.status === 413 ? 'FILE_TOO_LARGE' : response.status === 404 ? 'NOT_FOUND' : response.status === 429 ? 'RATE_LIMITED' : 'SERVER_ERROR')
      const fallback = response.status === 401 ? '请先完成学校统一身份认证登录。' : response.status === 403 ? '当前账号没有执行此操作的权限。' : response.status === 413 ? '文件或请求超过大小限制。' : response.status === 429 ? '操作过于频繁，请稍后重试。' : `提交服务返回错误（${response.status}）。`
      return { ok: false, code, message: typeof body?.message === 'string' && body.message ? body.message.slice(0, 500) : fallback }
    }
    if (body && typeof body === 'object' && !Array.isArray(body) && body.ok === false) {
      return { ok: false, code: body.code || 'ERROR', message: typeof body.message === 'string' && body.message ? body.message.slice(0, 500) : '提交服务未能完成操作。' }
    }
    if (Array.isArray(body)) return { ok: true, submissions: body }
    if (!body || typeof body !== 'object') return { ok: false, code: 'BAD_RESPONSE', message: '提交服务返回了无法识别的内容。' }
    const { ok: _ok, ...rest } = body
    return { ok: true, ...rest }
  }

  const idOf = value => {
    if (typeof value !== 'string' || !/^[A-Za-z0-9._-]{1,100}$/.test(value)) fail('INVALID_FIELDS', '提交编号不正确。')
    return value
  }

  const handle = async (requestText) => {
    let request
    try { request = JSON.parse(requestText) } catch { return { ok: false, code: 'BAD_REQUEST', message: '请求格式不正确。' } }
    if (!request || typeof request !== 'object' || typeof request.action !== 'string') return { ok: false, code: 'BAD_REQUEST', message: '请求格式不正确。' }
    const action = request.action
    cleanup()
    try {
      switch (action) {
        case 'list':
          return await callBackend('list', {}, 30000)
        case 'get':
          return await callBackend('get', { id: idOf(request.id) }, 30000)
        case 'create': {
          const submission = cleanSubmission(request.submission)
          const { files, consumed } = buildFiles(request.uploads, { requireSource: true })
          const result = await callBackend('create', { submission, files }, 120000)
          if (result.ok) for (const id of consumed) uploads.delete(id)
          return result
        }
        case 'revise': {
          const id = idOf(request.id)
          const submission = cleanSubmission(request.submission)
          const { files, consumed } = buildFiles(request.uploads, { requireSource: false })
          const payload = files ? { id, submission, files } : { id, submission }
          const result = await callBackend('revise', payload, 120000)
          if (result.ok) for (const id of consumed) uploads.delete(id)
          return result
        }
        case 'withdraw':
          return await callBackend('withdraw', { id: idOf(request.id) }, 30000)
        case 'comment': {
          const id = idOf(request.id)
          if (typeof request.message !== 'string' || !request.message.trim() || request.message.trim().length > 4000) fail('INVALID_FIELDS', '补充说明不能为空，且不超过 4000 字。')
          return await callBackend('comment', { id, message: request.message.trim() }, 30000)
        }
        case 'recovery.status': {
          const safeMode = isSafeMode() === true
          const paths = safeMode ? safeRecoveryPaths() : undefined
          return { ok: true, safeMode, recoveryAvailable: Boolean(paths && existsSync(join(paths.normalDir, 'package.json'))) }
        }
        case 'recovery.disableOptionalBundles': {
          if (isSafeMode() !== true) fail('INVALID_STATE', '仅在安全模式下可以停用可选插件。')
          const paths = safeRecoveryPaths()
          if (!paths) fail('NOT_FOUND', '没有找到可恢复的配置档案。')
          const normalManifest = join(paths.normalDir, 'package.json')
          if (!existsSync(normalManifest)) fail('NOT_FOUND', '没有找到正常模式配置档案。')
          const safeManifest = JSON.parse(await readFile(join(paths.safeDir, 'package.json'), 'utf8'))
          const bundles = safeManifest?.dsh?.profile?.bundles
          if (!Array.isArray(bundles) || bundles.length === 0 || bundles.some(value => typeof value !== 'string')) fail('BAD_RESPONSE', '安全模式配置无法识别。')
          const stamp = new Date(now()).toISOString().replace(/[-:.]/g, '')
          const manifestBackup = join(paths.normalDir, `package.json.bak-safe-recovery-${stamp}`)
          await copyFile(normalManifest, manifestBackup)
          let patchBackup
          try {
            const sanitize = sanitizeProfile ?? (await import('@deepseek-ai/dsh-app-boot')).sanitizeProfile
            if (typeof sanitize !== 'function') fail('NOT_READY', '当前运行时没有提供配置恢复接口。')
            patchBackup = await sanitize('dsh', paths.normalDir, bundles)
          } catch (error) {
            if (error instanceof SubmissionError) throw error
            fail('HOST_ERROR', '停用可选插件失败，请重试或联系管理员。')
          }
          return { ok: true, restartRequired: true, bundles, backups: [manifestBackup, patchBackup].filter(path => typeof path === 'string').map(path => path.split(/[\\/]/).pop()) }
        }
        case 'upload.begin': {
          const kind = request.kind
          if (!Object.hasOwn(LIMIT_FOR_KIND, kind)) fail('INVALID_UPLOAD', '上传文件类型不正确。')
          const name = cleanFileName(request.name, kind)
          const limit = limits[LIMIT_FOR_KIND[kind]]
          if (!Number.isSafeInteger(request.size) || request.size <= 0) fail('INVALID_UPLOAD', '文件大小不正确。')
          if (request.size > limit) fail('FILE_TOO_LARGE', `文件超过大小限制（${Math.round(limit / 1024)} KiB）。`)
          if (uploads.size >= limits.pendingUploads) fail('BUSY', '同时上传的文件过多，请稍后重试。')
          const uploadId = randomUUID()
          uploads.set(uploadId, { kind, name, size: request.size, chunks: [], received: 0, createdAt: now(), done: false })
          return { ok: true, uploadId, chunkBytes: limits.chunkBytes, maxBytes: limit }
        }
        case 'upload.chunk': {
          const entry = upload(request.uploadId)
          if (entry.done) fail('INVALID_UPLOAD', '文件已上传完成。')
          const bytes = decodeBase64(request.data)
          if (bytes.length > limits.chunkBytes) fail('INVALID_UPLOAD', '上传分片过大。')
          if (entry.received + bytes.length > entry.size) fail('INVALID_UPLOAD', '上传数据超过所选文件的大小。')
          entry.chunks.push(bytes)
          entry.received += bytes.length
          return { ok: true, received: entry.received }
        }
        case 'upload.finish': {
          const entry = upload(request.uploadId)
          if (entry.done) return { ok: true, size: entry.size }
          if (entry.received !== entry.size) fail('UPLOAD_INCOMPLETE', '文件尚未上传完整，请重新选择文件。')
          const bytes = Buffer.concat(entry.chunks)
          verifyFileMagic(entry.kind, entry.name, bytes)
          entry.chunks = []
          entry.bytes = bytes
          entry.done = true
          return { ok: true, size: entry.size }
        }
        case 'upload.abort': {
          if (typeof request.uploadId === 'string') uploads.delete(request.uploadId)
          return { ok: true }
        }
        default:
          return { ok: false, code: 'BAD_REQUEST', message: '不支持的提交操作。' }
      }
    } catch (error) {
      if (error instanceof SubmissionError) return { ok: false, code: error.code, message: error.message }
      return { ok: false, code: 'HOST_ERROR', message: '本机插件提交服务处理失败，请重试。' }
    }
  }

  return {
    handle,
    async request(requestText) { return JSON.stringify(await handle(requestText)) },
    dispose() {
      disposed = true
      for (const entry of uploads.values()) { entry.chunks = []; entry.bytes = undefined }
      uploads.clear()
    },
    pendingCount() { return uploads.size },
  }
}
