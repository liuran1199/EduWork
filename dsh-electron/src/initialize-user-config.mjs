import { constants } from 'node:fs'
import { copyFile, cp, mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'

// The app bundle is a read-only template. Never replace a user's active config
// or example files when the application is upgraded.
export function needsUserConfigInitialization({ platform = process.platform, configurationOwnership, dataLayout } = {}) {
  // Linux uses a per-user configuration even for publisher-owned editions
  // (their Windows portable layout is already seeded in the program directory).
  if (platform === 'linux') return true
  // The installed layout always resolves the configuration inside the user
  // profile, so the bundled examples (e.g. product.logoFile = examples/logo.png)
  // must be seeded next to it even when the publisher owns the configuration.
  if (dataLayout === 'installed') return true
  return configurationOwnership === 'user' && platform === 'darwin'
}

export async function initializeUserConfig({ product, config }) {
  const source = join(product, 'resources/desktop')
  await mkdir(dirname(config), { recursive: true })
  try {
    await copyFile(join(source, 'eduwork.jsonc'), config, constants.COPYFILE_EXCL)
  } catch (error) {
    if (error.code !== 'EEXIST') throw error
  }
  await cp(join(source, 'examples'), join(dirname(config), 'examples'), {
    recursive: true, force: false, errorOnExist: false,
  })
}
