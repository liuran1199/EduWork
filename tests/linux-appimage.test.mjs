import test from 'node:test'
import assert from 'node:assert/strict'
import { chmod, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { desktopBuildTargets } from '../scripts/desktop-build-targets.mjs'
import { desktopPaths } from '../dsh-electron/src/desktop-paths.mjs'
import { linuxAppImageLock, packageLinuxAppImage } from '../scripts/package-linux-appimage.mjs'
import { linuxArchitecture } from '../scripts/lib/linux-architecture.mjs'

test('Linux is opt-in for the public matrix and remains available for isolated builds', () => {
  assert.deepEqual(desktopBuildTargets('with-linux').map(target => target.platform), ['windows','macos','macos-x64','linux'])
  assert.throws(() => desktopBuildTargets('with-linux','ps1'), /Node build recipe/)
  assert.deepEqual(desktopBuildTargets('linux'), [{ platform: 'linux', script: 'linux', runner: 'ubuntu-24.04' }])
  assert.throws(() => desktopBuildTargets('linux', 'ps1'), /Node build recipe/)
})

test('Linux desktop data is outside a read-only AppImage', () => {
  const paths = desktopPaths({ appRoot: '/opt/EduWork/usr/lib/eduwork/resources/app', appData: '/tmp/eduwork-user-config',
    settings: { distribution: 'eduwork', sourceAlpha: false, productVersion: '0.4.13', configurationOwnership: 'user', product: '../product', node: '../runtime/node' }, platform: 'linux' })
  assert.equal(paths.home, '/tmp/eduwork-user-config/eduwork-electron/dsh')
  assert.equal(paths.userData, '/tmp/eduwork-user-config/eduwork-electron/browser')
})

test('AppImage packaging invokes the pinned tool and writes a checksum', async t => {
  const current = linuxArchitecture()
  const root = await mkdtemp(join(tmpdir(), 'eduwork-appimage-test-')); t.after(() => rm(root, { recursive: true, force: true }))
  const candidate = join(root, 'candidate'); await mkdir(join(candidate, 'resources/app'), { recursive: true }); await mkdir(join(candidate, 'resources/brand'), { recursive: true })
  await writeFile(join(candidate, 'eduwork.bin'), 'binary'); await writeFile(join(candidate, 'eduwork'), '#!/bin/sh\n')
  await writeFile(join(candidate, 'resources/app/eduwork.desktop.json'), '{}'); await writeFile(join(candidate, 'resources/brand/icon-256.png'), 'png')
  await writeFile(join(candidate, 'release.json'), JSON.stringify({ version: '0.4.13-dev.20261117.1', productName: 'EduWork', distribution: 'eduwork', platform: current.target }))
  const tool = join(root, 'fake-appimagetool.mjs'), runtime = join(root, 'runtime-x86_64')
  await writeFile(tool, `#!/usr/bin/env node
import assert from 'node:assert/strict'
import { readFile, writeFile } from 'node:fs/promises'
const args = process.argv.slice(2)
assert.equal(args[0], '--appimage-extract-and-run')
assert.equal(args[1], '--runtime-file', 'Use appimagetool CLI to select the pinned runtime and prevent a network fallback')
assert.equal(await readFile(args[2], 'utf8'), 'runtime')
assert.equal(process.env.ARCH, process.arch === 'arm64' ? 'aarch64' : 'x86_64')
await writeFile(args.at(-1), 'appimage')
`); await chmod(tool, 0o755)
  await writeFile(runtime, 'runtime')
  const result = await packageLinuxAppImage({ candidate, output: join(root, 'EduWork.AppImage'), appimagetool: tool, appimageRuntime: runtime })
  assert.equal(result.bytes, 8)
  assert.equal(result.arch, current.arch)
})

test('Linux architecture names isolate AppImage tools and Node assets', async () => {
  const lock = JSON.parse(await readFile(new URL('../config/appimage.lock.json', import.meta.url), 'utf8'))
  assert.deepEqual(linuxArchitecture('x64'), { arch: 'x64', target: 'linux-x64', receiptPlatform: 'linux-x86_64', nodeAsset: 'linux-amd64', appImageArch: 'x86_64', artifactArch: 'x86_64', debArch: 'amd64' })
  assert.deepEqual(linuxArchitecture('arm64'), { arch: 'arm64', target: 'linux-arm64', receiptPlatform: 'linux-arm64', nodeAsset: 'linux-arm64', appImageArch: 'aarch64', artifactArch: 'arm64', debArch: 'arm64' })
  assert.equal(linuxAppImageLock(lock, 'x64').platform, 'linux-x86_64')
  assert.match(linuxAppImageLock(lock, 'x64').url, /appimagetool-x86_64\.AppImage$/)
  assert.equal(linuxAppImageLock(lock, 'arm64').platform, 'linux-aarch64')
  assert.match(linuxAppImageLock(lock, 'arm64').url, /appimagetool-aarch64\.AppImage$/)
  assert.match(linuxAppImageLock(lock, 'arm64').runtime.url, /runtime-aarch64$/)
  assert.throws(() => linuxArchitecture('ia32'), /Unsupported Linux architecture/)
})
