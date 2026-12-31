// Sidebar guest cookie compatibility.
//
// Chromium rejects `Set-Cookie` attributes that pair `SameSite=None` with no
// `Secure`, by silently dropping the cookie. Chrome is lenient for HTTPS origins
// and treats the cookie as Secure; Electron applies the strict rule. Sites that
// rely on such a cookie for a login hand-off (the campus onestop portal writes
// `login_redirect_url=...; path=/; samesite=None`) therefore work in a system
// browser but lose their post-login redirect inside a guest webview, which makes
// the site restart its login flow on every page load.
//
// This module restores Chrome's behaviour for guest sessions only: on HTTPS
// responses, add `Secure` to a `SameSite=None` cookie that lacks it. Nothing else
// changes — other cookies, HTTP responses and all other response headers pass
// through untouched.
export const SIDEBAR_COOKIE_COMPAT_VERSION = 1

const SECURE = /;\s*secure\b/i
const SAME_SITE_NONE = /;\s*samesite\s*=\s*none\b/i

/** Return the rewritten cookie lines, or `null` when nothing has to change. */
export function secureSameSiteNoneCookies(setCookie, { https = true } = {}) {
  if (!https || !setCookie) return null
  const lines = Array.isArray(setCookie) ? setCookie.map(String) : [String(setCookie)]
  const fixed = lines.map(line => (SAME_SITE_NONE.test(line) && !SECURE.test(line) ? `${line}; Secure` : line))
  return fixed.some((line, index) => line !== lines[index]) ? fixed : null
}

/**
 * Rewrite `Set-Cookie` on `responseHeaders` in place. Returns the rewritten
 * cookie lines when a change was made, otherwise `null`.
 */
export function applySidebarCookieCompat(responseHeaders, url) {
  if (!responseHeaders || !/^https:/i.test(String(url))) return null
  const key = Object.keys(responseHeaders).find(name => name.toLowerCase() === 'set-cookie')
  if (!key) return null
  const fixed = secureSameSiteNoneCookies(responseHeaders[key])
  if (!fixed) return null
  delete responseHeaders[key]
  responseHeaders['set-cookie'] = fixed
  return fixed
}

/** Register the compatibility hook on a guest session. Returns the handler. */
export function installSidebarCookieCompat(browserSession) {
  const handler = (details, callback) => {
    applySidebarCookieCompat(details.responseHeaders, details.url)
    callback({ responseHeaders: details.responseHeaders })
  }
  browserSession.webRequest.onHeadersReceived(handler)
  return handler
}
