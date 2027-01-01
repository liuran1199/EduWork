import test from 'node:test'
import assert from 'node:assert/strict'
import { NS, copy } from '../../dsh-plugins/client-ui-extensions/lib/strings.js'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { extensions } from '../../dsh-plugins/client-ui-extensions/lib/catalog.js'

test('the plugins page separates JDwork and EduWork tabs with zh/en copy', () => {
  assert.equal(NS, 'eduwork-extensions')
  assert.equal(copy.zh.title, 'JDwork 扩展')
  assert.equal(copy.zh.publicTitle, 'EduWork 扩展')
  assert.equal(copy.en.title, 'JDwork extensions')
  assert.equal(copy.en.publicTitle, 'EduWork extensions')
  assert.ok(copy.zh.groupSchool && copy.zh.groupThirdParty && copy.zh.groupPublic)
  assert.ok(copy.zh.disabledKeepsData && copy.en.disabledKeepsData)
  assert.match(copy.zh.disabledKeepsData, /保留你的配置和数据/)
  assert.match(copy.zh.thirdPartyConfirm, /未经学校审核/)
})

test('catalog rows keep their groups; the community market is a third-party source', () => {
  const connectors = extensions.find(e => e.name === '@deepseek-ai/dsh-client-ui-connectors')
  const market = extensions.find(e => e.name === '@deepseek-ai/dsh-experimental-plugin-market-bundle')
  const community = extensions.find(e => e.name === 'dshmarket')
  assert.equal(connectors.group, 'connectors')
  assert.equal(market.group, 'market')
  assert.equal(community.group, 'thirdParty')
  assert.equal(community.defaultEnabled, true)
  assert.ok(community.title.zh && community.title.en && community.description.zh && community.description.en)
  assert.match(community.requirement.zh, /第三方内容/)
  for (const row of extensions) {
    assert.ok(['tools', 'connectors', 'market', 'thirdParty'].includes(row.group))
  }
})

test('the client module declares every identifier it renders with and drops the starter packs', () => {
  const source = readFileSync(fileURLToPath(new URL('../../dsh-plugins/client-ui-extensions/src/client.js', import.meta.url)), 'utf8')
  for (const name of ['CONFIG_SLOT', 'NS', 'copy']) {
    const declared = new RegExp(`(?:import\\s*\\{[^}]*\\b${name}\\b[^}]*\\}|export const ${name}\\b|const ${name}\\b)`)
    assert.match(source, declared, `${name} must be declared or imported in client.js`)
  }
  assert.match(source, /export const CONFIG_SLOT = 'eduwork\.extensions\.config'/)
  assert.match(source, /publicTitle/)
  assert.doesNotMatch(source, /extensionPacks|enablePack|recommendationTitle/)
})
