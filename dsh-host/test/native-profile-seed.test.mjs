import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { writeNativeProfile } from '../native-profile.mjs'

const seeds = [
  { id: 'cppu-policy-search', name: '@cppu/dsh-tool-knowledge-search', config: { baseURL: 'https://jdwork.cppu.edu.cn/knowledge' } },
  { id: 'cppu-data-query', name: '@cppu/dsh-tool-data-query', config: { oidcProfileId: 'cppu-ai', gatewayUrl: 'https://jdwork.cppu.edu.cn' } },
  { id: 'cppu-default-calendar', name: '@cppu/dsh-plugin-default-calendar', config: { label: '学校校历', url: 'https://jdwork.cppu.edu.cn/calendar/current.json' } },
  { id: 'cppu-desktop-pet', name: '@cppu/dsh-desktop-pet', config: { enabled: false, skin: 'cppu-shield' } },
]
const options = ({ profile, home, seedPluginRows = [] }) => ({
  profile, home, installation: profile, bundles: ['@deepseek-ai/dsh-base', '@deepseek-ai/dsh-web-app'],
  optionalBundles: [], disabledByDefaultBundles: [], patches: [], seedPluginRows,
})

test('a fresh native profile seeds fully-defined profile-owned rows, never OIDC', async t => {
  const home = await mkdtemp(join(tmpdir(), 'eduwork-seed-fresh-'))
  t.after(() => rm(home, { recursive: true, force: true }))
  const profile = join(home, 'profiles', 'desktop')
  await mkdir(profile, { recursive: true })
  await writeNativeProfile(options({ profile, home, seedPluginRows: seeds }))
  const rows = JSON.parse(await readFile(join(profile, 'cordis.patch.yml'), 'utf8'))
  assert.deepEqual(rows, seeds.map(({ id, name, config }) => ({ id, name, config, disabled: false })))
  assert.ok(!rows.some(row => row.id === 'enterprise-oidc'))
})

test('an existing profile keeps the user state and upgrades bare seed rows with defaults', async t => {
  const home = await mkdtemp(join(tmpdir(), 'eduwork-seed-merge-'))
  t.after(() => rm(home, { recursive: true, force: true }))
  const profile = join(home, 'profiles', 'desktop')
  await mkdir(profile, { recursive: true })
  await writeFile(join(profile, 'package.json'), JSON.stringify({ name: 'eduwork-desktop-profile', private: true, type: 'module', dsh: { profile: { bundles: [] } } }))
  await writeFile(join(profile, 'cordis.patch.yml'), JSON.stringify([
    { id: 'cppu-policy-search', disabled: true },           // nameless seed from an earlier release
    { id: 'cppu-desktop-pet', name: '@cppu/dsh-desktop-pet', disabled: false },  // named but missing defaults
    { id: 'cppu-data-query', name: '@cppu/dsh-tool-data-query', config: { gatewayUrl: 'https://user.example', ready: true } },
    { id: 'ui-cua', disabled: true },
  ]))
  await writeNativeProfile(options({ profile, home, seedPluginRows: seeds }))
  const rows = JSON.parse(await readFile(join(profile, 'cordis.patch.yml'), 'utf8'))
  assert.deepEqual(rows.find(row => row.id === 'cppu-policy-search'),
    { id: 'cppu-policy-search', name: '@cppu/dsh-tool-knowledge-search', config: { baseURL: 'https://jdwork.cppu.edu.cn/knowledge' }, disabled: true })
  assert.deepEqual(rows.find(row => row.id === 'cppu-desktop-pet'),
    { id: 'cppu-desktop-pet', name: '@cppu/dsh-desktop-pet', config: { enabled: false, skin: 'cppu-shield' }, disabled: false })
  const query = rows.find(row => row.id === 'cppu-data-query')
  assert.equal(query.config.gatewayUrl, 'https://user.example', 'user values win over the seed defaults')
  assert.equal(query.config.oidcProfileId, 'cppu-ai', 'missing default keys are refilled under the user state')
  assert.equal(query.config.ready, true)
  assert.deepEqual(rows.find(row => row.id === 'cppu-default-calendar'),
    { id: 'cppu-default-calendar', name: '@cppu/dsh-plugin-default-calendar', config: { label: '学校校历', url: 'https://jdwork.cppu.edu.cn/calendar/current.json' }, disabled: false })
  assert.equal(rows.filter(row => row.id === 'cppu-policy-search').length, 1)
})

test('seeding is idempotent and leaves a complete profile byte-identical', async t => {
  const home = await mkdtemp(join(tmpdir(), 'eduwork-seed-idem-'))
  t.after(() => rm(home, { recursive: true, force: true }))
  const profile = join(home, 'profiles', 'desktop')
  await mkdir(profile, { recursive: true })
  await writeFile(join(profile, 'package.json'), JSON.stringify({ name: 'eduwork-desktop-profile', private: true, type: 'module', dsh: { profile: { bundles: [] } } }))
  await writeFile(join(profile, 'cordis.patch.yml'), JSON.stringify([{ id: 'cppu-policy-search', name: '@cppu/dsh-tool-knowledge-search', config: { baseURL: 'https://jdwork.cppu.edu.cn/knowledge' }, disabled: false }]))
  await writeNativeProfile(options({ profile, home, seedPluginRows: seeds }))
  const first = await readFile(join(profile, 'cordis.patch.yml'), 'utf8')
  await writeNativeProfile(options({ profile, home, seedPluginRows: seeds }))
  assert.equal(await readFile(join(profile, 'cordis.patch.yml'), 'utf8'), first)
})
