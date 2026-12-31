import test from 'node:test'
import assert from 'node:assert/strict'
import { NS, copy } from '../../dsh-plugins/client-ui-extensions/lib/strings.js'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { extensions, groupOrder, groupedRows } from '../../dsh-plugins/client-ui-extensions/lib/catalog.js'

test('the extensions tab is JDwork-branded with zh/en copy and group/entry labels', () => {
  assert.equal(NS, 'eduwork-extensions')
  assert.equal(copy.zh.title, 'JDwork 扩展')
  assert.equal(copy.en.title, 'JDwork extensions')
  assert.ok(copy.zh.groupTools && copy.zh.groupConnectors && copy.zh.groupMarket)
  assert.ok(copy.zh.disabledKeepsData && copy.en.disabledKeepsData)
  assert.match(copy.zh.disabledKeepsData, /保留你的配置和数据/)
})

test('catalog rows carry groups and in-row path guidance for connectors and the market', () => {
  const connectors = extensions.find(e => e.name === '@deepseek-ai/dsh-client-ui-connectors')
  const market = extensions.find(e => e.name === '@deepseek-ai/dsh-experimental-plugin-market-bundle')
  assert.equal(connectors.group, 'connectors')
  assert.equal(market.group, 'market')
  assert.match(connectors.entry.zh, /连接器/)
  assert.match(market.entry.zh, /发现/)
  assert.equal(connectors.documentation, 'https://github.com/deepseek-ai/deepseek-harness/tree/main/packages/experimental/client-ui-connectors')
  for (const row of extensions) {
    assert.ok(['tools', 'connectors', 'market'].includes(row.group))
  }
})

test('groupedRows returns the fixed JDwork group order with members', () => {
  const groups = groupedRows([{ name: 'a', group: 'market' }, { name: 'b', group: 'tools' }, { name: 'c', group: 'connectors' }])
  assert.deepEqual(groupOrder, ['tools', 'connectors', 'market'])
  assert.deepEqual(groups.map(g => g.group), ['tools', 'connectors', 'market'])
  assert.deepEqual(groups.map(g => g.rows.map(r => r.name)), [['b'], ['c'], ['a']])
})

test('the client module declares every identifier it renders with', () => {
  const source = readFileSync(fileURLToPath(new URL('../../dsh-plugins/client-ui-extensions/src/client.js', import.meta.url)), 'utf8')
  for (const name of ['CONFIG_SLOT', 'NS', 'copy', 'extensionPacks', 'groupedRows']) {
    const declared = new RegExp(`(?:import\\s*\\{[^}]*\\b${name}\\b[^}]*\\}|export const ${name}\\b|const ${name}\\b)`)
    assert.match(source, declared, `${name} must be declared or imported in client.js`)
  }
  // CONFIG_SLOT is exported from this module itself, not imported from strings.js
  assert.match(source, /export const CONFIG_SLOT = 'eduwork\.extensions\.config'/)
})
