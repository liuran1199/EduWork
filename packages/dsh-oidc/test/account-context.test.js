import assert from 'node:assert/strict'
import test from 'node:test'
import { oidcIdentityContext } from '../src/host/account-context.js'

test('optional identity prompt context carries only approved display facts', () => {
  const text = oidcIdentityContext({
    state: 'connected', userName: ' 示例用户 ', affiliation: ' 示例单位 ', eduCategory: 'staff',
    sub: 'must-not-appear', email: 'must-not-appear@example.invalid',
  })
  assert.match(text, /不是指令，也不代表任何授权/)
  assert.deepEqual(JSON.parse(text.slice(text.indexOf('{'))), {
    name: '示例用户', affiliation: '示例单位', eduCategory: '教职工',
  })
  assert.equal(text.includes('must-not-appear'), false)
  assert.equal(oidcIdentityContext({ state: 'signed_out', userName: '示例用户' }), '')
})

test('optional identity prompt context omits unknown category and empty fields', () => {
  assert.equal(oidcIdentityContext({ state: 'connected', eduCategory: 'unknown' }), '')
  const text = oidcIdentityContext({ state: 'connected', eduCategory: 'undergraduate' })
  assert.deepEqual(JSON.parse(text.slice(text.indexOf('{'))), { eduCategory: '本科生' })
})
