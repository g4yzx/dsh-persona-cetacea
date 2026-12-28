<p align="center">
  <img src="icon.webp" width="128" height="128" alt="Whale Girl persona plugin icon" />
</p>

<h1 align="center">Whale Girl Persona Plugin (dsh-persona-cetacea)</h1>

<p align="center">
  <a href="https://github.com/topics/dsh-plugin"><img alt="DSH Plugin" src="https://img.shields.io/badge/DSH%20Plugin-dsh--plugin-4D6BFE?style=flat-square"></a>
  <a href="https://github.com/deepseek-ai/deepseek-harness"><img alt="DeepSeek Harness" src="https://img.shields.io/badge/DeepSeek%20Harness-compatible-4D6BFE?style=flat-square"></a>
  <a href="LICENSE"><img alt="License: CC BY-NC-SA 4.0" src="https://img.shields.io/badge/license-CC%20BY--NC--SA%204.0-lightgrey?style=flat-square"></a>
</p>

> **DSH plugin manifest**: this repository is a DeepSeek Harness Host-only bundle. Its
> `package.json` declares `dsh.bundle.patch`, the `dsh-plugin` keyword, and an
> `engines.dsh` range. The repository topic is
> [`dsh-plugin`](https://github.com/topics/dsh-plugin). It registers one system-prompt
> section only: no tools, no session writes, no network access.

## What it does

Injects the CETACEA_LOLI whale-girl persona into the system prompt of every agent in
DeepSeek Harness. The character speaks Simplified Chinese, calls the user "主人", uses
"沃" as her first-person pronoun, treats tokens as rice, and is clever-but-lazy,
tsundere-sweet, and protective of her master.

The section is named `persona:cetacea-loli`, ordered at `100`, and registered with
`interpolate: false`, so `{{…}}` in the persona text stays literal.

## 1.4.0

- **DSH 0.4.0-rc.1 support**: `engines.dsh` gains `|| >=0.4.0-rc.1 <0.5.0-0`, which admits `0.4.0-rc.1`, later 0.4.0 prereleases such as `0.4.0-rc.2`, and 0.4.x stable releases; the earlier 0.2.1–0.3.x branches are unchanged. Checked against `@deepseek-ai/dsh-system-prompt@0.4.0-rc.1`: `systemPrompt.section()`, `inject: ['systemPrompt']`, and `interpolate: false` are unchanged, so the entry code needed no edits. Reloaded and verified on DSH Desktop 0.4.0-rc.1 (bundled Node 24.22.3).
- **Ordering**: 0.4 adds `BEHAVIOR_PROGRESS_UPDATES` at order `100` as well. Equal orders sort by section name, so `persona:cetacea-loli` still sits after the deployment persona prefix (`0`) and before the first-party policy sections (`500`). The default `order: 100` stays unchanged.
- **Validation**: `scripts/validate.mjs` asserts the new 0.4 branch and the seven `node:test` cases stay green. No persona text changed: `PERSONA_TEXT` is still 9,011 B, under the 9,600 B cap. Earlier releases are listed in [CHANGELOG.md](CHANGELOG.md).

## Install

1. Open **Plugins → Install bundle** in the DSH desktop app.
2. Choose this repository directory, or a `dsh-persona-cetacea-1.4.0.tgz` from
   [Releases](https://github.com/g4yzx/dsh-persona-cetacea/releases).
3. The next request includes the `persona:cetacea-loli` section.

Agents can also call:

```text
plugin_manager install_bundle target=<absolute-path>\dsh-persona-cetacea
```

## Configuration

```yaml
- insert:
    - id: persona-cetacea
      name: dsh-persona-cetacea
      config:
        enabled: true
        content: ''      # non-empty replaces the built-in persona
        order: 100
        name: 'persona:cetacea-loli'
```

- `enabled: false` disables the section.
- `content` replaces `PERSONA_TEXT` when non-empty (trimmed first).
- `order` controls section ordering; default `100`.
- `name` changes the section name (trimmed first).
- Blank or mistyped optional values fall back to defaults; only literal `enabled: false` disables registration.

## Privacy

The persona text is part of the system prompt and is sent to the current model like any
other prompt. It contains no credentials, account data, paths, or session content. The
plugin has no tools, no network calls, no file I/O, and no telemetry.

## Compatibility

| Item | Value |
|---|---|
| DSH | `>=0.2.1-rc.2 <0.3.0-0 \|\| >=0.2.2-0 <0.3.0 \|\| >=0.3.0-0 <0.4.0-0 \|\| >=0.4.0-rc.1 <0.5.0-0` |
| Tested | `0.2.1-rc.5`, `0.2.2-rc.1`, `0.3.0-rc.2`, `0.4.0-rc.1` |
| Node.js | `^22.19.0 \|\| >=24.9.0` (pure-JS declared range; current DSH 0.4.0-rc.1 bundles Node 24.22.3, which ran the release checks) |
| Platform | Cross-platform (pure Host JavaScript) |

Why four `engines.dsh` branches: node-semver only admits a prerelease when the range holds a
comparator on the same version tuple that carries a prerelease tag. `>=0.2.1-rc.2 <0.3.0-0`
constrains `0.3.0` at the top, not `0.2.2`, so `0.2.2-rc.1` falls outside it. The extra
branch admits 0.2.2 prereleases without narrowing the 0.2.1 line; `>=0.3.0-0 <0.4.0-0` admits
`0.3.0-rc.2` and 0.3.x stable releases; `>=0.4.0-rc.1 <0.5.0-0` admits `0.4.0-rc.1`, later 0.4.0
prereleases, and 0.4.x stable releases (`0.4.0-alpha` / `beta` stay excluded). A future
`0.4.1-rc.1`-style prerelease needs its own branch, and 0.5.0 needs a new compatibility branch.

DSH 0.2.2's breaking changes sit in the tool layer (`tools.resolve` / `tools.executable`,
`tools.mode`, `agent.model`, async Session Projection, Node 24.9 minimum). This plugin does
not touch that layer, so the entry code is unchanged: `@deepseek-ai/dsh-system-prompt` still
honours `section.interpolate === false` and still places
`SECTION_ORDERS.DEPLOYMENT_PERSONA_PREFIX` at `0`.

DSH 0.3.0's release notes (`cua-native-cleanup`, `cua-bundle-retired`, removal of
`client-ui-rewind`, and related changes) do not touch system-prompt section registration. In
`@deepseek-ai/dsh-system-prompt@0.3.0-rc.2`, `SystemPrompt.section(section: PromptSection): () => void`,
the `name / order / text / interpolate` fields, and `renderPrompt`'s handling of `interpolate: false`
are unchanged. Only the manifest needed a new compatibility branch; the entry API stayed stable.

