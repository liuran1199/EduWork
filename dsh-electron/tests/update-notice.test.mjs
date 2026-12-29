import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { linuxUpdateNotice, newerNoticeVersion, parseNoticeVersion, startLinuxUpdateNotice } from '../src/update-notice.mjs'
import { softwareUpdateControl } from '../src/software-update-control.mjs'
import { updateCoordinator } from '../src/update-coordinator.mjs'

const current = '0.1.0-dev.20261228.3'
const next = '0.1.0-dev.20261229.4'
const manifestURL = 'https://jdwork.invalid/updates/development/latest-uos.json'
const downloadPageURL = 'https://jdwork.invalid/download'
const settings = {
  distribution: 'jdwork',
  linuxUpdateNotice: { manifestURL, downloadPageURL, intervalHours: 24, initialDelaySeconds: 5 },
}
const manifest = (overrides = {}) => ({
  schemaVersion: 1, distribution: 'jdwork', platform: 'uos', channel: 'development',
  status: 'published-test', updateMode: 'manual-download', version: next, releaseDate: '2026-12-29', ...overrides,
})

test('the Electron shell build includes the update notice backend', async () => {
  const build = await readFile(new URL('../scripts/build-shell.mjs', import.meta.url), 'utf8')
  assert.match(build, /const electronAdapters = \[[^\]]*'update-notice\.mjs'/s)
})

test('only an edition-configured HTTPS notice enables the read-only backend', () => {
  const notice = linuxUpdateNotice(settings)
  assert.deepEqual(notice, { manifestURL, downloadPageURL, intervalHours: 24, initialDelaySeconds: 5 })
  const changed = change => linuxUpdateNotice({ ...settings, linuxUpdateNotice: { ...settings.linuxUpdateNotice, ...change } })
  for (const change of [
    { manifestURL: 'http://jdwork.invalid/latest.json' }, { downloadPageURL: 'http://jdwork.invalid/download' },
    { manifestURL: 'https://user:pass@jdwork.invalid/latest.json' }, { downloadPageURL: 'https://jdwork.invalid/download#x' },
    { intervalHours: 0 }, { intervalHours: 169 }, { initialDelaySeconds: 0 }, { initialDelaySeconds: 1.5 },
  ]) assert.equal(changed(change), null)
  for (const change of [{ linuxReleaseChecks: true }, { sourceAlpha: true }, { linuxUpdateNotice: null }])
    assert.equal(linuxUpdateNotice({ ...settings, ...change }), null)
  assert.equal(linuxUpdateNotice({}), null)
  // User-facing update overrides never create or replace the trusted notice targets.
  assert.equal(linuxUpdateNotice({ ...settings, updates: { manifestURL: 'https://evil.invalid/latest.json' } }).manifestURL, manifestURL)
})

test('notice versions use strict numeric dev-build comparison and never downgrade', () => {
  assert.deepEqual(parseNoticeVersion('0.1.0-dev.20261229.4'), [0, 1, 0, 20261229, 4])
  assert.equal(newerNoticeVersion('0.1.0-dev.20261229.10', '0.1.0-dev.20261229.9'), true)
  assert.equal(newerNoticeVersion('0.1.1-dev.20261229.1', '0.1.0-dev.20261229.999'), true)
  assert.equal(newerNoticeVersion('0.1.0-dev.20261230.1', '0.1.0-dev.20261229.10'), true)
  assert.equal(newerNoticeVersion(next, next), false)
  assert.equal(newerNoticeVersion('0.1.0-dev.20261228.3', next), false)
  for (const bad of ['v0.1.0-dev.20261229.4', '0.1.0-dev.20261229.0', '0.1.0-dev.2026129.4', '0.1.0', '../0.1.0-dev.20261229.4', null])
    assert.equal(parseNoticeVersion(bad), null)
  assert.equal(newerNoticeVersion('invalid', next), null)
})

