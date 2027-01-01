import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { writeNativeProfile } from '../native-profile.mjs'

const SCHOOL = 'https://jdwork.cppu.edu.cn/plugins/index.json'
const setup = async t => {
  const home = await mkdtemp(join(tmpdir(), 'eduwork-index-restore-'))
  t.after(() => rm(home, { recursive: true, force: true }))
  const profile = join(home, 'profiles', 'desktop')
  await mkdir(profile, { recursive: true })
  await writeFile(join(profile, 'package.json'), JSON.stringify({ name: 'eduwork-desktop-profile', private: true, type: 'module', dsh: { profile: { bundles: [] } } }))
  return { profile, home }
}
const options = ({ profile, home, restoreIndexSources }) => ({
  profile, home, installation: profile, bundles: ['@deepseek-ai/dsh-base'], optionalBundles: [], disabledByDefaultBundles: [], patches: [],
  restoreIndexSources,
})

test('a removed school plugin-market index source is restored on the next profile write', async t => {
  const { profile, home } = await setup(t)
  await writeFile(join(profile, 'cordis.patch.yml'), JSON.stringify([
    { id: 'plugin-market', name: '@deepseek-ai/dsh-plugin-market', config: { indexes: [] } },
  ]))
  await writeNativeProfile(options({ profile, home, restoreIndexSources: [SCHOOL] }))
  const rows = JSON.parse(await readFile(join(profile, 'cordis.patch.yml'), 'utf8'))
  assert.deepEqual(rows.find(row => row.id === 'plugin-market').config.indexes, [SCHOOL])
})

test('restoring keeps the user sources and stays idempotent', async t => {
  const { profile, home } = await setup(t)
  await writeFile(join(profile, 'cordis.patch.yml'), JSON.stringify([
    { id: 'plugin-market', name: '@deepseek-ai/dsh-plugin-market', config: { indexes: ['https://example.test/index.json'] } },
  ]))
  await writeNativeProfile(options({ profile, home, restoreIndexSources: [SCHOOL] }))
  const rows = JSON.parse(await readFile(join(profile, 'cordis.patch.yml'), 'utf8'))
  assert.deepEqual(rows.find(row => row.id === 'plugin-market').config.indexes, [SCHOOL, 'https://example.test/index.json'])
  const first = await readFile(join(profile, 'cordis.patch.yml'), 'utf8')
  await writeNativeProfile(options({ profile, home, restoreIndexSources: [SCHOOL] }))
  assert.equal(await readFile(join(profile, 'cordis.patch.yml'), 'utf8'), first)
})

test('a profile without a plugin-market override keeps the distribution default', async t => {
  const { profile, home } = await setup(t)
  await writeFile(join(profile, 'cordis.patch.yml'), JSON.stringify([{ id: 'other', disabled: true }]))
  await writeNativeProfile(options({ profile, home, restoreIndexSources: [SCHOOL] }))
  const rows = JSON.parse(await readFile(join(profile, 'cordis.patch.yml'), 'utf8'))
  assert.equal(rows.some(row => row.id === 'plugin-market'), false)
})
