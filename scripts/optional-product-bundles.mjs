import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { extensions } from '../dsh-plugins/client-ui-extensions/lib/catalog.js'

// Official DSH bundles shipped inside the pinned Runtime. They are product
// bundles (default-enabled, toggleable, seeded once for existing profiles)
// but are not published to the third_party locks, so the policy accepts them
// through its third parameter after a presence check against the Runtime.
export const RUNTIME_OFFICIAL_BUNDLES = Object.freeze([
  '@deepseek-ai/dsh-client-ui-connectors',
  '@deepseek-ai/dsh-experimental-plugin-market-bundle',
])

// Third-party bundles pinned into the product Runtime during assembly. They
// use the same optional-bundle lifecycle as the official bundles, but are
// installed from their own locked npm tarballs (not from the official Runtime).
export const RUNTIME_THIRD_PARTY_BUNDLES = Object.freeze(['dshmarket'])

export const RUNTIME_PRODUCT_BUNDLES = Object.freeze([
  ...RUNTIME_OFFICIAL_BUNDLES,
  ...RUNTIME_THIRD_PARTY_BUNDLES,
])

export function verifyRuntimeBundles(runtime, names = RUNTIME_OFFICIAL_BUNDLES) {
  assert.ok(Array.isArray(names) && names.every(name => typeof name === 'string'), 'runtime bundle names must be strings')
  const requireFromRuntime = createRequire(join(runtime, 'package.json'))
  for (const name of names) {
    try { requireFromRuntime.resolve(name) }
    catch { throw new Error(`Runtime-provided bundle is missing from the pinned runtime: ${name}`) }
  }
  return names
}

export function productOptionalBundlePolicy(locks, extensionDefaults = {}, runtimeBundles = []) {
  const offered = new Set(locks.map(lock => lock.name))
  assert.ok(extensionDefaults && typeof extensionDefaults === 'object' && !Array.isArray(extensionDefaults), 'extensionDefaults must be a package-to-boolean map')
  assert.ok(Array.isArray(runtimeBundles) && runtimeBundles.every(name => typeof name === 'string'), 'runtimeBundles must be an array of package names')
  assert.ok(new Set(runtimeBundles).size === runtimeBundles.length, 'Duplicate runtime bundle')
  for (const [name, enabled] of Object.entries(extensionDefaults)) {
    assert.ok(extensions.some(row => row.name === name) && offered.has(name), `Unknown or unpublished extension default: ${name}`)
    assert.equal(typeof enabled, 'boolean', `Extension default must be boolean: ${name}`)
  }
  const available = extensions.filter(row => offered.has(row.name))
  const enabled = row => extensionDefaults[row.name] ?? row.defaultEnabled
  return {
    // Decision stays bundled with its own Skill; retain its pre-existing
    // native activation preferences without exposing a new product switch.
    optionalBundles: [...runtimeBundles, '@eduwork/dsh-decision', ...available.map(row => row.name)].filter(name => offered.has(name) || runtimeBundles.includes(name)),
    disabledByDefaultBundles: available.filter(row => !enabled(row)).map(row => row.name),
  }
}

// Distribution packaging policy only. Never write a runtime deny-list: the
// native plugin manager remains free to install these bundles in a user profile.
export function selectOptionalProductBundles({ locks, optionalBundles, disabledByDefaultBundles = [], excluded = [], dependencyLock }) {
  assert.ok(Array.isArray(disabledByDefaultBundles) && disabledByDefaultBundles.every(name => optionalBundles.includes(name)), 'Default-disabled bundles must be optional')
  assert.ok(Array.isArray(excluded) && excluded.every(name => typeof name === 'string'), 'excludedOptionalBundles must be an array of package names')
  assert.equal(new Set(excluded).size, excluded.length, 'Duplicate excluded optional bundle')
  for (const name of excluded) {
    assert.ok(optionalBundles.includes(name), `Only optional product bundles may be excluded: ${name}`)
    assert.equal(locks.filter(lock => lock.name === name).length, 1, `Missing unique published bundle lock: ${name}`)
  }
  const omitted = new Set(excluded)
  for (const [path, manifest] of Object.entries(dependencyLock.packages)) {
    if (!path || excluded.some(name => path === `node_modules/${name}` || path.startsWith(`node_modules/${name}/`))) continue
    const requiredPeers = Object.keys(manifest.peerDependencies ?? {}).filter(name => !manifest.peerDependenciesMeta?.[name]?.optional)
    for (const name of [...Object.keys({ ...manifest.dependencies, ...manifest.optionalDependencies }), ...requiredPeers]) {
      assert.ok(!omitted.has(name), `Retained package ${path} depends on excluded bundle ${name}`)
    }
  }
  return {
    locks: locks.filter(lock => !omitted.has(lock.name)),
    optionalBundles: optionalBundles.filter(name => !omitted.has(name)),
    disabledByDefaultBundles: disabledByDefaultBundles.filter(name => !omitted.has(name)),
    excludedOptionalBundles: [...excluded],
  }
}
