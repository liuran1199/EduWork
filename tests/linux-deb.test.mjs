import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdir, mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { linuxArchitecture } from '../scripts/lib/linux-architecture.mjs'
import { LINUX_DEB_DEPENDS, linuxDebPackageName, linuxDebVersion, packageLinuxDeb } from '../scripts/package-linux-deb.mjs'

test('Debian version and package names stay valid and pre-releases sort before stable', () => {
  assert.equal(linuxDebVersion('0.1.0-dev.20261228.1'), '0.1.0~dev.20261228.1')
  assert.equal(linuxDebVersion('0.1.0'), '0.1.0')
  assert.throws(() => linuxDebVersion('v0.1.0'), /Invalid Linux package version/)
  assert.throws(() => linuxDebVersion('0.1.0-../bad'), /Invalid Linux package version/)
  assert.equal(linuxDebPackageName('jdwork'), 'jdwork')
  assert.equal(linuxDebPackageName('eduwork'), 'eduwork')
  assert.throws(() => linuxDebPackageName('JDwork'), /Invalid Debian package name/)
  assert.throws(() => linuxDebPackageName('jdwork;rm'), /Invalid Debian package name/)
  assert.match(LINUX_DEB_DEPENDS, /libsecret-1-0/)
  assert.match(LINUX_DEB_DEPENDS, /libgtk-3-0/)
})

test('Deb packaging installs below /opt and keeps user configuration outside the package', { skip: process.platform !== 'linux' }, async t => {
  const current = linuxArchitecture()
  const root = await mkdtemp(join(tmpdir(), 'eduwork-deb-test-'))
  t.after(() => rm(root, { recursive: true, force: true }))
  const candidate = join(root, 'candidate')
  await mkdir(join(candidate, 'resources/app'), { recursive: true })
  await mkdir(join(candidate, 'resources/brand'), { recursive: true })
  await writeFile(join(candidate, 'eduwork.bin'), 'synthetic binary')
  await writeFile(join(candidate, 'eduwork'), '#!/bin/sh\nexit 0\n')
  await writeFile(join(candidate, 'README.txt'), 'Synthetic candidate README\n')
  await writeFile(join(candidate, 'resources/app/eduwork.desktop.json'), '{}')
  await writeFile(join(candidate, 'resources/app/package.json'), JSON.stringify({ name: 'eduwork-desktop-electron', main: 'lib/main.js' }))
  await writeFile(join(candidate, 'resources/brand/icon-256.png'), 'synthetic icon')
  const version = '0.4.13-dev.20261228.1'
  await writeFile(join(candidate, 'release.json'), JSON.stringify({
    version, productName: 'EduWork Synthetic', distribution: 'eduwork', platform: current.target, arch: current.arch,
  }))
  const output = join(root, `EduWork-${version}-linux-${current.debArch}.deb`)
  const result = await packageLinuxDeb({ candidate, output, arch: current.arch, stagingRoot: join(root, 'deb-staging') })
  assert.equal(result.output, output)
  assert.equal(result.architecture, current.debArch)
  assert.equal(result.packageName, 'eduwork')
  assert.equal(result.version, '0.4.13~dev.20261228.1')
  assert.match(result.sha256, /^[a-f0-9]{64}$/)
  assert.equal(await readFile(`${output}.sha256`, 'utf8'), `${result.sha256}  ${output.split(/[\\/]/).at(-1)}\n`)
  assert.equal((await stat(output)).size, result.bytes)
  const field = name => execFileSync('dpkg-deb', ['--field', output, name], { encoding: 'utf8' }).trim()
  assert.equal(field('Package'), 'eduwork')
  assert.equal(field('Version'), '0.4.13~dev.20261228.1')
  assert.equal(field('Architecture'), current.debArch)
  assert.match(field('Description'), /EduWork Synthetic desktop workbench/)
  const contents = execFileSync('dpkg-deb', ['--contents', output], { encoding: 'utf8' })
  assert.match(contents, /\.\/opt\/eduwork\/eduwork\.bin/)
  assert.match(contents, /\.\/opt\/eduwork\/resources\/app\/eduwork\.desktop\.json/)
  assert.match(contents, /\.\/usr\/bin\/eduwork -> \/opt\/eduwork\/eduwork/)
  assert.match(contents, /\.\/usr\/share\/applications\/eduwork\.desktop/)
  assert.match(contents, /\.\/usr\/share\/icons\/hicolor\/256x256\/apps\/eduwork\.png/)
  assert.doesNotMatch(contents, /\.\/opt\/eduwork\/release\.json\.bak/)
  const controlDir = join(root, 'control')
  execFileSync('dpkg-deb', ['--extract', output, join(root, 'unpacked')])
  execFileSync('dpkg-deb', ['--control', output, controlDir])
  const md5sums = await readFile(join(controlDir, 'md5sums'), 'utf8')
  assert.match(md5sums, /  opt\/eduwork\/eduwork\.bin/)
  assert.match(md5sums, /  usr\/share\/applications\/eduwork\.desktop/)
  assert.ok((await stat(join(root, 'unpacked/opt/eduwork/eduwork.bin'))).isFile())
  assert.ok((await stat(join(root, 'unpacked/opt/eduwork/eduwork.bin'))).mode & 0o111)
  assert.match(await readFile(join(controlDir, 'control'), 'utf8'), /Version: 0\.4\.13~dev\.20261228\.1/)
  const desktop = await readFile(join(root, 'unpacked/usr/share/applications/eduwork.desktop'), 'utf8')
  assert.match(desktop, /StartupWMClass=eduwork-desktop-electron/)
  assert.match(desktop, /Exec=\/opt\/eduwork\/eduwork %U/)
  assert.match(desktop, /Name=EduWork Synthetic/)
})
