// Turn an assembled Linux candidate into an installable Debian package.
// The installed tree keeps the candidate's layout so the desktop paths remain
// under the invoking user's XDG configuration directory, not in /opt.
import { createHash } from 'node:crypto'
import { chmod, mkdir, mkdtemp, readFile, readdir, rm } from 'node:fs/promises'
import { basename, dirname, join } from 'node:path'
import { parseArgs } from 'node:util'
import {
  copyFileTo, copyTree, ensureDir, fullPath, isFile, isMainModule, pathExists, readJSON, run,
  sha256File, statEntry, writeText, capture,
} from './lib/build-util.mjs'
import { assertNativeLinuxArchitecture } from './lib/linux-architecture.mjs'

export const LINUX_DEB_DEPENDS = [
  'libasound2', 'libatspi2.0-0', 'libc6', 'libcups2', 'libdrm2', 'libgbm1', 'libgtk-3-0',
  'libnotify4', 'libnss3', 'libsecret-1-0', 'libx11-6', 'libxcomposite1', 'libxdamage1',
  'libxext6', 'libxfixes3', 'libxkbcommon0', 'libxrandr2', 'libxss1', 'libxtst6',
].join(', ')

export function linuxDebVersion(version) {
  if (!/^[0-9]+\.[0-9]+\.[0-9]+(?:-[0-9A-Za-z.]+)?$/.test(version)) throw new Error(`Invalid Linux package version: ${version}`)
  return version.replace('-', '~')
}

export function linuxDebPackageName(distribution) {
  if (!/^[a-z0-9][a-z0-9+.-]+$/.test(distribution)) throw new Error(`Invalid Debian package name: ${distribution}`)
  return distribution
}

function desktopText(value, field) {
  return String(value).replace(/[\r\n\u0000]/g, ' ').trim() || field
}

async function walkRegularFiles(root, rel = '', rows = []) {
  const entries = await readdir(join(root, rel), { withFileTypes: true })
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    const child = join(rel, entry.name)
    if (entry.isDirectory()) await walkRegularFiles(root, child, rows)
    else if (entry.isFile()) rows.push(child)
  }
  return rows
}

async function writeMd5sums(staging) {
  const rows = []
  for (const rel of await walkRegularFiles(staging)) {
    if (rel.startsWith('DEBIAN/')) continue
    const md5 = createHash('md5').update(await readFile(join(staging, rel))).digest('hex')
    rows.push(`${md5}  ${rel}`)
  }
  await writeText(join(staging, 'DEBIAN/md5sums'), rows.join('\n'))
}

