import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { writeNativeProfile, switchableEditionPluginIds } from '../native-profile.mjs'

const options = ({ profile, home, seedPluginRows = [] }) => ({
  profile, home, installation: profile, bundles: ['@deepseek-ai/dsh-base', '@deepseek-ai/dsh-web-app'],
  optionalBundles: [], disabledByDefaultBundles: [], patches: [], seedPluginRows,
})

test('a fresh native profile seeds the switchable edition plugin rows, never OIDC', async t => {
  const home = await mkdtemp(join(tmpdir(), 'eduwork-seed-fresh-'))
  t.after(() => rm(home, { recursive: true, force: true }))
  const profile = join(home, 'profiles', 'desktop')
  await mkdir(profile, { recursive: true })
  await writeNativeProfile(options({ profile, home, seedPluginRows: ['cppu-policy-search', 'cppu-data-query', 'cppu-default-calendar', 'cppu-desktop-pet'] }))
  const rows = JSON.parse(await readFile(join(profile, 'cordis.patch.yml'), 'utf8'))
  assert.deepEqual(rows, [
    { id: 'cppu-policy-search', disabled: false }, { id: 'cppu-data-query', disabled: false },
    { id: 'cppu-default-calendar', disabled: false }, { id: 'cppu-desktop-pet', disabled: false },
  ])
  assert.ok(!rows.some(row => row.id === 'enterprise-oidc'))
})

test('an existing profile gains only the missing rows and keeps the user state', async t => {
  const home = await mkdtemp(join(tmpdir(), 'eduwork-seed-merge-'))
  t.after(() => rm(home, { recursive: true, force: true }))
  const profile = join(home, 'profiles', 'desktop')
  await mkdir(profile, { recursive: true })
  await writeFile(join(profile, 'package.json'), JSON.stringify({ name: 'eduwork-desktop-profile', private: true, type: 'module', dsh: { profile: { bundles: [] } } }))
  await writeFile(join(profile, 'cordis.patch.yml'), JSON.stringify([{ id: 'cppu-policy-search', disabled: true }, { id: 'ui-cua', disabled: true }]))
  await writeNativeProfile(options({ profile, home, seedPluginRows: ['cppu-policy-search', 'cppu-desktop-pet'] }))
  const rows = JSON.parse(await readFile(join(profile, 'cordis.patch.yml'), 'utf8'))
  assert.deepEqual(rows.find(row => row.id === 'cppu-policy-search'), { id: 'cppu-policy-search', disabled: true })
  assert.deepEqual(rows.find(row => row.id === 'cppu-desktop-pet'), { id: 'cppu-desktop-pet', disabled: false })
  assert.equal(rows.filter(row => row.id === 'cppu-policy-search').length, 1)
  assert.equal(rows.filter(row => row.id === 'cppu-desktop-pet').length, 1)
})

test('seeding is idempotent and leaves a complete profile byte-identical', async t => {
  const home = await mkdtemp(join(tmpdir(), 'eduwork-seed-idem-'))
  t.after(() => rm(home, { recursive: true, force: true }))
  const profile = join(home, 'profiles', 'desktop')
  await mkdir(profile, { recursive: true })
  await writeFile(join(profile, 'package.json'), JSON.stringify({ name: 'eduwork-desktop-profile', private: true, type: 'module', dsh: { profile: { bundles: [] } } }))
  await writeFile(join(profile, 'cordis.patch.yml'), JSON.stringify([{ id: 'cppu-policy-search', disabled: false }]))
  await writeNativeProfile(options({ profile, home, seedPluginRows: ['cppu-policy-search'] }))
  const first = await readFile(join(profile, 'cordis.patch.yml'), 'utf8')
  await writeNativeProfile(options({ profile, home, seedPluginRows: ['cppu-policy-search'] }))
  assert.equal(await readFile(join(profile, 'cordis.patch.yml'), 'utf8'), first)
})

test('switchableEditionPluginIds picks edition-branded rows and always excludes OIDC', () => {
  const composition = [
    { insert: [
      { id: 'cppu-policy-search', name: '@cppu/dsh-tool-knowledge-search' },
      { id: 'cppu-data-query', name: '@cppu/dsh-tool-data-query' },
      { id: 'enterprise-oidc', name: '@eduwork/dsh-oidc' },
      { id: 'eduwork-browser', name: '@eduwork/dsh-browser-upstream' },
    ] },
  ]
  assert.deepEqual(switchableEditionPluginIds(composition), ['cppu-policy-search', 'cppu-data-query'])
  assert.ok(!switchableEditionPluginIds(composition).includes('enterprise-oidc'))
})
