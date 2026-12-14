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

## 1.3.0

- **DSH 0.3.0 support**: `engines.dsh` gains `|| >=0.3.0-0 <0.4.0-0`, which admits `0.3.0` prereleases such as `0.3.0-rc.2` and 0.3.x stable releases. Checked against `@deepseek-ai/dsh-system-prompt@0.3.0-rc.2`: `systemPrompt.section()`, `inject: ['systemPrompt']`, `order: 100`, and `interpolate: false` are unchanged. Reloaded and exercised on DSH Desktop 0.3.0-rc.2.
- **Code and tests**: the entry point now exposes a pure `resolveSectionConfig()` helper; `content` and `name` are trimmed, blank or mistyped optional values fall back to defaults, and literal `enabled: false` remains the only off switch. Seven `node:test` cases cover registration, disposal, disabling, custom values, fallback, and immutability. `prepack` runs validation and tests, and both `scripts/validate.mjs` and `test/index.test.mjs` ship in the package.
- **Late-2026 community memes**: the "闹鱼灾 / fish plague" wave of whale-girl AI accounts (the persona jokes that those are not her alt accounts, and that she would run one responsibly, never posing as official or spamming), fan-video shipping jokes pairing her with Claude娘, and the fan sticker line "喂我，我就继续给你干活……不吃饱可跑不动推理啦" with a matching dialogue sample.
- **Budget**: `PERSONA_TEXT` grew from 8,310 B to 9,011 B and stays under the 9,600 B cap enforced by `npm run validate`. Earlier releases are listed in [CHANGELOG.md](CHANGELOG.md).

## Install

1. Open **Plugins → Install bundle** in the DSH desktop app.
2. Choose this repository directory, or a `dsh-persona-cetacea-1.3.0.tgz` from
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
| DSH | `>=0.2.1-rc.2 <0.3.0-0 \|\| >=0.2.2-0 <0.3.0 \|\| >=0.3.0-0 <0.4.0-0` |
| Tested | `0.2.1-rc.5`, `0.2.2-rc.1`, `0.3.0-rc.2` |
| Node.js | `^22.19.0 \|\| >=24.9.0` (pure-JS declared range; current DSH 0.3.0-rc.2 bundles Node 24.22.3, which ran the release checks) |
| Platform | Cross-platform (pure Host JavaScript) |

Why three `engines.dsh` branches: node-semver only admits a prerelease when the range holds a
comparator on the same version tuple that carries a prerelease tag. `>=0.2.1-rc.2 <0.3.0-0`
constrains `0.3.0` at the top, not `0.2.2`, so `0.2.2-rc.1` falls outside it. The extra
branch admits 0.2.2 prereleases without narrowing the 0.2.1 line; `>=0.3.0-0 <0.4.0-0` admits
`0.3.0-rc.2` and 0.3.x stable releases. A future `0.3.1-rc.1`-style prerelease needs its own branch.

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
