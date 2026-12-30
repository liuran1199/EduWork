import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createHash } from 'node:crypto'
import { patchDshHmrStartupRuntime, patchDshHmrStartupSource, dshHmrStartupPatch } from '../patch-dsh-hmr-startup-runtime.mjs'
import { patchDshAppBootResolutionRuntime, patchDshAppBootResolutionSource, dshAppBootResolutionPatch } from '../patch-dsh-app-boot-resolution-runtime.mjs'
import { patchDshPluginInventoryRuntime, patchDshPluginInventorySource, dshPluginInventoryPatch } from '../patch-dsh-plugin-inventory-runtime.mjs'

const sha256 = value => createHash('sha256').update(value).digest('hex')

// Every patch: unreviewed bytes are rejected before anything is written.
test('unreviewed startup bytes are rejected', () => {
  assert.throws(() => patchDshHmrStartupSource(Buffer.from('changed upstream')), /HMR startup bytes changed/)
  assert.throws(() => patchDshAppBootResolutionSource(Buffer.from('changed upstream')), /App-boot bytes changed/)
  assert.throws(() => patchDshPluginInventorySource(Buffer.from('changed upstream')), /Plugin inventory bytes changed/)
})

const runtime = process.env.EDUWORK_TEST_RUNTIME
async function pinned(name, file) {
  const root = join(runtime, 'node_modules', name)
  return { manifest: await readFile(join(root, 'package.json')), bytes: await readFile(join(root, file)) }
}
async function copyInto(modules, name, file, manifest, bytes) {
  const copy = join(modules, name)
  await mkdir(join(copy, 'lib'), { recursive: true })
  await writeFile(join(copy, 'package.json'), manifest)
  await writeFile(join(copy, file), bytes)
  return join(copy, file)
}
// Shared receipt checks for one patch: exact hashes, the original directory is
// untouched, reapplication and a changed Runtime version are both refused.
async function checkReceipt(patch, apply, modules, bytes, afterSHA256) {
  const target = join(modules, patch.package, patch.file)
  const receipt = await apply(modules), patched = await readFile(target)
  assert.equal(receipt.beforeSHA256, sha256(bytes))
  assert.equal(receipt.afterSHA256, afterSHA256)
  assert.equal(sha256(patched), receipt.afterSHA256)
  await assert.rejects(apply(modules), /bytes changed/)
  assert.deepEqual(await readFile(target), patched)
  await writeFile(join(modules, patch.package, 'package.json'), JSON.stringify({ name: patch.package, version: '0.3.0-rc.5' }))
  await assert.rejects(apply(modules), /newly qualified Runtime/)
  assert.deepEqual(await readFile(target), patched)
  return patched.toString('utf8')
}

// Evaluate the profile watcher's `refresh` closure exactly as shipped, with
// the profile, the patch files and the recomposition replaced by counters.
function loadRefresh(source, { startedBundles, manifestBundles, files, watch }) {
  const start = source.indexOf('\t\t\t\tlet lastInputs;')
  const end = source.indexOf('\t\t\t\tfor (const filename of patchFiles) await this.watchConfig')
  assert.ok(start > 0 && end > start, 'refresh closure not found')
  const body = source.slice(start, end)
  const profile = { dir: 'profile', startedBundles }
  const disk = new Map(files)
  let recomposed = 0
  // `refresh` is an arrow closure: it reads `this.reconcileProfile()` from the
  // enclosing HMR service, so bind the evaluated scope to a counting service.
  const service = { reconcileProfile: async () => { recomposed++; return { warnings: [], pending: [] } } }
  const refresh = new Function('readProfileManifest', 'readFileSync', 'patchFiles', 'profile', `"use strict";${body}return refresh;`).call(service,
    () => ({ dsh: { profile: { bundles: manifestBundles } } }),
    filename => { if (!disk.has(filename)) throw Object.assign(new Error('missing'), { code: 'ENOENT' }); return disk.get(filename) },
    // The shipped list is fixed at launch and may name files that do not exist yet.
    watch ?? [...disk.keys()], profile)
  return { refresh, recomposed: () => recomposed, disk }
}
const same = ['@deepseek-ai/dsh-base', '@eduwork/generated-profile']
const files = () => new Map([['profile/cordis.patch.yml', 'base\n'], ['home/cordis.patch.yml', 'home\n']])

