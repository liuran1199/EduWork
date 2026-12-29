import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

// The desktop assembler consumes published npm plugins. @eduwork/dsh-oidc@0.3.6
// predates the CPPU account identity projection, model capability metadata and
// reviewed boundary issue, so apply reviewed compiled bytes after the npm copy
// (and after the image-budget patch) with exact hashes.
const assets = fileURLToPath(new URL('./oidc-edu-category-runtime/', import.meta.url))
const specs = [
  { file: 'lib/account-context.js', beforeSHA256: null, afterSHA256: 'd162a5bd3b8e216d2fcae174e0428fd208cdbf04a35c9b0fee59803fa36da680', asset: 'account-context.js' },
  { file: 'lib/client.js', beforeSHA256: '0d5919bda9bfedd4482c3698023b0e310aa6f679ab1187205f7bbf16c3fd0c65', afterSHA256: 'f2f9f40bf93a70616d75b95c168bef98fef55a30bc493219dbdd1b636523b1e8', asset: 'client.js' },
  { file: 'lib/gateway-backend.js', beforeSHA256: 'e4ecf78cf47dedd725cc38f56a2bd69ef1eed227481ee3018121bbf193dafaf6', afterSHA256: '95f1b5460c1bdd5a56246045df1ea7c98cd10e57c222b659b5b83dff6e70fc19', asset: 'gateway-backend.js' },
  { file: 'lib/index.js', beforeSHA256: 'c0ded85366a85513c6e028ada30883ecf807154f4f611a0091cd12c5e3209acf', afterSHA256: 'd6a688ffbd6d71d59d0e5e458d8681db7eaf77c64b67e996dbae519c97f06e10', asset: 'index.js' },
  { file: 'lib/oidc-llm-protocol.js', beforeSHA256: '24ebea5ea9a09d5388d7f96d1ea9e52dedafbfeaadbf75f8704a77adee7408bc', afterSHA256: '3e2b0b9e5a65e6c6c844e71ebdf5dcae698208a36527fc3ea551d918fbe2330a', asset: 'oidc-llm-protocol.js' },
  { file: 'lib/oidc.js', beforeSHA256: '81d393b102682dcde8831992b5e4c8bacc3be32e9f30a498ca0219655d2bcecb', afterSHA256: '6f3bca35a21212c37c72a7daf041336f983fe0389ec7405574e98448f3f7c534', asset: 'oidc.js' },
  { file: 'lib/resources.js', beforeSHA256: '11f3db21ef801ef8a933274daf86d87ada13d04e920ec34cc58abeb3863e6a9b', afterSHA256: 'dad7a6100897e6144fd266ae2a196c6f2f7502ceeadced0bfbfa94c7e286d0f4', asset: 'resources.js' },
  { file: 'lib/typert-schemas.js', beforeSHA256: 'f458e5937bd6385c71c1116b65869b62bb6f0782528b66eb72f28fbdb7f0d57a', afterSHA256: 'd39292971f794ae89c188bf5f2b88ec3bde8344517f770f4027c8ea92d8103bd', asset: 'typert-schemas.js' },
]

const sha256 = bytes => createHash('sha256').update(bytes).digest('hex')
const packageName = '@eduwork/dsh-oidc'
const packageVersion = '0.3.6'
export const oidcEduCategoryPatchReceipts = Object.freeze(specs.map(({ file, beforeSHA256, afterSHA256 }) => ({
  id: 'cppu-oidc-identity-capabilities-v2', package: packageName, version: packageVersion, file, beforeSHA256, afterSHA256,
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