export async function packageLinuxDeb({
  candidate, output, arch = process.arch, stagingRoot = '',
  maintainer = 'JDwork package maintainers <jdwork@localhost>',
} = {}) {
  const target = assertNativeLinuxArchitecture(arch)
  candidate = fullPath(candidate)
  if (!await isFile(join(candidate, 'eduwork.bin')) || !await isFile(join(candidate, 'eduwork')) ||
      !await isFile(join(candidate, 'resources/app/eduwork.desktop.json'))) {
    throw new Error('Candidate is not an assembled Linux Electron directory')
  }
  const release = await readJSON(join(candidate, 'release.json'))
  if (release.platform !== target.target) throw new Error(`Candidate ${release.platform} cannot be packaged as ${target.target}`)
  if (!await isFile(`${candidate}/resources/brand/icon-256.png`)) throw new Error('Linux candidate has no desktop icon')
  const packageName = linuxDebPackageName(release.distribution)
  const version = linuxDebVersion(release.version)
  const installRoot = `/opt/${packageName}`
  const iconName = packageName
  const appPackage = await readJSON(join(candidate, 'resources/app/package.json'))
  const wmClass = desktopText(appPackage.name, 'eduwork-desktop-electron')
  output = fullPath(output || join(dirname(candidate), `${release.distribution}-${release.version}-linux-${target.debArch}.deb`))
  if (await pathExists(output)) throw new Error(`Deb output already exists: ${output}`)
  const stagingParent = fullPath(stagingRoot || join(dirname(candidate), '.deb-staging'))
  await ensureDir(stagingParent)
  const staging = await mkdtemp(join(stagingParent, 'deb-'))
  try {
    await mkdir(join(staging, 'DEBIAN'))
    await copyTree(candidate, join(staging, installRoot.slice(1)), { skipLinks: true })
    await chmod(join(staging, installRoot.slice(1), 'eduwork'), 0o755)
    await chmod(join(staging, installRoot.slice(1), 'eduwork.bin'), 0o755)
    const binDir = join(staging, 'usr/bin')
    const desktopDir = join(staging, 'usr/share/applications')
    const iconDir = join(staging, `usr/share/icons/hicolor/256x256/apps`)
    const docDir = join(staging, 'usr/share/doc', packageName)
    await ensureDir(binDir)
    await ensureDir(desktopDir)
    await ensureDir(iconDir)
    await ensureDir(docDir)
    // The launcher finds its sibling eduwork.bin via $0. A /usr/bin symlink
    // would make $0 /usr/bin/<name> and look for a nonexistent binary there,
    // so use a tiny wrapper that execs the launcher by its installed path.
    const cli = join(binDir, packageName)
    await writeText(cli, `#!/bin/sh\nexec ${installRoot}/eduwork "$@"\n`)
    await chmod(cli, 0o755)
    await copyFileTo(join(candidate, 'resources/brand/icon-256.png'), join(iconDir, `${iconName}.png`))
    await copyFileTo(join(candidate, 'README.txt'), join(docDir, 'README.txt'))
    const productName = desktopText(release.productName, release.distribution)
    await writeText(join(desktopDir, `${packageName}.desktop`), [
      '[Desktop Entry]', 'Type=Application', `Name=${productName}`,
      `Comment=${productName} desktop workbench`, `Exec=${installRoot}/eduwork %U`, `Icon=${iconName}`,
      'Terminal=false', 'Categories=Office;', 'StartupNotify=true',
      `StartupWMClass=${wmClass}`, 'TryExec=' + `${installRoot}/eduwork`, '',
    ].join('\n'))
    const installedSize = Number.parseInt((await capture('du', ['-sk', staging])).split(/\s+/)[0], 10)
    if (!Number.isFinite(installedSize) || installedSize <= 0) throw new Error('Could not compute Installed-Size')
    await writeText(join(staging, 'DEBIAN/control'), [
      `Package: ${packageName}`, `Version: ${version}`, `Architecture: ${target.debArch}`,
      `Maintainer: ${maintainer}`, `Installed-Size: ${installedSize}`, `Depends: ${LINUX_DEB_DEPENDS}`,
      'Section: education', 'Priority: optional',
      `Description: ${productName} desktop workbench`,
      ` Native Electron desktop package built for ${target.debArch} (${target.target}).`,
      ' This is an internal candidate; automatic updates are disabled.',
      ' User data lives under the invoking user\'s XDG configuration directory.',
      '',
    ].join('\n'))
    const refreshCaches = [
      'if command -v update-desktop-database >/dev/null 2>&1; then update-desktop-database -q /usr/share/applications || true; fi',
      'if command -v gtk-update-icon-cache >/dev/null 2>&1; then gtk-update-icon-cache -q -t /usr/share/icons/hicolor || true; fi',
    ].join('\n')
    await writeText(join(staging, 'DEBIAN/postinst'), `#!/bin/sh\nset -e\n${refreshCaches}\nexit 0\n`)
    await chmod(join(staging, 'DEBIAN/postinst'), 0o755)
    await writeText(join(staging, 'DEBIAN/postrm'), `#!/bin/sh\nset -e\nif [ "$1" = remove ] || [ "$1" = purge ]; then\n${refreshCaches}\nfi\nexit 0\n`)
    await chmod(join(staging, 'DEBIAN/postrm'), 0o755)
    await writeMd5sums(staging)
    await run('chmod', ['-R', 'u=rwX,go=rX', staging])
    await ensureDir(dirname(output))
    // UOS 20 ships dpkg 1.19, which cannot read deb members compressed with
    // zstd (the default on newer Ubuntu build hosts). Keep the archive on xz.
    await run('dpkg-deb', ['-Zxz', '--root-owner-group', '--build', staging, output])
    const [actualPackage, actualVersion, actualArchitecture] = await Promise.all(
      ['Package', 'Version', 'Architecture'].map(name => capture('dpkg-deb', ['--field', output, name])))
    if (actualPackage !== packageName || actualVersion !== version || actualArchitecture !== target.debArch) {
      throw new Error(`Unexpected DEBIAN/control fields: ${actualPackage} ${actualVersion} ${actualArchitecture}`)
    }
    const info = await statEntry(output)
    if (!info?.isFile() || info.size < 1) throw new Error('dpkg-deb did not produce a package')
    const sha256 = await sha256File(output)
    await writeText(`${output}.sha256`, `${sha256}  ${basename(output)}`)
    return {
      output, sha256, bytes: info.size, arch: target.arch, architecture: target.debArch,
      version, packageName, installRoot, installedSizeKiB: installedSize,
    }
  } finally {
    await rm(staging, { recursive: true, force: true })
  }
}

if (isMainModule(import.meta.url)) {
  const { values } = parseArgs({ options: {
    candidate: { type: 'string' }, output: { type: 'string' }, arch: { type: 'string' },
    'staging-root': { type: 'string' }, maintainer: { type: 'string' },
  } })
  if (!values.candidate) throw new Error('Use --candidate <assembled Linux directory> [--output file.deb] [--arch x64|arm64]')
  const result = await packageLinuxDeb({
    candidate: values.candidate, output: values.output, arch: values.arch ?? process.arch,
    stagingRoot: values['staging-root'], ...(values.maintainer ? { maintainer: values.maintainer } : {}),
  })
  process.stdout.write(JSON.stringify(result, null, 2) + '\n')
}
