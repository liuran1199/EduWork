import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { writeNativeProfile, switchableEditionPluginIds } from '../native-profile.mjs'

const seeds = [
  { id: 'cppu-policy-search', name: '@cppu/dsh-tool-knowledge-search' },
  { id: 'cppu-data-query', name: '@cppu/dsh-tool-data-query' },
  { id: 'cppu-default-calendar', name: '@cppu/dsh-plugin-default-calendar' },
  { id: 'cppu-desktop-pet', name: '@cppu/dsh-desktop-pet' },
]
const options = ({ profile, home, seedPluginRows = [] }) => ({
  profile, home, installation: profile, bundles: ['@deepseek-ai/dsh-base', '@deepseek-ai/dsh-web-app'],
  optionalBundles: [], disabledByDefaultBundles: [], patches: [], seedPluginRows,
})

test('a fresh native profile seeds name-qualified switchable rows, never OIDC', async t => {
  const home = await mkdtemp(join(tmpdir(), 'eduwork-seed-fresh-'))
  t.after(() => rm(home, { recursive: true, force: true }))
  const profile = join(home, 'profiles', 'desktop')
  await mkdir(profile, { recursive: true })
  await writeNativeProfile(options({ profile, home, seedPluginRows: seeds }))
  const rows = JSON.parse(await readFile(join(profile, 'cordis.patch.yml'), 'utf8'))
  assert.deepEqual(rows, seeds.map(({ id, name }) => ({ id, name, disabled: false })))
  assert.ok(!rows.some(row => row.id === 'enterprise-oidc'))
})

test('an existing profile keeps the user state and name-qualifies seed rows', async t => {
  const home = await mkdtemp(join(tmpdir(), 'eduwork-seed-merge-'))
  t.after(() => rm(home, { recursive: true, force: true }))
  const profile = join(home, 'profiles', 'desktop')
  await mkdir(profile, { recursive: true })
  await writeFile(join(profile, 'package.json'), JSON.stringify({ name: 'eduwork-desktop-profile', private: true, type: 'module', dsh: { profile: { bundles: [] } } }))
  await writeFile(join(profile, 'cordis.patch.yml'), JSON.stringify([
    { id: 'cppu-policy-search', disabled: true },           // nameless seed from an earlier release
    { id: 'cppu-data-query', name: '@cppu/dsh-tool-data-query', config: { gatewayUrl: 'https://example' } },
    { id: 'ui-cua', disabled: true },
  ]))
  await writeNativeProfile(options({ profile, home, seedPluginRows: seeds }))
  const rows = JSON.parse(await readFile(join(profile, 'cordis.patch.yml'), 'utf8'))
  assert.deepEqual(rows.find(row => row.id === 'cppu-policy-search'), { id: 'cppu-policy-search', name: '@cppu/dsh-tool-knowledge-search', disabled: true })
  const query = rows.find(row => row.id === 'cppu-data-query')
  assert.equal(query.name, '@cppu/dsh-tool-data-query')
  assert.equal(query.config.gatewayUrl, 'https://example', 'user config rows are never rewritten')
  assert.deepEqual(rows.find(row => row.id === 'cppu-desktop-pet'), { id: 'cppu-desktop-pet', name: '@cppu/dsh-desktop-pet', disabled: false })
  assert.equal(rows.filter(row => row.id === 'cppu-policy-search').length, 1)
})

test('seeding is idempotent and leaves a complete profile byte-identical', async t => {
  const home = await mkdtemp(join(tmpdir(), 'eduwork-seed-idem-'))
  t.after(() => rm(home, { recursive: true, force: true }))
  const profile = join(home, 'profiles', 'desktop')
  await mkdir(profile, { recursive: true })
  await writeFile(join(profile, 'package.json'), JSON.stringify({ name: 'eduwork-desktop-profile', private: true, type: 'module', dsh: { profile: { bundles: [] } } }))
  await writeFile(join(profile, 'cordis.patch.yml'), JSON.stringify([{ id: 'cppu-policy-search', name: '@cppu/dsh-tool-knowledge-search', disabled: false }]))
  await writeNativeProfile(options({ profile, home, seedPluginRows: seeds }))
  const first = await readFile(join(profile, 'cordis.patch.yml'), 'utf8')
  await writeNativeProfile(options({ profile, home, seedPluginRows: seeds }))
  assert.equal(await readFile(join(profile, 'cordis.patch.yml'), 'utf8'), first)
})

test('switchableEditionPluginIds returns name-qualified pairs and always excludes OIDC', () => {
  const composition = [
    { insert: [
      { id: 'cppu-policy-search', name: '@cppu/dsh-tool-knowledge-search' },
      { id: 'cppu-data-query', name: '@cppu/dsh-tool-data-query' },
      { id: 'enterprise-oidc', name: '@eduwork/dsh-oidc' },
      { id: 'eduwork-browser', name: '@eduwork/dsh-browser-upstream' },
    ] },
  ]
  assert.deepEqual(switchableEditionPluginIds(composition), [
    { id: 'cppu-policy-search', name: '@cppu/dsh-tool-knowledge-search' },
    { id: 'cppu-data-query', name: '@cppu/dsh-tool-data-query' },
  ])
  assert.ok(!switchableEditionPluginIds(composition).some(row => row.id === 'enterprise-oidc'))
})
