import assert from 'node:assert/strict'

const architectures = new Set(['x64', 'arm64'])

// Keep the external conventions explicit: AppImage and Debian use different
// spellings for the same architecture, and node-pty/LibreOffice package names
// do not share a target suffix on Linux.
export function linuxArchitecture(arch = process.arch) {
  assert.ok(architectures.has(arch), `Unsupported Linux architecture: ${arch}`)
  const arm64 = arch === 'arm64'
  return Object.freeze({
    arch,
    target: arm64 ? 'linux-arm64' : 'linux-x64',
    receiptPlatform: arm64 ? 'linux-arm64' : 'linux-x86_64',
    nodeAsset: arm64 ? 'linux-arm64' : 'linux-amd64',
    appImageArch: arm64 ? 'aarch64' : 'x86_64',
    artifactArch: arm64 ? 'arm64' : 'x86_64',
    debArch: arm64 ? 'arm64' : 'amd64',
  })
}

export function assertNativeLinuxArchitecture(arch, platform = process.platform, native = process.arch) {
  assert.equal(platform, 'linux', `Linux build requires a Linux host, got ${platform}`)
  assert.equal(native, arch, `Linux ${arch} build requires a native ${arch} host, got ${native}`)
  return linuxArchitecture(arch)
}