test('manual and background checks only expose a newer official-page reminder, never an installer', async t => {
  const dataRoot = await mkdtemp(join(tmpdir(), 'update-notice-'))
  t.after(() => rm(dataRoot, { recursive: true, force: true }))
  const notice = linuxUpdateNotice(settings)
  let calls = 0, opened = [], mode = 'json', response = manifest({ url: 'https://evil.invalid/installer.deb', downloadPageURL: 'https://evil.invalid/' })
  const fetcher = async (url, options) => {
    calls++
    assert.equal(url, manifestURL)
    assert.equal(options.method, 'GET'); assert.equal(options.credentials, 'omit')
    assert.equal(options.redirect, 'error'); assert.equal(options.cache, 'no-store')
    assert.deepEqual(options.headers, { Accept: 'application/json' })
    if (mode === 'throw') throw Error('offline')
    if (mode === '404') return new Response('not found', { status: 404 })
    if (mode === 'bad-json') return new Response('{not json', { status: 200 })
    if (mode === 'large') return new Response('x'.repeat(256 * 1024 + 1), { status: 200 })
    return Response.json(response)
  }
  const software = await softwareUpdateControl({
    dataRoot, version: current, policy: 'development', defaultEnabled: true, manualDownload: true,
    start: ({ policy }) => startLinuxUpdateNotice({ version: current, policy, distribution: 'jdwork', notice, fetcher,
      openExternal: async url => opened.push(url) }),
  })
  t.after(() => software.close())
  const content = { snapshot: () => ({ state: 'idle' }), state: {}, check: async () => {}, selectPolicy: async () => {} }
  const { action } = updateCoordinator({ software, content, version: current })
  const initial = await action('status')
  assert.equal(calls, 0)
  assert.equal(initial.update.enabled, true); assert.equal(initial.update.userEnabled, true)
  assert.equal(initial.update.manualDownload, true); assert.equal(initial.update.state, 'idle')
  assert.equal(initial.url, downloadPageURL)

  const found = await action('check-updates')
  assert.equal(calls, 1); assert.equal(found.update.state, 'available'); assert.equal(found.update.latestVersion, next)
  assert.equal(found.update.releaseDate, '2026-12-29'); assert.equal(found.update.releaseNotesURL, downloadPageURL)
  assert.equal(found.update.manualDownloadTitle, '应用更新提醒')
  assert.match(found.update.manualDownloadHelp, /不会自动下载或安装/)
  assert.equal(found.update.downloadActionLabel, '前往官方下载页'); assert.equal(found.update.upToDateMessage, '当前已是最新测试版')
  assert.equal(opened.length, 0)

  const openedStatus = await action('download-update')
  assert.deepEqual(opened, [downloadPageURL])
  assert.equal(openedStatus.update.state, 'available'); assert.equal(calls, 1)
  await assert.rejects(software.action('install-update'), /仅提供官方下载页提醒/)
  await assert.rejects(software.action('schedule-update'), /仅提供官方下载页提醒/)
  assert.deepEqual(opened, [downloadPageURL]); assert.equal(calls, 1)

  response = manifest({ version: current }); mode = 'json'
  const same = await action('check-updates')
  assert.equal(calls, 2); assert.equal(same.update.state, 'up_to_date'); assert.equal(same.update.latestVersion, undefined)
  assert.equal(same.update.upToDateMessage, '当前已是最新测试版')
  await assert.rejects(action('download-update'), /请先检查更新/)
  response = manifest({ version: '0.1.0-dev.20261228.3' })
  assert.equal((await action('check-updates-background')).update.state, 'up_to_date')

  for (const failure of ['throw', '404', 'bad-json', 'large']) {
    mode = failure
    const before = calls
    const failed = await action('check-updates')
    assert.equal(calls, before + 1); assert.equal(failed.update.state, 'error')
    assert.equal(failed.update.error, '检查更新失败，请检查网络后重试，或前往官方下载页。')
    assert.equal(failed.update.latestVersion, undefined); assert.equal(opened.length, 1)
    await assert.rejects(action('download-update'), /请先检查更新/)
  }
  for (const bad of [
    { version: 'v0.1.0-dev.20261229.4' }, { status: 'draft' }, { updateMode: 'auto-install' }, { platform: 'windows' },
    { distribution: 'other' }, { channel: 'stable' }, { releaseDate: '2026/12/29' }, { schemaVersion: 2 },
  ]) {
    mode = 'json'; response = manifest(bad)
    const failed = await action('check-updates')
    assert.equal(failed.update.state, 'error')
  }

  response = manifest(); mode = 'json'
  await action('disable-software-updates')
  const offCount = calls
  const disabled = await action('check-updates')
  assert.equal(calls, offCount); assert.equal(disabled.update.state, 'disabled'); assert.equal(disabled.update.userEnabled, false)
  await action('enable-software-updates')
  assert.equal((await action('check-updates-background')).update.state, 'available')
  assert.equal(calls, offCount + 1); assert.deepEqual(opened, [downloadPageURL])
})

test('a disabled notice preference persists and never starts the backend or checks a feed', async t => {
  const dataRoot = await mkdtemp(join(tmpdir(), 'update-notice-off-'))
  t.after(() => rm(dataRoot, { recursive: true, force: true }))
  const notice = linuxUpdateNotice(settings)
  let calls = 0, starts = 0
  const make = () => softwareUpdateControl({ dataRoot, version: current, policy: 'development', defaultEnabled: true,
    manualDownload: true, start: ({ policy }) => { starts++; return startLinuxUpdateNotice({ version: current, policy, distribution: 'jdwork', notice,
      fetcher: async () => { calls++; return Response.json(manifest()) }, openExternal: async () => {} }) } })
  const first = await make(); t.after(() => first.close())
  assert.equal((await first.action('status')).update.state, 'idle')
  await first.action('disable-software-updates'); await first.close()
  const second = await make(); t.after(() => second.close())
  assert.equal((await second.action('status')).update.state, 'disabled')
  await second.action('check-updates')
  assert.equal(calls, 0); assert.equal(starts, 1)
})
