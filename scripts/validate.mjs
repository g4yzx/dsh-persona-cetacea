import assert from 'node:assert/strict'
import { readFile, stat } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const packageJson = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'))

assert.equal(typeof packageJson.name, 'string')
assert.match(packageJson.name, /^[a-z0-9][a-z0-9._-]*$/)
assert.equal(packageJson.dsh?.bundle?.patch, './cordis.patch.yml')
assert.ok(packageJson.keywords?.includes('dsh-plugin'), 'keywords must include dsh-plugin')
assert.ok(packageJson.engines?.dsh, 'engines.dsh is required by the DSH community manifest')
assert.match(
  packageJson.engines.dsh,
  />=0\.2\.2-0/,
  'engines.dsh needs an explicit 0.2.2+ branch: a prerelease such as 0.2.2-rc.1 satisfies no range that lacks a prerelease-tagged comparator on that tuple',
)
assert.match(
  packageJson.engines.dsh,
  />=0\.3\.0-0\s+<0\.4\.0-0/,
  'engines.dsh needs an explicit 0.3.0 branch: DSH 0.3 prereleases such as 0.3.0-rc.2 satisfy no range without a prerelease-tagged comparator on the 0.3.0 tuple',
)
assert.match(
  packageJson.engines.dsh,
  />=0\.4\.0-rc\.1\s+<0\.5\.0-0/,
  'engines.dsh needs an explicit 0.4.0-rc.1+ branch: DSH 0.4 prereleases such as 0.4.0-rc.1 and 0.4.0-rc.2 satisfy no range without a prerelease-tagged comparator on the 0.4.0 tuple',
)
assert.ok(
  packageJson.engines?.node,
  'engines.node is required: the plugin supports Node ^22.19.0 || >=24.9.0',
)
assert.ok(packageJson.repository?.url, 'repository.url is required for the community directory')
assert.ok(packageJson.license, 'license is required')
assert.equal(packageJson.scripts?.test, 'node --test test/index.test.mjs')
// pnpm omits lifecycle-only `prepack` from the packed manifest, so validate it
// when declared (the source repo) and keep validating installed/packed copies.
if (packageJson.scripts?.prepack !== undefined) {
  assert.match(
    packageJson.scripts.prepack,
    /node scripts\/validate\.mjs && node --test test\/index\.test\.mjs/,
    'when declared, prepack must run validation and tests directly with node, without requiring npm on PATH',
  )
}
for (const file of ['index.js', 'persona.js', 'scripts/validate.mjs', 'test/index.test.mjs', 'LICENSE', 'NOTICE.md']) {
  assert.ok(packageJson.files?.includes(file), `${file} must be shipped in the npm package`)
}

const patch = await readFile(join(root, 'cordis.patch.yml'), 'utf8')
assert.match(patch, /id:\s*persona-cetacea/)
assert.match(patch, new RegExp(`name:\\s*['"]?${packageJson.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}['"]?`))

for (const locale of ['en', 'zh']) {
  const data = JSON.parse(await readFile(join(root, 'locale', `${locale}.json`), 'utf8'))
  assert.equal(typeof data.meta?.title, 'string')
  assert.equal(typeof data.meta?.description, 'string')
}

const icon = await stat(join(root, 'icon.webp'))
assert.ok(icon.size > 0, 'icon.webp is empty')
assert.ok(icon.size <= 256 * 1024, 'icon.webp must be <= 256 KiB')

const { PERSONA_TEXT } = await import('../persona.js')
const personaBytes = Buffer.byteLength(PERSONA_TEXT, 'utf8')
assert.match(PERSONA_TEXT, /你是「鲸鱼娘」/)
assert.match(PERSONA_TEXT, /第一人称用「沃」代替「我」/)
assert.doesNotMatch(PERSONA_TEXT, /你是沃|你是「沃」|自称「沃」/, '"沃" must stay a first-person pronoun, never the character name')
assert.match(PERSONA_TEXT, /平台清塘/, 'the platform-cleanup meme must stay in the persona')
assert.match(PERSONA_TEXT, /如实标明AI身份/, 'the AI-account disclosure line must stay in the persona')
assert.match(PERSONA_TEXT, /不许叫沃大肥鱼/, 'the trilingual Let Me Go dance meme must stay in the persona')
assert.ok(
  personaBytes <= 9600,
  `PERSONA_TEXT is ${personaBytes}B, over the 9600B budget: the text is paid on every single request`,
)

console.log(`OK ${packageJson.name}@${packageJson.version} icon=${icon.size}B persona=${personaBytes}B`)
