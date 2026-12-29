// Read-only Linux update notices for an edition that publishes a static
// manifest. This backend never downloads or installs a package. It only
// compares the manifest version with the running version and can open the
// edition-configured official HTTPS download page after an explicit click.

const MAX_MANIFEST_BYTES = 256 * 1024
const VERSION_PATTERN = /^(\d+)\.(\d+)\.(\d+)-dev\.(\d{8})\.([1-9]\d*)$/
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/
const CHECK_FAILED = '检查更新失败，请检查网络后重试，或前往官方下载页。'

function httpsURL(value) {
  if (typeof value !== 'string' || value.length > 2048) return null
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' || url.username || url.password || url.hash) return null
    return url.href
  } catch { return null }
}

/** Validate the edition-owned opt-in settings. User update overrides are not accepted. */
export function linuxUpdateNotice(settings) {
  const notice = settings?.linuxUpdateNotice
  if (!notice || typeof notice !== 'object' || Array.isArray(notice)) return null
  // Do not run two different Linux updater backends at once.
  if (settings.linuxReleaseChecks || settings.sourceAlpha) return null
  const manifestURL = httpsURL(notice.manifestURL)
  const downloadPageURL = httpsURL(notice.downloadPageURL)
  const intervalHours = notice.intervalHours ?? 24
  const initialDelaySeconds = notice.initialDelaySeconds ?? 5
  if (!manifestURL || !downloadPageURL) return null
  if (typeof intervalHours !== 'number' || !Number.isFinite(intervalHours) || intervalHours < 1 || intervalHours > 168) return null
  if (!Number.isInteger(initialDelaySeconds) || initialDelaySeconds < 1 || initialDelaySeconds > 120) return null
  return Object.freeze({ manifestURL, downloadPageURL, intervalHours, initialDelaySeconds })
}

export function parseNoticeVersion(value) {
  if (typeof value !== 'string') return null
  const match = VERSION_PATTERN.exec(value)
  return match ? match.slice(1).map(Number) : null
}

// True only when candidate is a strictly newer X.Y.Z-dev.YYYYMMDD.N version.
// Numeric comparison avoids lexical mistakes such as .10 < .9 and never downgrades.
export function newerNoticeVersion(candidate, current) {
  const next = parseNoticeVersion(candidate), present = parseNoticeVersion(current)
  if (!next || !present) return null
  for (let index = 0; index < next.length; index++) {
    if (next[index] !== present[index]) return next[index] > present[index]
  }
  return false
}

function readManifest(manifest, { distribution, version }) {
  if (!manifest || typeof manifest !== 'object' || Array.isArray(manifest)) throw Error('Invalid update manifest')
  if (manifest.schemaVersion !== 1 || manifest.distribution !== distribution || manifest.platform !== 'uos'
    || manifest.channel !== 'development' || manifest.status !== 'published-test' || manifest.updateMode !== 'manual-download') {
    throw Error('Unexpected update manifest')
  }
  const newer = newerNoticeVersion(manifest.version, version)
  if (newer === null) throw Error('Invalid update version')
  if (manifest.releaseDate !== undefined && (typeof manifest.releaseDate !== 'string' || !DATE_PATTERN.test(manifest.releaseDate))) {
    throw Error('Invalid release date')
  }
  return { newer, latestVersion: manifest.version, releaseDate: manifest.releaseDate }
}

async function fetchManifest(fetcher, manifestURL) {
  const response = await fetcher(manifestURL, {
    method: 'GET', headers: { Accept: 'application/json' }, credentials: 'omit', redirect: 'error',
    cache: 'no-store', signal: AbortSignal.timeout(15_000),
  })
  if (!response.ok) throw Error('HTTP ' + response.status)
  const declared = Number(response.headers?.get?.('content-length'))
  if (Number.isFinite(declared) && declared > MAX_MANIFEST_BYTES) throw Error('Manifest too large')
  const chunks = []
  let total = 0
  if (response.body) {
    for await (const chunk of response.body) {
      total += chunk.byteLength
      if (total > MAX_MANIFEST_BYTES) throw Error('Manifest too large')
      chunks.push(Buffer.from(chunk))
    }
  }
  if (total === 0) throw Error('Empty update manifest')
  return JSON.parse(Buffer.concat(chunks).toString('utf8'))
}

export function startLinuxUpdateNotice({ version, policy = 'development', distribution, notice, fetcher, openExternal }) {
  if (!notice || typeof fetcher !== 'function' || typeof openExternal !== 'function') throw Error('Update notice is not configured')
  let state = 'idle', latestVersion, releaseDate, error

  function status() {
    // These labels are consumed by the existing workbench update panel. They
    // describe a notice only; no downloaded or installable package exists.
    const update = {
      enabled: true, state, policy, policies: ['development'], manualDownload: true, busy: state === 'checking',
      latestVersion, releaseDate, error, releaseNotesURL: state === 'available' ? notice.downloadPageURL : undefined, releaseNotesLabel: '查看更新说明',
      manualDownloadTitle: '应用更新提醒', manualDownloadHelp: '请前往官方下载页下载新版安装包，并按页面说明安装；本提醒不会自动下载或安装，会话和设置保存在用户目录中。',
      downloadActionLabel: '前往官方下载页', upToDateMessage: '当前已是最新测试版',
      channelHint: '仅检查已发布的 UOS 测试版；手动检查不受自动检查间隔限制。',
    }
    return { shell: 'electron', version, phase: state, url: notice.downloadPageURL, update }
  }

  return {
    close() { latestVersion = releaseDate = error = undefined },
    async action(action) {
      if (action === 'status') return status()
      if (action === 'check-updates' || action === 'check-updates-background') {
        state = 'checking'
        latestVersion = releaseDate = error = undefined
        try {
          const manifest = readManifest(await fetchManifest(fetcher, notice.manifestURL), { distribution, version })
          if (manifest.newer) { latestVersion = manifest.latestVersion; releaseDate = manifest.releaseDate; state = 'available' }
          else state = 'up_to_date'
        } catch {
          state = 'error'
          error = CHECK_FAILED
        }
        return status()
      }
      if (action === 'download-update') {
        if (state !== 'available' || !latestVersion) throw Error('请先检查更新')
        await openExternal(notice.downloadPageURL)
        return status()
      }
      if (action === 'use-development-updates') return status()
      if (action === 'use-stable-updates') throw Error('UOS 测试版只提供开发预览版更新提醒')
      throw Error('此更新仅提供官方下载页提醒，不会自动下载或安装')
    },
  }
}
