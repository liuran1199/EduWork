import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

// Two startup fixes for @deepseek-ai/dsh-app-boot@0.3.0-rc.4:
//
// 1. compileResolution resolves the real path of every installation package
//    twice: once for the entry's realDir and once for its interception
//    prefixes. On Windows each realpath walks the path with several lstat
//    calls, so a profile with about a thousand packages pays for it twice.
//    The two reads happen inside one synchronous function, so the filesystem
//    cannot change between them; resolve each directory once per compilation.
// 2. PluginPackages.metaOf reads locale dictionaries, the manifest and the icon
//    of a plugin from disk on every call, synchronously on the Host event loop.
//    After the window opens, metadata consumers (plugin inventory, open-in-app,
//    agent presets) ask for the same 284 modules 694 times in the first seconds
//    (~9 s of blocking filesystem work in a measured launch), which delays every
//    other API response. Keep settled metadata per specifier and resolution base
//    for the process, like the package manifests this service already caches,
//    and drop it when the next generation is published.
// Apply to copied, pinned Runtime bytes; retire when upstream does both.
export const dshAppBootResolutionPatch = Object.freeze({
  id: 'dsh-app-boot-startup-metadata-v1', package: '@deepseek-ai/dsh-app-boot',
  version: '0.3.0-rc.4', file: 'lib/index.js',
  beforeSHA256: '5aed488528198bff5e9bd0956a4c080be904cea07a306bd3f0a2cac2e9aa9e9f',
})
const sha256 = value => createHash('sha256').update(value).digest('hex')

const prefixesAnchor = 'function prefixes(path) {\n\tconst configured = resolve(path) + sep;\n\tconst canonical = canonicalPath(path) + sep;'
const prefixesPatched = 'function prefixes(path, canonicalOf = canonicalPath) {\n\tconst configured = resolve(path) + sep;\n\tconst canonical = canonicalOf(path) + sep;'
const compileAnchor = 'function compileResolution(resolution) {\n\treturn {\n\t\tentries: new Map(resolution.entries.map((entry) => [entry.name, {\n\t\t\t...entry,\n\t\t\trealDir: canonicalPath(entry.packageDir)'
const compilePatched = 'function compileResolution(resolution) {\n\t// Each directory is resolved once per compilation; the function is synchronous, so the filesystem cannot change in between.\n\tconst realPaths = /* @__PURE__ */ new Map();\n\tconst canonicalOf = (path) => {\n\t\tlet real = realPaths.get(path);\n\t\tif (real === void 0) {\n\t\t\treal = canonicalPath(path);\n\t\t\trealPaths.set(path, real);\n\t\t}\n\t\treturn real;\n\t};\n\treturn {\n\t\tentries: new Map(resolution.entries.map((entry) => [entry.name, {\n\t\t\t...entry,\n\t\t\trealDir: canonicalOf(entry.packageDir)'
const callSites = [
  ['profilePaths: prefixes(resolution.profilesDir),', 'profilePaths: prefixes(resolution.profilesDir, canonicalOf),'],
  ['profile: resolution.profileDir === void 0 ? [] : prefixes(resolution.profileDir),', 'profile: resolution.profileDir === void 0 ? [] : prefixes(resolution.profileDir, canonicalOf),'],
  ['.flatMap((entry) => prefixes(entry.packageDir)))],', '.flatMap((entry) => prefixes(entry.packageDir, canonicalOf)))],'],
  ['linkedPaths: resolution.linkedRoots.flatMap((root) => prefixes(root.realPath)),', 'linkedPaths: resolution.linkedRoots.flatMap((root) => prefixes(root.realPath, canonicalOf)),'],
]
const cacheFieldAnchor = '\tpackages = /* @__PURE__ */ new Map();\n'
const cacheFieldPatched = cacheFieldAnchor + '\t// Settled display metadata per specifier and resolution base, dropped with the package manifests.\n\tmetas = /* @__PURE__ */ new Map();\n'
const replaceAnchor = '\t\tthis.packages = /* @__PURE__ */ new Map();\n'
const replacePatched = replaceAnchor + '\t\tthis.metas = /* @__PURE__ */ new Map();\n'
const metaAnchor = '\tmetaOf(specifier, parentURL) {\n\t\treturn readPluginMeta(specifier, parentURL);\n\t}'
const metaPatched = '\tmetaOf(specifier, parentURL) {\n'
  + '\t\tconst key = JSON.stringify([specifier, parentURL]);\n'
  + '\t\tif (this.metas.has(key)) return this.metas.get(key);\n'
  + '\t\tconst meta = readPluginMeta(specifier, parentURL);\n'
  + '\t\t// A diagnostic is read again on the next call; only settled metadata is kept.\n'
  + '\t\tif (meta === void 0 || typeof meta !== "object" || !("error" in meta)) this.metas.set(key, meta);\n'
  + '\t\treturn meta;\n'
  + '\t}'

function replaceOnce(source, from, to, label) {
  if (source.split(from).length !== 2) throw new Error(`Resolution realpath anchor changed: ${label}`)
  return source.replace(from, to)
}

export function patchDshAppBootResolutionSource(input) {
  if (sha256(input) !== dshAppBootResolutionPatch.beforeSHA256) throw new Error('App-boot bytes changed; review or retire the startup patch')
  let source = input.toString('utf8')
  source = replaceOnce(source, prefixesAnchor, prefixesPatched, 'prefixes')
  source = replaceOnce(source, compileAnchor, compilePatched, 'compileResolution')
  for (const [from, to] of callSites) source = replaceOnce(source, from, to, from)
  source = replaceOnce(source, cacheFieldAnchor, cacheFieldPatched, 'PluginPackages.packages')
  source = replaceOnce(source, replaceAnchor, replacePatched, 'PluginPackages.replace')
  source = replaceOnce(source, metaAnchor, metaPatched, 'PluginPackages.metaOf')
  return source
}

export async function patchDshAppBootResolutionRuntime(modules) {
  const root = join(modules, dshAppBootResolutionPatch.package)
  const manifest = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'))
  if (manifest.name !== dshAppBootResolutionPatch.package || manifest.version !== dshAppBootResolutionPatch.version) throw new Error('App-boot startup patch requires a newly qualified Runtime')
  const path = join(root, dshAppBootResolutionPatch.file)
  const input = await readFile(path)
  const output = patchDshAppBootResolutionSource(input)
  await writeFile(path, output)
  return { ...dshAppBootResolutionPatch, afterSHA256: sha256(output) }
}
