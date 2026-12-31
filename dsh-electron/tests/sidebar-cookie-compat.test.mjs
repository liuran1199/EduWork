import test from 'node:test'
import assert from 'node:assert/strict'
import { applySidebarCookieCompat, secureSameSiteNoneCookies } from '../src/sidebar-cookie-compat.mjs'
import { adaptNativeDesktopSource } from '../scripts/native-desktop-source.mjs'

test('a SameSite=None cookie without Secure gains Secure on HTTPS responses', () => {
  const headers = { 'Set-Cookie': 'login_redirect_url=https%3A%2F%2Fservice.example.edu.cn%2Ffe%2Fx%3Fplatform_id%3D23; path=/; samesite=None' }
  const fixed = applySidebarCookieCompat(headers, 'https://service.example.edu.cn/api/login/main')
  assert.deepEqual(fixed, ['login_redirect_url=https%3A%2F%2Fservice.example.edu.cn%2Ffe%2Fx%3Fplatform_id%3D23; path=/; samesite=None; Secure'])
  assert.equal(headers['set-cookie'].length, 1)
  assert.equal(headers['Set-Cookie'], undefined, 'the original key is replaced, not duplicated')
})

test('cookies that are already compliant are left byte-for-byte unchanged', () => {
  const cases = [
    'a=1; path=/; SameSite=None; Secure',
    'a=1; path=/; SameSite=None; secure',
    'a=1; path=/; SameSite=Lax',
    'a=1; path=/; HttpOnly',
    'SESSION=abc; Path=/tpass/; HttpOnly',
  ]
  for (const line of cases) {
    const headers = { 'set-cookie': [line] }
    assert.equal(applySidebarCookieCompat(headers, 'https://sso.example.edu.cn/tpass/login'), null, line)
    assert.deepEqual(headers['set-cookie'], [line])
  }
})

test('only the offending line in a multi-cookie response is rewritten', () => {
  const headers = { 'set-cookie': ['keep=1; Path=/; HttpOnly', 'fix=2; path=/; samesite=none', 'also=3; Path=/; SameSite=None; Secure'] }
  const fixed = applySidebarCookieCompat(headers, 'https://service.example.edu.cn/')
  assert.deepEqual(fixed, ['keep=1; Path=/; HttpOnly', 'fix=2; path=/; samesite=none; Secure', 'also=3; Path=/; SameSite=None; Secure'])
})

test('HTTP responses and cookie-less responses are never touched', () => {
  const http = { 'set-cookie': 'a=1; path=/; samesite=None' }
  assert.equal(applySidebarCookieCompat(http, 'http://service.example.edu.cn/'), null)
  assert.deepEqual(http['set-cookie'], 'a=1; path=/; samesite=None')
  const none = { 'content-type': 'text/html' }
  assert.equal(applySidebarCookieCompat(none, 'https://service.example.edu.cn/'), null)
  assert.equal(secureSameSiteNoneCookies(['a=1; samesite=None'], { https: false }), null)
})

test('the upstream browser-guests transform installs the hook inside configureSession and nowhere else', () => {
  const upstream = [
    "import { randomUUID } from 'node:crypto'\n",
    "import { DESKTOP_IPC } from './ipc.ts'\n",
    'export class DesktopBrowserGuests {\n',
    '  private configureSession(browserSession: Session): void {\n',
    '    browserSession.webRequest.onBeforeRequest((details, callback) => {\n',
    "      const url = new URL(details.url)\n",
    "      const network = ['http:', 'https:', 'ws:', 'wss:'].includes(url.protocol)\n",
    '      callback({ cancel: network\n',
    "        ? url.username !== '' || url.password !== '' || this.isApplicationHost(url)\n",
    "        : !['about:', 'data:', 'blob:'].includes(url.protocol) })\n",
    '    })\n',
    '  }\n',
    '}\n',
  ].join('')
  const out = adaptNativeDesktopSource('apps/desktop/src/browser-guests.ts', upstream)
  assert.equal(out.split('installSidebarCookieCompat').length, 3, 'exactly one import and one call')
  assert.match(out, /import \{ installSidebarCookieCompat \} from '\.\/sidebar-cookie-compat\.mjs'\n/)
  assert.match(out, /\n    \}\)\n    installSidebarCookieCompat\(browserSession\)\n  \}\n/, 'the call is the last statement of configureSession')
  assert.equal(out.split('onBeforeRequest').length, 2, 'the upstream request filter is kept')
})

test('the transform refuses to guess when the upstream anchor drifts', () => {
  const drifted = "import { DESKTOP_IPC } from './ipc.ts'\nexport class X {}\n"
  assert.throws(() => adaptNativeDesktopSource('apps/desktop/src/browser-guests.ts', drifted), /anchor changed/)
  // Other upstream inputs never receive the hook.
  const other = "export const untouched = 1\n"
  assert.equal(adaptNativeDesktopSource('apps/desktop/src/keyboard.ts', other).includes('sidebar-cookie-compat'), false)
})