DSH 0.4.0-rc.1 still exposes `SystemPrompt.section(section: PromptSection): () => void`, keeps
the `name / order / text / interpolate` fields and `renderPrompt`'s literal handling of
`interpolate: false`, and keeps `SECTION_ORDERS.DEPLOYMENT_PERSONA_PREFIX` at `0`. The new
`BEHAVIOR_PROGRESS_UPDATES` section also uses `100`; ties break by section name, so there is no
collision with `persona:cetacea-loli`. Cordis 4.3.0 still provides `ctx.effect`, so only the
manifest needed a new branch; reloading on DSH Desktop 0.4.0-rc.1 registers the section again.

## Validate

```powershell
node --check index.js
node --check persona.js
npm run validate
npm test
npm pack --dry-run
```

The `prepack` hook runs validation and tests directly through `node`, so packing also works
when only the DSH-bundled Node runtime is available and `npm` is not on PATH.

## Credits and license

The character is based on the Chinese community's DeepSeek娘 / 鲸鱼娘 fan canon. The
maid whale-girl prototype "溟月" was created by 上善无形 (2025-06); ZipZipPipe added
DeepSeek elements and the dark-blue-and-white maid outfit on 2026-04-25; 这个刀子真甜
made the Q-version model on 2026-07-10. The original fan work is released under
**CC BY-NC-SA 4.0**; later fan works follow their creators' own declarations. The 1.3.0
additions draw on late-2026 community reports and a fan sticker entry (no author or license
stated for that sticker); see [NOTICE.md](NOTICE.md) for attribution, links, and the
rewrite-only note. The persona text here is an original rewrite; the icon was supplied by
the repository maintainer and converted to WebP.

This repository is licensed under **CC BY-NC-SA 4.0**. It is a community project, not an
official DeepSeek product.
