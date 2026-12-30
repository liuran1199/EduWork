// Turn an assembled Linux candidate into a self-contained native AppImage.
// appimagetool is pinned in config/appimage.lock.json and can be supplied by
// the caller to keep CI and local builds on the same verified binary.
import { chmod, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { createReadStream } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { parseArgs } from 'node:util'
import { fileURLToPath } from 'node:url'
import {
  cacheDirectory, copyFileTo, copyTree, download, ensureDir, fullPath, isFile, isMainModule,
  pathExists, readJSON, run, sha256File, statEntry, writeText,
} from './lib/build-util.mjs'
import { assertNativeLinuxArchitecture, linuxArchitecture } from './lib/linux-architecture.mjs'

const scriptRoot = dirname(fileURLToPath(import.meta.url))

export function linuxAppImageLock(lock, arch = process.arch) {
  const target = linuxArchitecture(arch)
  if (lock.schemaVersion !== 2 || lock.tool !== 'appimagetool') throw new Error('Unsupported AppImage tool lock')
  const item = lock.architectures?.[arch]
  if (!item?.url || !item.sha256 || !item.runtime?.url || !item.runtime?.sha256) throw new Error(`AppImage lock has no ${arch} tool/runtime`)
  if (item.platform !== `linux-${target.appImageArch}`) throw new Error(`AppImage lock architecture mismatch for ${arch}`)
  return item
}

// Stage metadata beside the immutable asset. Publication is a separate operation.
export async function stageAppImageFeed(output, version, size, arch = process.arch) {
  const target = linuxArchitecture(arch)
  const channel = /^\d+\.\d+\.\d+$/.test(version) ? 'stable'
    : /^\d+\.\d+\.\d+-dev\.\d{8}\.[1-9]\d*$/.test(version) ? 'develop' : null
  const path = basename(output)
  if (!channel || !/^[a-zA-Z0-9_.-]+\.AppImage$/.test(path) || !path.endsWith('-' + version + '-linux-' + target.artifactArch + '.AppImage'))
    throw Error('Invalid AppImage filename or channel')
  const hash = createHash('sha512')
  for await (const chunk of createReadStream(output)) hash.update(chunk)
  const sha512 = hash.digest('base64')
  const manifest = join(dirname(output), channel + '-linux.yml')
  const info = { version, files: [{ url: path, sha512, size }], path, sha512, releaseDate: new Date().toISOString() }
  await writeFile(manifest, JSON.stringify(info, null, 2) + '\n', { flag: 'wx' })
  return manifest
}

async function resolveTools(toolPath, cacheRoot, runtimePath = '', arch = process.arch) {
  const lock = await readJSON(join(scriptRoot, '../config/appimage.lock.json'))
  const item = linuxAppImageLock(lock, arch)
  if (toolPath) {
    toolPath = fullPath(toolPath)
    if (!await isFile(toolPath)) throw new Error(`AppImage tool is missing: ${toolPath}`)
  } else {
    const target = join(cacheRoot || cacheDirectory(), 'tools', basename(item.url))
    if (!await isFile(target) || await sha256File(target) !== item.sha256) await download(item.url, target, { sha256: item.sha256 })
    await chmod(target, 0o755)
    toolPath = target
  }
  if (runtimePath) {
    runtimePath = fullPath(runtimePath)
    if (!await isFile(runtimePath)) throw new Error(`AppImage runtime is missing: ${runtimePath}`)
    return { tool: toolPath, runtime: runtimePath }
  }
  const runtimeTarget = join(cacheRoot || cacheDirectory(), 'tools', basename(item.runtime.url))
  if (!await isFile(runtimeTarget) || await sha256File(runtimeTarget) !== item.runtime.sha256) {
    await download(item.runtime.url, runtimeTarget, { sha256: item.runtime.sha256 })
  }
  await chmod(runtimeTarget, 0o755)
  return { tool: toolPath, runtime: runtimeTarget }
}

export async function packageLinuxAppImage({ candidate, output, appimagetool = '', appimageRuntime = '', cacheRoot = '', stagingRoot = '', arch = process.arch } = {}) {
  const target = assertNativeLinuxArchitecture(arch)
  candidate = fullPath(candidate)
  if (!await isFile(join(candidate, 'eduwork.bin')) || !await isFile(join(candidate, 'resources/app/eduwork.desktop.json'))) {
    throw new Error('Candidate is not an assembled Linux Electron directory')
  }
  const release = await readJSON(join(candidate, 'release.json'))
  if (release.platform !== target.target) throw new Error(`Candidate ${release.platform} cannot be packaged as ${target.target}`)
  // Keep the staging tree beside the candidate so local builds do not fill a
  // small system temporary filesystem. AppImage tooling receives the same
  // directory through TMPDIR for any internal scratch files.
  const staging = fullPath(stagingRoot || join(dirname(candidate), '.appimage-staging'))
  await ensureDir(staging)
  const appDir = await mkdtemp(join(staging, 'eduwork-appdir-'))
  try {
    const product = release.distribution === 'jdwork' ? 'JDwork' : release.productName === 'EduWork-ECNU' ? 'EduWork-ECNU' : 'EduWork'
    const desktopFile = `${product}.desktop`
    await copyTree(candidate, join(appDir, 'usr/lib/eduwork'), { skipLinks: true })
    const payload = join(appDir, 'usr/lib/eduwork')
    await copyFileTo(join(payload, 'resources/brand/icon-256.png'), join(appDir, 'eduwork.png'))
    await writeText(join(appDir, desktopFile), [
      '[Desktop Entry]', 'Type=Application', `Name=${release.productName}`,
      `Comment=${release.productName} desktop workspace`, 'Exec=eduwork', 'Icon=eduwork',
      'Terminal=false', 'Categories=Office;Education;', `StartupWMClass=${product}`, '',
    ].join('\n'))
    await writeText(join(appDir, 'AppRun'), '#!/bin/sh\nhere=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)\nexec "$here/usr/lib/eduwork/eduwork" "$@"\n')
    await chmod(join(appDir, 'AppRun'), 0o755)
    const version = release.version
    output = fullPath(output || join(dirname(candidate), `${product}-${version}-linux-${target.artifactArch}.AppImage`))
    if (await pathExists(output)) throw new Error(`AppImage output already exists: ${output}`)
    const tools = await resolveTools(appimagetool, cacheRoot, appimageRuntime, arch)
    await run(tools.tool, ['--appimage-extract-and-run', '--runtime-file', tools.runtime, appDir, output], { env: { ARCH: target.appImageArch, TMPDIR: staging } })
    const info = await statEntry(output)
    if (!info?.isFile() || info.size < 1) throw new Error('appimagetool did not produce an AppImage')
    await chmod(output, 0o755)
    const sha256 = await sha256File(output)
    await writeText(`${output}.sha256`, `${sha256}  ${basename(output)}`)
    const manifest = release.appImageProvider === 'generic' ? await stageAppImageFeed(output, version, info.size, arch) : undefined
    return { output, sha256, bytes: info.size, tool: tools.tool, runtime: tools.runtime, arch: target.arch, platform: target.target, ...(manifest && { manifest }) }
  } finally {
    await rm(appDir, { recursive: true, force: true })
  }
}

if (isMainModule(import.meta.url)) {
  const { values } = parseArgs({ options: {
    candidate: { type: 'string' }, output: { type: 'string' }, appimagetool: { type: 'string' }, 'cache-root': { type: 'string' }, 'staging-root': { type: 'string' }, arch: { type: 'string' },
  } })
  if (!values.candidate) throw new Error('Use --candidate <assembled Linux directory> [--output <AppImage>] [--appimagetool <path>]')
  const result = await packageLinuxAppImage({ candidate: values.candidate, output: values.output, appimagetool: values.appimagetool, cacheRoot: values['cache-root'], stagingRoot: values['staging-root'], ...(values.arch ? { arch: values.arch } : {}) })
  console.log(JSON.stringify(result, null, 2))
}
