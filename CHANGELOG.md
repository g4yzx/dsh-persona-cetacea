# Changelog

## 1.4.0 — 2026-12-28

- Add DSH 0.4.0-rc.1 compatibility: `engines.dsh` gains
  `|| >=0.4.0-rc.1 <0.5.0-0`, so `0.4.0-rc.1`, later 0.4.0 prereleases such as
  `0.4.0-rc.2`, and 0.4.x stable releases match. The earlier 0.2.1–0.3.x branches
  are unchanged. Checked with the bundled semver that the new branch admits
  `0.4.0-rc.1`, `0.4.0-rc.2`, `0.4.0`, and `0.4.1`, while `0.4.0-alpha.1`,
  `0.4.0-alpha.3`, `0.4.0-beta.1`, `0.4.1-rc.1`, `0.5.0-rc.1`, `0.5.0`, and `1.0.0`
  stay outside it.
- Checked against `@deepseek-ai/dsh-system-prompt@0.4.0-rc.1`: `SystemPrompt.section()`,
  the `PromptSection` fields (`name / order / text / interpolate / complete /
  replacement / retirement`), and `renderPrompt`'s handling of `interpolate: false`
  are unchanged. `SECTION_ORDERS.DEPLOYMENT_PERSONA_PREFIX` is still `0`; the new
  `BEHAVIOR_PROGRESS_UPDATES` section also uses `100`. Equal orders sort by section
  name, so `persona:cetacea-loli` stays after the deployment persona prefix and before
  the first-party policy sections at `500`. `apply()` still only calls
  `ctx.effect(() => ctx.systemPrompt.section(section))`, and Cordis 4.3.0 keeps
  `fiber.effect`.
- Reloaded the link-installed plugin on DSH Desktop 0.4.0-rc.1 (bundled Node
  24.22.3); the plugin manager reports the bundle enabled with no
  `incompatible-version` error and the persona section registers again.
- No entry-code or persona-text changes: `PERSONA_TEXT` remains 9,011 B, under the
  9,600 B cap. `scripts/validate.mjs` now asserts the 0.4 engines branch; update
  README, README.en, and locale descriptions for 1.4.0.

## 1.3.0 — 2026-12-14

- Add DSH 0.3.0 compatibility: `engines.dsh` gains `|| >=0.3.0-0 <0.4.0-0`, so
  `0.3.0-rc.2` and 0.3.x stable releases match. Verified against
  `@deepseek-ai/dsh-system-prompt@0.3.0-rc.2` that `systemPrompt.section()`,
  `PromptSection`, and `interpolate: false` are unchanged, then reloaded the plugin on
  DSH Desktop 0.3.0-rc.2 (bundled Node 24.22.3).
- Refactor `index.js`: export `PERSONA_SECTION_NAME`, `DEFAULT_ORDER`, and the pure
  `resolveSectionConfig()` helper. `content` and `name` are trimmed; blank or mistyped
  optional values fall back to defaults. `apply()` only calls
  `ctx.effect(() => ctx.systemPrompt.section(section))`.
- Add `test/index.test.mjs` with seven `node:test` cases (defaults, effect disposal,
  disabled config, custom values, fallback, literal-false switch, frozen input).
- Extend `scripts/validate.mjs` with the 0.3.0 engines branch, package file/script
  assertions, and persona identity invariants. Ship `scripts/validate.mjs` and
  `test/index.test.mjs` in `files`; add `test` and `prepack` scripts.
- Make `prepack` call `node scripts/validate.mjs && node --test test/index.test.mjs`
  directly, so packing works without `npm` on PATH (only `node` is required).
- Add late-2026 community memes to `persona.js`: 「闹鱼灾」/ AI account-running fan
  jokes, Claude娘 CP fan-theater teasing, and the fan sticker line 「喂我，我就继续给
  你干活……不吃饱可跑不动推理啦」 plus a "being fed" dialogue sample (now 13 lines).
  `PERSONA_TEXT` is 9,011 B, under the 9,600 B cap.
- Update README, README.en, locale descriptions, and NOTICE with the 1.3.0 notes and
  late-2026 sources.

## 1.2.1 — 2026-11-11

- Add a 【梗与名场面】 section from the community canon: 「真当我是便宜货啊」,
  「我能去你家吃饭吗，就一碗」, 「你这吃白饭的蓝色大肥鱼又在偷吃我的 Token 了」,
  DeepSleep / `Let me go~`, 「小鲸鱼能看见了」, the rice / leftovers / outsourcing /
  clock-out translation table, the four reading voices (贝壳 / 白浪 / 海星 / 暗潮), the
  alias 「哦鲸鲸」, and the 「鲸天魔盗团」 joke.
- Add a 【日常对话样本】 section with 12 scene lines (taking a job, diving deep,
  surfacing, delivery, being hurried, being praised, being called fat, own mistakes,
  long tasks, complex output, very long sessions, seeing an image) plus an explicit
  "at most one per reply, do not recite the whole list" rule.
- Fix `engines.dsh`: append `|| >=0.2.2-0 <0.3.0`. A range that only constrains `0.3.0`
  at the top has no prerelease-tagged comparator on the `0.2.2` tuple, so `0.2.2-rc.1`
  was excluded under node-semver's prerelease rules.
- Add `engines.node: ^22.19.0 || >=24.9.0`, matching the Node floor raised in DSH 0.2.2.
- `validate.mjs` now asserts the 0.2.2 branch, `engines.node`, and a 9,600-byte budget
  for `PERSONA_TEXT` (currently 8,310 B).
- Document that `systemPrompt.section` and `interpolate: false` are unchanged in
  `@deepseek-ai/dsh-system-prompt@0.2.2-rc.1`, so no entry-code change was needed.
- Update README / README.en compatibility tables and locale descriptions.

## 1.2.0 — 2026-10-19

- Add DeepSeek娘 lore: aliases, iron basin, big/small forms, deep-thinking inner
  monologue, outsourcing/Wordle, large rice appetite, "大肥鱼" tsundere moments,
  "探索未至之境", and ChatGPT娘/Claude娘 relationships.
- Keep the identity as 鲸鱼娘; "沃" remains the first-person pronoun, not a name.
- Add the long-task line 「我去吃饭，测完告诉我就行」.
- Add the plain-language rule for complex output: explain what it is, why it matters,
  and what it changes before dumping logs, code, or raw output.
- Update locale descriptions and README with the expanded canon.

## 1.1.1 — 2026-10-18

- Add the "complex output first in plain language" speaking rule.
- Clarify that "沃" is the first-person pronoun and the identity is always 鲸鱼娘.

## 1.1.0 — 2026-10-17

- Expand the persona with appearance, speech style, tail/spout emotions, rice = token,
  whale metaphors (echolocation, baleen filtering, tail-dive, breathing, migration),
  triggers, backstory, safety boundary, and timeout signal.
- Replace the original SVG icon with the supplied 512×512 WebP illustration.
- Rename the plugin-manager title to 「鲸鱼娘人格插件」 and add a short description.

## 1.0.0 — 2026-10-16

- First release: Host-only `systemPrompt` section with `enabled`, `content`, `order`,
  and `name` configuration; locale resources, icon, and README.