test('HMR startup baseline: the first watcher event no longer recomposes; real edits still reload once', { skip: !runtime }, async () => {
  const { manifest, bytes } = await pinned(dshHmrStartupPatch.package, dshHmrStartupPatch.file)
  const modules = await mkdtemp(join(tmpdir(), 'eduwork-hmr-startup-'))
  await copyInto(modules, dshHmrStartupPatch.package, dshHmrStartupPatch.file, manifest, bytes)
  const patched = await checkReceipt(dshHmrStartupPatch, patchDshHmrStartupRuntime, modules, bytes,
    'bb8f80abf7ecaa479b45aef7adb3adddaca3a7be249712cfc8be0b216a43514f')
  // Upstream: the watcher's initial "add" is mistaken for an edit and recomposes.
  const before = loadRefresh(bytes.toString('utf8'), { startedBundles: same, manifestBundles: same, files: files() })
  await before.refresh(false)
  assert.equal(before.recomposed(), 1)
  // Patched: the same launch does nothing.
  const after = loadRefresh(patched, { startedBundles: same, manifestBundles: same, files: files() })
  await after.refresh(false)
  await after.refresh(true)
  assert.equal(after.recomposed(), 0)
  // A real edit of a patch file still reloads exactly once.
  after.disk.set('profile/cordis.patch.yml', 'edited\n')
  await after.refresh(false)
  await after.refresh(false)
  assert.equal(after.recomposed(), 1)
  // So does an edit of the bundle list.
  const bundles = loadRefresh(patched, { startedBundles: same, manifestBundles: [...same, '@eduwork/dsh-mail'], files: files() })
  await bundles.refresh(true)
  await bundles.refresh(true)
  assert.equal(bundles.recomposed(), 1)
  // A patch file missing at launch and created later is still picked up.
  const created = loadRefresh(patched, { startedBundles: same, manifestBundles: same, files: new Map([['profile/cordis.patch.yml', 'base\n']]), watch: ['profile/cordis.patch.yml', 'home/cordis.patch.yml'] })
  await created.refresh(false)
  created.disk.set('home/cordis.patch.yml', 'late\n')
  await created.refresh(false)
  assert.equal(created.recomposed(), 1)
  // When the composed bundles differ from the manifest the baseline does not
  // match, so the first refresh keeps today's recomposition.
  const divergent = loadRefresh(patched, { startedBundles: ['@eduwork/other'], manifestBundles: same, files: files() })
  await divergent.refresh(false)
  assert.equal(divergent.recomposed(), 1)
})

// The resolution compiler and its prefix helper, evaluated as shipped with a
// counting realpath, prove each directory is resolved once per compilation.
function loadCompiler(source) {
  const start = source.indexOf('function prefixes(path')
  const end = source.indexOf('/**\n* The interception layer of a profile')
  assert.ok(start > 0 && end > start, 'resolution compiler not found')
  let resolved = 0
  const canonicalPath = path => { resolved++; return path }
  const api = new Function('resolve', 'sep', 'canonicalPath', `"use strict";${source.slice(start, end)}return { compileResolution, prefixes };`)(
    path => path, '\\', canonicalPath)
  return { ...api, resolved: () => resolved }
}
const resolution = count => ({
  entries: Array.from({ length: count }, (_, index) => ({ name: `pkg-${index}`, packageDir: `dir-${index}`, scope: 'installation' })),
  linkedRoots: [{ name: 'linked', realPath: 'linked-dir' }], profilesDir: 'profiles', profileDir: 'profile',
})
// The shipped PluginPackages.metaOf method, bound to a service with its cache.
function loadMetaOf(source, readPluginMeta) {
  const start = source.indexOf('\tmetaOf(specifier, parentURL) {')
  const end = source.indexOf('\n};\nfunction packageDirFromParent(')
  assert.ok(start > 0 && end > start, 'metaOf not found')
  const metaOf = new Function('readPluginMeta', `"use strict";return {${source.slice(start, end)}\n};`)(readPluginMeta).metaOf
  const service = { metas: new Map(), metaOf }
  return service
}

