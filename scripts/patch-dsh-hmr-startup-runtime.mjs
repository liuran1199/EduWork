import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

// @deepseek-ai/dsh-hmr@0.3.0-rc.4 watches the profile patch files with
// ignoreInitial:false, so every launch treats the watcher's first "add" events
// as edits. With an unseeded `lastInputs` the first refresh recomposes the
// profile, which reruns the full installation dependency scan (about a thousand
// package.json reads) before the window is useful. The profile was composed from
// these same files moments earlier, so seed the comparison baseline from disk.
// A later real edit still differs and reloads exactly as before; when the
// manifest's bundles differ from the composed ones the baseline does not match
// and the first refresh recomposes as it does today.
// Apply to copied, pinned Runtime bytes; retire when upstream seeds its baseline.
export const dshHmrStartupPatch = Object.freeze({
  id: 'dsh-hmr-startup-baseline-v1', package: '@deepseek-ai/dsh-hmr',
  version: '0.3.0-rc.4', file: 'lib/index.js',
  beforeSHA256: 'f021dd78f59b9eac4e69636a4efacd8007caecd06dee8e21ebf3cecba391aa66',
})
const sha256 = value => createHash('sha256').update(value).digest('hex')

const anchor = '\t\t\t\tlet lastInputs;\n\t\t\t\tlet lastBundles = JSON.stringify(profile.startedBundles);\n'
const reads = 'patchFiles.map((filename) => {\n\t\t\t\t\t\ttry {\n\t\t\t\t\t\t\treturn readFileSync(filename, "utf8");\n\t\t\t\t\t\t} catch (error) {\n\t\t\t\t\t\t\tif (error.code === "ENOENT") return null;\n\t\t\t\t\t\t\tthrow error;\n\t\t\t\t\t\t}\n\t\t\t\t\t})'
const baseline = '\t\t\t\t// Startup baseline: the profile was just composed from these files, so the watcher\'s initial "add" events are not edits.\n'
  + `\t\t\t\tlastInputs = JSON.stringify([lastBundles, ...${reads}]);\n`

export function patchDshHmrStartupSource(input) {
  if (sha256(input) !== dshHmrStartupPatch.beforeSHA256) throw new Error('HMR startup bytes changed; review or retire the baseline patch')
  const source = input.toString('utf8')
  if (source.split(anchor).length !== 2) throw new Error('HMR startup anchor changed')
  // The baseline must read the patch files exactly as the refresh it skips does.
  if (source.split(reads).length !== 2) throw new Error('HMR refresh input expression changed')
  return source.replace(anchor, anchor + baseline)
}

export async function patchDshHmrStartupRuntime(modules) {
  const root = join(modules, dshHmrStartupPatch.package)
  const manifest = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'))
  if (manifest.name !== dshHmrStartupPatch.package || manifest.version !== dshHmrStartupPatch.version) throw new Error('HMR startup baseline requires a newly qualified Runtime')
  const path = join(root, dshHmrStartupPatch.file)
  const input = await readFile(path)
  const output = patchDshHmrStartupSource(input)
  await writeFile(path, output)
  return { ...dshHmrStartupPatch, afterSHA256: sha256(output) }
}
