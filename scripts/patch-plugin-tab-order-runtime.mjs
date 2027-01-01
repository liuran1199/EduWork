import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

// Presentation-only ordering for the six decided Plugins tabs. Official
// "Discover" registers with the default order (0); dshmarket 1.89.4 registers
// its tab at -1 and the official Connectors tab has no explicit order. Keep
// the school order "Installed | Discover | Community market | JDwork
// extensions (10) | EduWork extensions (11) | Connectors (30)". No behavior,
// label, data flow or permission changes are made by this patch.
export const connectorsTabOrderPatch = Object.freeze({
  id: 'plugins-tab-order-connectors-v1',
  package: '@deepseek-ai/dsh-client-ui-connectors',
  version: '0.3.0-rc.5', file: 'lib/client.js',
  beforeSHA256: 'f6cd4e79278c74d95c18d721e71e9752c05fb41625bbe7c26938a8caadd45951',
})
export const dshmarketTabOrderPatch = Object.freeze({
  id: 'plugins-tab-order-dshmarket-v1',
  package: 'dshmarket',
  version: '1.89.4', file: 'client/client.js',
  beforeSHA256: '0e8e19738984e6ef87400abeafbca9af47b615ec591dfeddb36ef27489b60ec2',
})

const sha256 = value => createHash('sha256').update(value).digest('hex')

const connectorsAnchor = 'ctx.slots.register({name:`plugins.tab`,id:TAB,label:()=>t(`title`),locale:NS,inject:()=>face,children:'
const connectorsOutput = 'ctx.slots.register({name:`plugins.tab`,id:TAB,order:30,label:()=>t(`title`),locale:NS,inject:()=>face,children:'
const dshmarketAnchor = 'name: "plugins.tab",\n\t\t\t\t\t\tid: NS,\n\t\t\t\t\t\torder: -1,'
const dshmarketOutput = 'name: "plugins.tab",\n\t\t\t\t\t\tid: NS,\n\t\t\t\t\t\torder: 1,'

export function patchTabOrderSource(name, input) {
  const source = input.toString('utf8')
  const [anchor, output] = name === 'connectors' ? [connectorsAnchor, connectorsOutput] : [dshmarketAnchor, dshmarketOutput]
  if (source.split(anchor).length !== 2) throw new Error('Plugin tab order anchor changed: ' + name)
  return Buffer.from(source.replace(anchor, output), 'utf8')
}

export async function patchPluginTabOrderRuntime(modules) {
  const receipts = []
  for (const [name, patch, manifestPath, root] of [
    ['connectors', connectorsTabOrderPatch, join(modules, connectorsTabOrderPatch.package, 'package.json'), join(modules, connectorsTabOrderPatch.package)],
    ['dshmarket', dshmarketTabOrderPatch, join(modules, dshmarketTabOrderPatch.package, 'package.json'), join(modules, dshmarketTabOrderPatch.package)],
  ]) {
    const manifest = JSON.parse(await readFile(manifestPath, 'utf8'))
    if (manifest.name !== patch.package || manifest.version !== patch.version) throw new Error('Plugin tab ordering requires a newly qualified Runtime: ' + patch.package)
    const path = join(root, patch.file)
    const input = await readFile(path)
    if (sha256(input) !== patch.beforeSHA256) throw new Error('Plugin tab ordering input changed; review or retire the adapter: ' + patch.package)
    const output = patchTabOrderSource(name, input)
    await writeFile(path, output)
    receipts.push({ ...patch, afterSHA256: sha256(output) })
  }
  return receipts
}
