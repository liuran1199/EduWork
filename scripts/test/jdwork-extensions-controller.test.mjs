import test from 'node:test'
import assert from 'node:assert/strict'
import { ExtensionsController } from '../../dsh-plugins/client-ui-extensions/src/controller.js'
import { builtins } from '../../dsh-plugins/client-ui-extensions/lib/catalog.js'

const bundleRows = [
  { name: '@deepseek-ai/dsh-client-ui-connectors', enabled: true, availability: 'installation', version: '0.3.0' },
  { name: '@deepseek-ai/dsh-experimental-plugin-market-bundle', enabled: true, availability: 'installation', version: '0.3.0' },
]
const pluginRows = [
  { entryId: 'include:cppu-data-query', enabled: true, patchId: 'cppu-data-query', version: '1.0.0' },
  { entryId: 'include:cppu-desktop-pet', enabled: true, patchId: 'cppu-desktop-pet', version: '1.0.0' },
  { entryId: 'include:enterprise-oidc', enabled: true, patchId: 'enterprise-oidc', version: '1.0.0' },
]
const manager = () => {
  const calls = []
  return { calls, listBundles: async () => ({ ok: true, value: bundleRows }),
    listPlugins: async (...args) => { calls.push(['listPluginsArity', args.length]); return { ok: true, value: pluginRows } },
    setBundleEnabled: async (name, enabled) => { calls.push(['bundle', name, enabled]); return { ok: true, value: { application: 'applied' } } },
    setPluginEnabled: async (id, enabled) => { calls.push(['plugin', id, enabled]); return { ok: true, value: { application: 'applied' } } } }
}

test('refresh calls listPlugins without arguments, matching the RC5 Remote arity', async () => {
  const mock = manager()
  const controller = new ExtensionsController(mock)
  await controller.refresh()
  assert.ok(mock.calls.some(([kind, arity]) => kind === 'listPluginsArity' && arity === 0))
})

test('refresh lists the switchable built-ins and keeps OIDC read-only', async () => {
  const mock = manager()
  const controller = new ExtensionsController(mock)
  await controller.refresh()
  const rows = controller.getSnapshot().builtinRows
  assert.equal(rows.length, builtins.length)
  const query = rows.find(row => row.id === 'cppu-data-query')
  const oidc = rows.find(row => row.id === 'enterprise-oidc')
  assert.equal(query.enabled, true)
  assert.ok(query.patchId)
  assert.ok(oidc.readOnlyReason, 'OIDC is locked even when the manager would allow the switch')
})

test('setEnabledBuiltin refuses read-only rows and forwards switchable ones', async () => {
  const mock = manager()
  const controller = new ExtensionsController(mock)
  await controller.refresh()
  await controller.setEnabledBuiltin('enterprise-oidc', false)
  assert.ok(!mock.calls.some(([kind]) => kind === 'plugin'))
  await controller.setEnabledBuiltin('cppu-data-query', false)
  assert.ok(mock.calls.some(([kind, id, enabled]) => kind === 'plugin' && id === 'include:cppu-data-query' && enabled === false), 'setPluginEnabled receives the namespaced entryId')
})
