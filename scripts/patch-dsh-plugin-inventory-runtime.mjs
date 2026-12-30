import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

// @deepseek-ai/dsh-host-plugin-inventory@0.3.0-rc.4 builds the whole inventory
// in one synchronous loop: for every Loader entry it reads display metadata
// from disk (locale dictionaries, manifest, icon) before answering. Right after
// the window opens this is seconds of blocking filesystem work on the Host
// event loop, and every other API response the UI is waiting on (account,
// model catalog, providers) is delayed until the loop ends. The function is
// already async and its callers await it, so let other requests run between
// entries. Each row is still read from the live Loader, as before.
// Apply to copied, pinned Runtime bytes; retire when upstream yields.
export const dshPluginInventoryPatch = Object.freeze({
  id: 'dsh-plugin-inventory-yield-v1', package: '@deepseek-ai/dsh-host-plugin-inventory',
  version: '0.3.0-rc.5', file: 'lib/index.js',
  beforeSHA256: '274f7c75e90ae662f5e8bcf6f97a6c92566d07336ed3d733620dc7cccb78b0d7',
})
const sha256 = value => createHash('sha256').update(value).digest('hex')

const anchor = '\t\tif (entry.options.group) continue;\n\t\tconst base = entry.parent.tree.ctx.baseUrl;\n'
const patched = '\t\tif (entry.options.group) continue;\n'
  + '\t\t// Reading display metadata is synchronous filesystem work; let other requests run between entries.\n'
  + '\t\tawait new Promise((resolve) => setImmediate(resolve));\n'
  + '\t\tconst base = entry.parent.tree.ctx.baseUrl;\n'

export function patchDshPluginInventorySource(input) {
  if (sha256(input) !== dshPluginInventoryPatch.beforeSHA256) throw new Error('Plugin inventory bytes changed; review or retire the yield patch')
  const source = input.toString('utf8')
  if (source.split(anchor).length !== 2) throw new Error('Plugin inventory anchor changed')
  return source.replace(anchor, patched)
}

export async function patchDshPluginInventoryRuntime(modules) {
  const root = join(modules, dshPluginInventoryPatch.package)
  const manifest = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'))
  if (manifest.name !== dshPluginInventoryPatch.package || manifest.version !== dshPluginInventoryPatch.version) throw new Error('Plugin inventory yield patch requires a newly qualified Runtime')
  const path = join(root, dshPluginInventoryPatch.file)
  const input = await readFile(path)
  const output = patchDshPluginInventorySource(input)
  await writeFile(path, output)
  return { ...dshPluginInventoryPatch, afterSHA256: sha256(output) }
}
