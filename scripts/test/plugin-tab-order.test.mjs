import test from 'node:test'
import assert from 'node:assert/strict'
import { patchTabOrderSource, connectorsTabOrderPatch, dshmarketTabOrderPatch } from '../patch-plugin-tab-order-runtime.mjs'

test('the tab-order adapter changes only the two presentation order tokens', () => {
  const connectorsAnchor = 'ctx.slots.register({name:`plugins.tab`,id:TAB,label:()=>t(`title`),locale:NS,inject:()=>face,children:'
  const connectorsInput = 'before;' + connectorsAnchor + 'after'
  const connectorsOutput = patchTabOrderSource('connectors', Buffer.from(connectorsInput)).toString('utf8')
  assert.equal(connectorsOutput, connectorsInput.replace('id:TAB,label:', 'id:TAB,order:30,label:'))
  assert.match(connectorsOutput, /name:`plugins\.tab`,id:TAB,order:30,label:/)

  const dshmarketAnchor = 'name: "plugins.tab",\n\t\t\t\t\t\tid: NS,\n\t\t\t\t\t\torder: -1,'
  const dshmarketInput = 'gate(() => {\n\t\t\t\t\tconst off = ctx.slots.register({\n\t\t\t\t\t\t' + dshmarketAnchor + '\n\t\t\t\t\t\tlabel: () => t("nav"),\n'
  const dshmarketOutput = patchTabOrderSource('dshmarket', Buffer.from(dshmarketInput)).toString('utf8')
  assert.equal(dshmarketOutput, dshmarketInput.replace('order: -1,', 'order: 1,'))
  assert.equal((dshmarketOutput.match(/order: 1,/g) ?? []).length, 1)
  assert.equal((connectorsOutput.match(/order:30/g) ?? []).length, 1)
  assert.throws(() => patchTabOrderSource('connectors', Buffer.from('no anchor here')), /anchor changed/)
  assert.throws(() => patchTabOrderSource('dshmarket', Buffer.from('no anchor here')), /anchor changed/)
})

test('the tab-order receipts pin the exact runtime package versions and hashes', () => {
  for (const patch of [connectorsTabOrderPatch, dshmarketTabOrderPatch]) {
    assert.match(patch.beforeSHA256, /^[a-f0-9]{64}$/)
    assert.match(patch.id, /^plugins-tab-order-/)
    assert.ok(patch.package && patch.version && patch.file)
  }
  assert.equal(connectorsTabOrderPatch.package, '@deepseek-ai/dsh-client-ui-connectors')
  assert.equal(connectorsTabOrderPatch.version, '0.3.0-rc.5')
  assert.equal(dshmarketTabOrderPatch.package, 'dshmarket')
  assert.equal(dshmarketTabOrderPatch.version, '1.89.4')
})