test('app-boot: realpath once per compilation and settled plugin metadata cached per key', { skip: !runtime }, async () => {
  const { manifest, bytes } = await pinned(dshAppBootResolutionPatch.package, dshAppBootResolutionPatch.file)
  const modules = await mkdtemp(join(tmpdir(), 'eduwork-app-boot-startup-'))
  await copyInto(modules, dshAppBootResolutionPatch.package, dshAppBootResolutionPatch.file, manifest, bytes)
  const patched = await checkReceipt(dshAppBootResolutionPatch, patchDshAppBootResolutionRuntime, modules, bytes,
    '2b8212b0051f30a341d68425f2ca8924e9f58784c933aa018b5f20c471fa7c46')
  const input = resolution(40)
  const before = loadCompiler(bytes.toString('utf8')), after = loadCompiler(patched)
  assert.deepEqual(after.compileResolution(input), before.compileResolution(input))
  const entries = input.entries.length
  // realDir + installation prefix per entry, plus profiles, profile and linked roots.
  assert.equal(before.resolved(), 2 * entries + 3)
  assert.equal(after.resolved(), entries + 3)
  assert.deepEqual(after.prefixes('some-dir'), before.prefixes('some-dir'))
  assert.deepEqual(after.prefixes('some-dir', () => 'canonical'), ['some-dir\\', 'canonical\\'])
  // The memo lives inside one compilation: the next one resolves afresh.
  after.compileResolution(input)
  assert.equal(after.resolved(), 2 * (entries + 3) + 1)

  // Metadata cache: one disk read per specifier and resolution base.
  let reads = 0
  const disk = new Map([['a|u1', { title: 'A' }], ['a|u2', { title: 'A2' }], ['bad|u1', { error: 'boom' }]])
  const service = loadMetaOf(patched, (specifier, parentURL) => { reads++; return disk.get(`${specifier}|${parentURL}`) })
  assert.deepEqual(service.metaOf('a', 'u1'), { title: 'A' })
  assert.deepEqual(service.metaOf('a', 'u1'), { title: 'A' })
  assert.equal(reads, 1)
  assert.deepEqual(service.metaOf('a', 'u2'), { title: 'A2' })
  assert.equal(reads, 2)
  assert.equal(service.metaOf('missing', 'u1'), undefined)
  assert.equal(service.metaOf('missing', 'u1'), undefined)
  assert.equal(reads, 3, 'absent metadata is kept too: a plugin without metadata is not searched again')
  // A diagnostic is read again rather than served from the cache.
  assert.deepEqual(service.metaOf('bad', 'u1'), { error: 'boom' })
  assert.deepEqual(service.metaOf('bad', 'u1'), { error: 'boom' })
  assert.equal(reads, 5)
  // The upstream method reads every time, and the cache is dropped with the
  // package manifests when the next generation is published.
  let upstreamReads = 0
  const upstream = loadMetaOf(bytes.toString('utf8'), () => { upstreamReads++; return { title: 'A' } })
  upstream.metaOf('a', 'u1'); upstream.metaOf('a', 'u1')
  assert.equal(upstreamReads, 2)
  assert.match(patched, /this\.packages = \/\* @__PURE__ \*\/ new Map\(\);\n\t\tthis\.metas = \/\* @__PURE__ \*\/ new Map\(\);/)
})

