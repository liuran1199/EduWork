import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

// The desktop assembler consumes published npm plugins. @eduwork/dsh-oidc@0.3.6
// predates the CPPU account identity projection, so apply the reviewed compiled
// bytes after the npm copy (and after the image-budget patch) with exact hashes.
const assets = fileURLToPath(new URL('./oidc-edu-category-runtime/', import.meta.url))
const specs = [
  { file: 'lib/account-context.js', beforeSHA256: null, afterSHA256: 'd162a5bd3b8e216d2fcae174e0428fd208cdbf04a35c9b0fee59803fa36da680', asset: 'account-context.js' },
  { file: 'lib/client.js', beforeSHA256: '0d5919bda9bfedd4482c3698023b0e310aa6f679ab1187205f7bbf16c3fd0c65', afterSHA256: '3f1b9be42ce49d2393ce84541fa73ff293828e29e8e842cd5c61ef165bb3d002', asset: 'client.js' },
  { file: 'lib/index.js', beforeSHA256: 'c0ded85366a85513c6e028ada30883ecf807154f4f611a0091cd12c5e3209acf', afterSHA256: 'd6a688ffbd6d71d59d0e5e458d8681db7eaf77c64b67e996dbae519c97f06e10', asset: 'index.js' },
  { file: 'lib/oidc-llm-protocol.js', beforeSHA256: '24ebea5ea9a09d5388d7f96d1ea9e52dedafbfeaadbf75f8704a77adee7408bc', afterSHA256: '3e2b0b9e5a65e6c6c844e71ebdf5dcae698208a36527fc3ea551d918fbe2330a', asset: 'oidc-llm-protocol.js' },
  { file: 'lib/oidc.js', beforeSHA256: '81d393b102682dcde8831992b5e4c8bacc3be32e9f30a498ca0219655d2bcecb', afterSHA256: '6f3bca35a21212c37c72a7daf041336f983fe0389ec7405574e98448f3f7c534', asset: 'oidc.js' },
  { file: 'lib/typert-schemas.js', beforeSHA256: 'f458e5937bd6385c71c1116b65869b62bb6f0782528b66eb72f28fbdb7f0d57a', afterSHA256: 'd39292971f794ae89c188bf5f2b88ec3bde8344517f770f4027c8ea92d8103bd', asset: 'typert-schemas.js' },
]

const sha256 = bytes => createHash('sha256').update(bytes).digest('hex')
const packageName = '@eduwork/dsh-oidc'
const packageVersion = '0.3.6'
export const oidcEduCategoryPatchReceipts = Object.freeze(specs.map(({ file, beforeSHA256, afterSHA256 }) => ({
  id: 'cppu-oidc-edu-category-v1', package: packageName, version: packageVersion, file, beforeSHA256, afterSHA256,
})))

export async function patchOidcEduCategoryRuntime(modules) {
  for (const spec of specs) {
    const path = join(modules, packageName, spec.file)
    let input = null
    try { input = await readFile(path) } catch (error) { if (error.code !== 'ENOENT') throw error }
    if (input === null ? spec.beforeSHA256 !== null : sha256(input) !== spec.beforeSHA256) {
      throw new Error(`OIDC eduCategory input changed: ${spec.file}; review or retire the patch`)
    }
    const output = await readFile(join(assets, spec.asset))
    if (sha256(output) !== spec.afterSHA256) throw new Error(`OIDC eduCategory asset differs: ${spec.file}`)
    await writeFile(path, output, { mode: 0o644 })
    if (sha256(await readFile(path)) !== spec.afterSHA256) throw new Error(`OIDC eduCategory output differs: ${spec.file}`)
  }
  return oidcEduCategoryPatchReceipts
}
