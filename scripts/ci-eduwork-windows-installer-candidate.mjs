// Build a Windows installer (NSIS per-user) candidate for an institution
// edition from an already-accepted development workspace.
//
// Upstream's windows-stages installer stage is public-only (edition ===
// 'EduWork' and non-development). This institution counterpart reuses the
// same assembled installed layout (ASAR via #603), the same installed
// candidate receipt and the same packWindowsInstaller NSIS wrapper.
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { assembleWindows } from '../dsh-electron/scripts/assemble-windows.mjs'
import { installedCandidateReceipt } from './assemble-windows-installed-candidate.mjs'
import { packWindowsInstaller } from './pack-windows-installer.mjs'
import { ensureDir, fullPath, isMainModule, pathExists, readJSON, writeJSON } from './lib/build-util.mjs'

const coreRoot = fileURLToPath(new URL('../', import.meta.url))

export async function buildInstitutionInstallerCandidate({ workspace, output, electronBuilderCli, icon, upstream,
  installedUpdateURL = '', unsignedUpdates = false }) {
  const source = await readJSON(join(workspace, 'publish/release-receipt.json'))
  const inputs = await readJSON(join(workspace, 'inputs/inputs.json'))
  if (await pathExists(output)) throw new Error('Installer candidate output must be a new directory')
  await ensureDir(output)
  const candidate = join(output, 'electron-candidate')
  await assembleWindows({
    upstream,
    product: join(workspace, 'product'),
    shellBuild: join(workspace, 'shell'),
    electronRuntime: join(workspace, 'electron/runtime'),
    node: inputs.node,
    output: candidate,
    version: source.version,
    dataLayout: 'installed',
    // An HTTPS generic feed makes the installer write resources/app-update.yml
    // so electron-updater can update the installed copy. Empty = disabled.
    installedUpdateURL,
  })
  const installedReceipt = await installedCandidateReceipt(candidate, source)
  const installedReceiptPath = join(output, 'installed-candidate-receipt.json')
  await writeJSON(installedReceiptPath, installedReceipt)
  const result = await packWindowsInstaller({
    candidate,
    output: join(output, 'package'),
    installedReceipt: installedReceiptPath,
    electronBuilderCli,
    icon,
    upstream,
    unsignedUpdates,
  })
  console.log(`Institution Windows installer candidate built: ${output}`)
  return result
}

if (isMainModule(import.meta.url)) {
  const { values } = parseArgs({ options: {
    workspace: { type: 'string' }, output: { type: 'string' },
    'installed-update-url': { type: 'string' }, 'unsigned-updates': { type: 'boolean', default: false },
  } })
  if (!values.workspace || !values.output) throw new Error('Use --workspace <qualified-development-build> --output <new-directory> [--installed-update-url <https generic feed> --unsigned-updates]')
  if (values['unsigned-updates'] && !values['installed-update-url']) throw new Error('--unsigned-updates requires --installed-update-url')
  const builderRoot = join(coreRoot, 'scripts/electron-builder')
  const electronBuilderCli = join(builderRoot, 'node_modules/electron-builder/cli.js')
  if (!await pathExists(electronBuilderCli)) {
    throw new Error('electron-builder is not installed in core/scripts/electron-builder (run npm ci there first)')
  }
  const workspace = fullPath(values.workspace)
  const result = await buildInstitutionInstallerCandidate({
    workspace,
    output: fullPath(values.output),
    electronBuilderCli,
    icon: join(coreRoot, 'assets/eduwork/icon.ico'),
    upstream: join(workspace, 'upstream'),
    installedUpdateURL: values['installed-update-url'] ?? '',
    unsignedUpdates: Boolean(values['unsigned-updates']),
  })
  console.log(JSON.stringify({ kind: result.kind, version: result.version, distribution: result.distribution,
    artifact: result.artifact, updateArtifacts: result.updateArtifacts, installDir: result.installDir, dataDir: result.dataDir }))
}
