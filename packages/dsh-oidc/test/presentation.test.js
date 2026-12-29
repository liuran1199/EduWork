import assert from 'node:assert/strict'
import fs from 'node:fs'
import test from 'node:test'
import {
  accountEduCategory, accountOrganization, accountStatusLine, accountUserName, modelCapabilitySummary, runtimeModelDraft, serializeRuntimeModelDraft,
} from '../src/client/presentation.js'

const profile = { displayName: 'ECNU Chat', organization: '华东师范大学' }

test('account presentation prefers the standard UserInfo name projected as userName', () => {
  const userName = accountUserName({ userName: '  示例用户  ', credentialReady: true })
  assert.equal(userName, '示例用户')
  assert.equal(accountStatusLine(profile, '企业模型已连接', userName), '华东师范大学 · 企业模型已连接')
})

test('account presentation keeps institution branding when no identity session exists', () => {
  const userName = accountUserName({ credentialReady: false })
  assert.equal(userName, '')
  assert.equal(accountStatusLine(profile, '点击设置完成登录', userName), '点击设置完成登录')
})

test('bounded brand organization name overrides the deployment label on presentation surfaces', () => {
  const branded = { ...profile, brand: { organizationName: '示例大学' } }
  assert.equal(accountOrganization(branded), '示例大学')
  assert.equal(accountStatusLine(branded, '企业模型已连接', '示例用户'), '示例大学 · 企业模型已连接')
})

test('account presentation shows the verified affiliation and education category', () => {
  assert.equal(accountEduCategory({ eduCategory: ' staff ' }), 'staff')
  assert.equal(accountEduCategory({ eduCategory: 'unknown' }), '')
  assert.equal(accountEduCategory({}), '')
  assert.equal(accountStatusLine(profile, '已连接', '示例用户', '信息化与网络管理处', '教职工'),
    '信息化与网络管理处 · 教职工 · 已连接')
  assert.equal(accountStatusLine(profile, '', '示例用户', '信息化与网络管理处', '教职工'),
    '信息化与网络管理处 · 教职工')
  assert.equal(accountStatusLine(profile, '', '', '信息化与网络管理处', '教职工'),
    '信息化与网络管理处 · 教职工')
  assert.equal(accountStatusLine(profile, '', '示例用户'), '华东师范大学')
})

test('the connected footer drops the enterprise-model suffix without touching other account states', () => {
  const client = fs.readFileSync(new URL('../src/client/index.ts', import.meta.url), 'utf8')
  assert.match(client, /const statusLabel = status\?\.state === 'connected' \? '' : t\('account\.footerSetup'\)/)
  const footer = client.slice(client.indexOf('function FooterAccount'), client.indexOf('export async function apply'))
  assert.doesNotMatch(footer, /account\.footerConnected|account\.identityConnected/)
  assert.match(footer, /accountStatusLine\(profile, statusLabel, userName, accountAffiliation\(status\), educationLabel\)/)
})

test('shared provider presentation preserves desktop model capabilities', () => {
  const summary = modelCapabilitySummary({
    id: 'campus-plus', name: 'Campus Plus', input: ['text', 'image'],
    reasoningEfforts: { high: 'high', low: 'low' },
  }, { defaultContextWindow: 262144, defaultMaxTokens: 32768 })
  assert.equal(summary.multimodal, true)
  assert.deepEqual(summary.reasoningEfforts, ['low', 'high'])
  assert.equal(summary.contextWindow, '256K')

  const draft = runtimeModelDraft({ id: 'campus-plus', input: ['text', 'image'], reasoning: false })
  assert.equal(draft.reasoningSupported, false)
  assert.deepEqual(serializeRuntimeModelDraft(draft), { id: 'campus-plus', name: 'campus-plus', input: ['text', 'image'], reasoning: false })

  const exact = runtimeModelDraft({
    id: 'reasoner', reasoningEfforts: { low: 'low', medium: 'medium', xhigh: 'xhigh' }, defaultReasoningEffort: 'medium',
  })
  assert.deepEqual(serializeRuntimeModelDraft(exact), {
    id: 'reasoner', name: 'reasoner', input: ['text'],
    reasoningEfforts: { low: 'low', medium: 'medium', xhigh: 'xhigh' }, defaultReasoningEffort: 'medium',
    compat: { supportsReasoningEffort: true },
  })
  exact.defaultReasoningEffort = 'max'
  assert.throws(() => serializeRuntimeModelDraft(exact), /must be one of the selected/)
})