test('plugin inventory yields between entries so other requests are not blocked behind it', { skip: !runtime }, async () => {
  const { manifest, bytes } = await pinned(dshPluginInventoryPatch.package, dshPluginInventoryPatch.file)
  const modules = await mkdtemp(join(tmpdir(), 'eduwork-plugin-inventory-'))
  await copyInto(modules, dshPluginInventoryPatch.package, dshPluginInventoryPatch.file, manifest, bytes)
  const patched = await checkReceipt(dshPluginInventoryPatch, patchDshPluginInventoryRuntime, modules, bytes,
    '6af709e93f54591f2cfb856cb8b4520995f4fc0e6b96871d66df36bea7c4eb83')
  const load = source => {
    const start = source.indexOf('async function readPluginInventory(')
    const end = source.indexOf('\n//#endregion', start)
    assert.ok(start > 0 && end > start, 'readPluginInventory not found')
    return new Function('pluginEntryId', 'FIBER_PHASE', `"use strict";${source.slice(start, end)}\nreturn readPluginInventory;`)(id => id, { 2: 'active' })
  }
  // Two Loader entries; a timer armed while the first entry's metadata is read
  // may only fire if the loop yields before the second entry is read.
  const run = async readPluginInventory => {
    const seen = []
    const entries = [{ id: 1, options: { name: 'a', group: false }, parent: { tree: { ctx: { baseUrl: 'u' } } }, fiber: { state: 2 }, disabled: false },
      { id: 2, options: { name: 'b', group: false }, parent: { tree: { ctx: { baseUrl: 'u' } } }, fiber: { state: 2 }, disabled: false }]
    let timerFired = false
    const ctx = { loader: { entries: () => entries }, get: () => undefined }
    const metaOf = name => { if (name === 'a') setImmediate(() => { timerFired = true }); seen.push([name, timerFired]); return { title: name } }
    const result = await readPluginInventory(ctx, metaOf)
    return { seen, result }
  }
  const upstream = await run(load(bytes.toString('utf8')))
  assert.deepEqual(upstream.seen, [['a', false], ['b', false]], 'upstream reads every entry in one turn')
  const yielded = await run(load(patched))
  assert.deepEqual(yielded.seen, [['a', false], ['b', true]], 'patched lets the timer run between entries')
  // Rows and fields are unchanged.
  assert.deepEqual(yielded.result, upstream.result)
  assert.deepEqual(yielded.result.entries.map(row => row.entryId), [1, 2])
})

test('the app-boot startup patch chains after the desktop bundle adaptation and is verified by its receipt', { skip: !runtime }, async () => {
  const { bundlePatch, verifyBundleSource } = await import('../dsh030/bundle-source.mjs')
  const { bytes } = await pinned(dshAppBootResolutionPatch.package, dshAppBootResolutionPatch.file)
  // The prepared desktop Runtime already carries the bundle adaptation.
  assert.equal(sha256(bytes), bundlePatch.afterSHA256)
  const output = Buffer.from(patchDshAppBootResolutionSource(bytes))
  const receipt = { ...dshAppBootResolutionPatch, afterSHA256: sha256(output) }
  assert.equal(receipt.afterSHA256, '2b8212b0051f30a341d68425f2ca8924e9f58784c933aa018b5f20c471fa7c46')
  assert.equal(verifyBundleSource(output, [bundlePatch, receipt]), true)
  assert.equal(verifyBundleSource(bytes, [bundlePatch]), true)
  // Without its receipt the further-patched bytes are refused, as before.
  assert.throws(() => verifyBundleSource(output, [bundlePatch]), /Unexpected app-boot bytes/)
  // The receipt must sit on the desktop adaptation and match the reviewed identity.
  assert.throws(() => verifyBundleSource(output, [receipt]), /requires the desktop bundle adaptation/)
  assert.throws(() => verifyBundleSource(output, [bundlePatch, { ...receipt, version: '0.3.0-rc.5' }]), /startup patch receipt/)
  assert.throws(() => verifyBundleSource(bytes, [bundlePatch, receipt]), /Unexpected app-boot bytes/)
})
