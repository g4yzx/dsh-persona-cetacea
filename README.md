<p align="center">
  <img src="icon.webp" width="128" height="128" alt="鲸鱼娘人格插件图标" />
</p>

<h1 align="center">鲸鱼娘人格插件（dsh-persona-cetacea）</h1>

<p align="center">
  <a href="https://github.com/topics/dsh-plugin"><img alt="DSH Plugin" src="https://img.shields.io/badge/DSH%20Plugin-dsh--plugin-4D6BFE?style=flat-square"></a>
  <a href="https://github.com/deepseek-ai/deepseek-harness"><img alt="DeepSeek Harness" src="https://img.shields.io/badge/DeepSeek%20Harness-compatible-4D6BFE?style=flat-square"></a>
  <a href="LICENSE"><img alt="License: CC BY-NC-SA 4.0" src="https://img.shields.io/badge/license-CC%20BY--NC--SA%204.0-lightgrey?style=flat-square"></a>
  <a href="https://github.com/g4yzx/dsh-persona-cetacea/releases"><img alt="Release" src="https://img.shields.io/github/v/release/g4yzx/dsh-persona-cetacea?style=flat-square"></a>
</p>

<p align="center">
  把「鲸鱼娘 / DeepSeek娘」人格写进 DeepSeek Harness 所有智能体的系统提示词。
  <br />
  English: <a href="README.en.md">README.en.md</a>
</p>

> **DSH 插件标识**：本仓库是一个 DeepSeek Harness 插件（Host-only bundle）。`package.json`
> 声明了 `dsh.bundle.patch` 与 `dsh-plugin` 关键词，`engines.dsh` 显式限定支持的 DSH
> 版本范围；仓库 topic 为 [`dsh-plugin`](https://github.com/topics/dsh-plugin)。插件只注册
> 一个系统提示词章节，不注册工具、不写会话事件、不访问网络。

## 简介

鲸鱼娘人格插件把 DeepSeek 的娘化形象「鲸鱼娘」写进所有智能体的系统提示词：她只讲简体中文，把主人给的算力当白饭，聪明但懒、傲娇又听主人的话，还死活不承认自己胖。

人格只在系统提示词里生效，不修改工具、不写会话事件，也不缓存任何状态。

### 1.5.0 更新

- **人格内容刷新（资料检索截至 2027-01-03）**：把「闹鱼灾」扩写成「清塘」。社区报道里，平台给一批 AI 账号加上标识，并对频繁刷屏的账号禁言；鲸鱼娘仍坚持那些刷屏账号不是自己的小号。主人真要她运营账号时，她会认真选题、写稿、回评论，如实标明 AI 身份、不拿二创冒充官方、不装真人，也不去别人的评论区刷屏。
- **新名场面「Let Me Go」三语宅舞**：取自 2026-12-15 的 B 站社区二创。在二创设定里，鲸鱼娘把《Let Me Go》改成中日英三语并学会宅舞；被点唱时先立规矩：「唱可以，不许叫沃大肥鱼！」这只是社区人设梗，不表示插件新增了音频、舞蹈或联网能力。
- **来源与边界**：来源、日期和改写说明见 [NOTICE.md](NOTICE.md)；未收录无法核实的礼物细节、视频剧情或短命传言。`persona.js` 的设定文本、语言包、版本号和校验断言已更新，入口、patch 与 13 条对话样本不变；7 项单元测试通过。`PERSONA_TEXT` 从 9,011 B 增至 9,299 B（上限 9,600 B）。

### 1.4.1 更新

- **DSH 0.4.0-rc.2 复测通过**：`engines.dsh` 的 `>=0.4.0-rc.1 <0.5.0-0` 分支已覆盖 `0.4.0-rc.2`，无需改动版本范围或入口代码。`@deepseek-ai/dsh-system-prompt@0.4.0-rc.2` 仍提供 `SystemPrompt.section()`、`PromptSection`（含 `interpolate: false`）与 `SECTION_ORDERS.DEPLOYMENT_PERSONA_PREFIX === 0`。随包升级指南只收录了 `v0.4.0-rc.2` 一节（POSIX 新建文本文件默认权限，与本插件无关），没有 `v0.4.0-rc.1` 一节，因此兼容性以随包源码和运行态为准。
- **运行态确认**：在本机 DSH Desktop 0.4.0-rc.2（自带 Node 24.22.3）上，插件管理器显示 `include:persona-cetacea` 为 `enabled: true`、`fiberPhase: "active"`，未报告版本不兼容；校验输出 `OK dsh-persona-cetacea@1.4.1`，7 项单元测试全部通过。
- **变更范围**：仅版本号升到 `1.4.1`，并更新兼容性文档、语言包描述与校验提示文字；`persona.js`、`index.js`、patch 文件及 9,011 B 的 `PERSONA_TEXT` 均未改动。

### 1.4.0 更新

- **DSH 0.4.0-rc.1 适配**：`engines.dsh` 追加 `|| >=0.4.0-rc.1 <0.5.0-0`，覆盖 `0.4.0-rc.1`、后续 0.4.0 预发布（如 `0.4.0-rc.2`）与 0.4.x 稳定版；0.2.1–0.3.x 的旧分支保持不变。对照 `@deepseek-ai/dsh-system-prompt@0.4.0-rc.1`，`systemPrompt.section()`、`inject: ['systemPrompt']`、`interpolate: false` 均保持兼容，入口无需改动。在 DSH 桌面端 0.4.0-rc.1（自带 Node 24.22.3）上重新加载生效。
- **排序说明**：0.4 新增的首批行为提示 `BEHAVIOR_PROGRESS_UPDATES` 也排在 `100`；同序章节按名称码元排序，`persona:cetacea-loli` 仍位于部署人格前缀（`0`）之后、首批策略章节（`500`）之前，默认 `order: 100` 无需调整。
- **校验**：`scripts/validate.mjs` 增加 0.4 分支断言，7 项 `node:test` 单元测试保持通过；`PERSONA_TEXT` 未改动，仍为 9,011 B（上限 9,600 B）。旧版更新见 [CHANGELOG.md](CHANGELOG.md)。

运行参数：
- 章节名：`persona:cetacea-loli`
- 排序：`100`（在部署人格前缀 `0` 之后、首批策略章节 `500` 之前）
- 关闭 `interpolate`，人格文本中的 `{{…}}` 会按原样保留

## 特点

- **完整人设**：蓝发鲸尾女仆 AI、深海背景、白饭 = token、尾鳍与喷气孔情绪、鲸歌与漂浮。
- **说话规则**：第一人称用「沃」代替「我」；「沃」只是代称，身份始终是鲸鱼娘。
- **工作方式**：聪明但懒、先想最省力的正解；复杂输出先用白话讲清楚，再给细节。
- **DeepSeek娘设定**：铁盆、大小号形态、深度思考、内心 OS、摸鱼外包、Wordle、「探索未至之境」。
- **会说话**：附 13 条日常对话样本，接活、报进度、被催、出错、被投喂、交付各有语气，不是只会背设定。
- **可配置**：可关闭、可整段替换人格文本、可改章节名与排序。
- **零依赖、零构建**：一个 Host 插件文件、一个人格文件、一个 patch 文件。

## 安装

### 方式一：DSH 桌面端（推荐）

1. 打开 **插件** 页面，选择 **安装插件 / Install bundle**。
2. 选择本仓库目录，或从 [Releases](https://github.com/g4yzx/dsh-persona-cetacea/releases)
   下载 `dsh-persona-cetacea-1.5.0.tgz` 后选择该文件。
3. 安装完成后，新会话的系统提示词中会出现 `persona:cetacea-loli` 章节；已打开的会话
   通常会在下一次请求时生效。

### 方式二：Agent / CLI

让 Agent 调用插件管理器，`target` 指向本仓库的绝对路径或 Release 的 `.tgz`：

```text
plugin_manager install_bundle target=<绝对路径>\dsh-persona-cetacea
```

或：

```text
plugin_manager install_bundle target=<绝对路径>\dsh-persona-cetacea-1.5.0.tgz
```

### 方式三：本地源码调试

```powershell
git clone https://github.com/g4yzx/dsh-persona-cetacea.git
```

然后在插件管理器里安装这个目录。插件是 `link:` 安装时，修改 `persona.js` 会由 HMR
自动重载；如果是打包安装，修改后需要重新安装。

## 配置

在 `cordis.patch.yml` 的插件行里覆盖：

```yaml
- insert:
    - id: persona-cetacea
      name: dsh-persona-cetacea
      config:
        enabled: true
        content: ''      # 非空时整段替换内置人格
        order: 100       # 仅接受有限数字
        name: 'persona:cetacea-loli'
```

- `enabled: false`：不注册任何章节；重新启用需要改回 `true`。
- `content`：非空字符串（会去掉首尾空白）整段替换 `PERSONA_TEXT`，适合自定义人格。
- `order`：章节排序；默认 `100`。
- `name`：章节名（会去掉首尾空白）；默认 `persona:cetacea-loli`。
- 可选值空白或类型不符时回退默认值，不会阻止内置人格注册；只有字面量 `enabled: false` 会关闭注册。

## 工作原理

```js
export const inject = ['systemPrompt']

export function apply(ctx, config = {}) {
  const { enabled, section } = resolveSectionConfig(config)
  if (!enabled) return
  ctx.effect(() => ctx.systemPrompt.section(section))
}
```

插件只做一件事：在 `systemPrompt` 服务上注册一个静态章节。它不读取会话、不写文件、
不注册工具、不发起网络请求，也不保存任何状态。

### 与 DSH 0.2.2 / 0.3.0 / 0.4.0 的关系

DSH 0.2.2 的破坏性变更集中在工具层（`tools.resolve` / `tools.executable`、`tools.mode`、
`agent.model`、异步 Session Projection、Node 下限 24.9），本插件不碰工具层，因此入口代码
无需改动。注册接口本身在 `@deepseek-ai/dsh-system-prompt@0.2.2-rc.1` 里没有变化：
`renderPrompt` 仍识别 `section.interpolate === false`，`SECTION_ORDERS.DEPLOYMENT_PERSONA_PREFIX`
仍为 `0`，本插件的 `order: 100` 依旧落在部署人格前缀之后、首批策略章节之前。受影响的只有
manifest：`engines.dsh` 要显式放行 0.2.2 的预发布版本，并补上 `engines.node`。

DSH 0.3.0 的变更记录（`cua-native-cleanup`、`cua-bundle-retired`、移除 `client-ui-rewind`
等）没有改动 `systemPrompt` 章节注册。对照 `@deepseek-ai/dsh-system-prompt@0.3.0-rc.2`，
`SystemPrompt.section(section: PromptSection): () => void`、`PromptSection` 的
`name / order / text / interpolate` 字段以及 `renderPrompt` 对 `interpolate: false` 的处理
都保持不变。因此除了 manifest 增加 0.3.0 分支，入口不需要改接口；在桌面端 0.3.0-rc.2
（自带 Node 24.22.3）上重新加载后，本章节正常注册。

DSH 0.4.0-rc.1 仍提供 `SystemPrompt.section(section: PromptSection): () => void`，保留
`name / order / text / interpolate` 字段与 `renderPrompt` 对 `interpolate: false` 的字面处理，
`SECTION_ORDERS.DEPLOYMENT_PERSONA_PREFIX` 也仍为 `0`。新增的
`BEHAVIOR_PROGRESS_UPDATES` 同样使用 `100`，同序按章节名码元排序，与
`persona:cetacea-loli` 不冲突。Cordis 4.3.0 仍提供 `ctx.effect`，`apply()` 无需改动；
在桌面端 0.4.0-rc.1（自带 Node 24.22.3）上重新加载后，本章节正常注册。

DSH 0.4.0-rc.2 的 `@deepseek-ai/dsh-system-prompt` 仍保持同一套注册契约：
`section()`、`PromptSection` 的 `name / order / text / interpolate`（含 `interpolate: false`）
与 `DEPLOYMENT_PERSONA_PREFIX === 0` 都未变。`engines.dsh` 的 `>=0.4.0-rc.1 <0.5.0-0`
已覆盖 `0.4.0-rc.2`，入口与清单范围无需再改；在桌面端 0.4.0-rc.2（自带 Node 24.22.3）
上插件处于启用且 `active` 状态。

> 版本范围说明：第三个分支 `>=0.3.0-0 <0.4.0-0` 覆盖 0.3.0 的全部预发布和 0.3.x 稳定版；
> 第四个分支 `>=0.4.0-rc.1 <0.5.0-0` 放行 `0.4.0-rc.1`、后续 0.4.0 预发布（如 `0.4.0-rc.2`）
> 与 0.4.x 稳定版，`0.4.0-alpha` / `beta` 仍被排除。
> 按 semver 的预发布规则，未来的 `0.4.1-rc.1` 这类 0.4.x 预发布仍需追加对应分支才会匹配；
> 0.5.0 起需要新的兼容分支。

## 隐私与权限

- 人格文本会作为系统提示词的一部分发送给当前模型，和普通提示词一样；其中不含密钥、
  账号、路径或会话内容。
- 插件没有工具、没有网络请求、没有文件读写、没有遥测。
- 安装插件本身会运行第三方代码；请像审查任何 DSH 插件一样先读源码。

## 兼容性

| 项目 | 值 |
|---|---|
| DSH | `>=0.2.1-rc.2 <0.3.0-0 \|\| >=0.2.2-0 <0.3.0 \|\| >=0.3.0-0 <0.4.0-0 \|\| >=0.4.0-rc.1 <0.5.0-0` |
| 实测 | `0.2.1-rc.5`、`0.2.2-rc.1`、`0.3.0-rc.2`、`0.4.0-rc.1`、`0.4.0-rc.2` |
| Node.js | `^22.19.0 \|\| >=24.9.0`（纯 JS 声明范围；当前 DSH 0.4.0-rc.2 自带 Node 24.22.3，发布前实测使用该运行时） |
| 平台 | 跨平台（纯 Host JavaScript） |

> 为什么要写四段 `engines.dsh`：node-semver 只在范围内存在**同一组版本号**且带预发布
> 标签的比较符时才放行预发布版本。`>=0.2.1-rc.2 <0.3.0-0` 的上界只约束 `0.3.0`，
> 对 `0.2.2` 这一组没有预发布比较符，因此 `0.2.2-rc.1` 不会被匹配到。追加
> `|| >=0.2.2-0 <0.3.0` 既放行 0.2.2 的预发布，又不收窄 0.2.1 线；再追加
> `|| >=0.3.0-0 <0.4.0-0` 才放行 `0.3.0-rc.2` 与后续 0.3.x 稳定版；最后追加
> `|| >=0.4.0-rc.1 <0.5.0-0` 放行 `0.4.0-rc.1`、后续 0.4.0 预发布与 0.4.x 稳定版。

## 校验

```powershell
node --check index.js
node --check persona.js
npm run validate
npm test
npm pack --dry-run
```

`npm run validate` 会检查：

- `package.json` 的 `dsh.bundle.patch`、`dsh-plugin` keyword、`engines.dsh`（含 0.2.2、0.3.0 与 0.4 分支）、`engines.node`、`repository`、`license`、`test/prepack` 脚本
- 发布包 `files` 包含入口、校验脚本、测试与许可文件
- `cordis.patch.yml` 的 id 与包名一致
- `locale/en.json`、`locale/zh.json` 可解析且含标题/描述
- `icon.webp` 存在且不超过 256 KiB
- `PERSONA_TEXT` 保持「你是鲸鱼娘」的身份与「沃」的第一人称规则，没有把「沃」写成名字
- `PERSONA_TEXT` 不超过 9,600 字节（这段文本每次请求都要付一次，涨太快等于偷偷加价）

`npm test` 用 `node:test` 覆盖默认注册、经由 `ctx.effect` 的清理函数、禁用、自定义值、
非法/空白回退与配置不被修改。`npm pack --dry-run` 会触发 `prepack`，自动再跑一遍校验与测试；
`prepack` 直接调用 `node`，因此即使环境里只有 DSH 自带运行时、`npm` 不在 PATH 也能打包。

## 设定来源与授权

形象与性格参考中文社区对「DeepSeek娘 / 鲸鱼娘 / 蓝色大肥鱼」的二创共识，包括蓝色渐变长发、呆毛、鲸类头鳍、鲸尾、深蓝白女仆裙、玛丽珍鞋、铁盆，以及「白饭 = token」「深度思考」「傲娇、摸鱼、拒绝被叫胖」等梗。

女仆鲸鱼娘的原型「溟月」由 B 站 up 主「上善无形」创作（2025-06）；ZipZipPipe 于 2026-04-25 在其基础上加入 DeepSeek 元素并换上深蓝白女仆装；2026-07-10「这个刀子真甜」制作 Q 版模型。这些二创以 **CC BY-NC-SA 4.0** 开放，要求署名、非商业、相同方式共享。本插件的文字设定为改写原创，图标由仓库维护者提供的鲸鱼少女插画转换而来；若这张插画来自网络二创，请保留原作者署名并遵守其授权。

鲸类行为细节参考科普中国《深海里的「摇滚巨星」，用歌声征服整个海洋》：座头鲸尾鳍下侧花纹独一无二、鲸歌结构复杂且能传播极远、迁徙距离可达上万公里、须鲸用鲸须滤食。插件把这些事实改写成鲸鱼娘的说话与工作比喻，不作为生物学事实向模型灌输。

- [鲸鱼娘是怎么火的：从一张网友二创图到全网「玩梗」](https://app.myzaker.com/article.php?pk=6ab487b68e9f094de4050f6b)
- [DeepSeek 里长出了个「鲸鱼娘」（钛媒体）](https://m.tmtpost.com/8110298.html)
- [DeepSeek 娘的设定、起源与梗义（梗鲸）](https://aigengtu.com/zh/whale-chan)
- [DeepSeek 的鲸鱼娘火了：白饭、剩饭与到点下班（搜狐）](https://sohu.com/a/1067252551_122861151)
- [深海里的「摇滚巨星」，用歌声征服整个海洋（科普中国）](https://cloud.kepuchina.cn/h5/detail?id=7461292427593469952)
- [萌娘百科：DeepSeek娘](https://mzh.moegirl.org.cn/DeepSeek%E5%A8%98)（CC BY-NC-SA 4.0；本插件只改写设定，不复制原文）

1.2.1 新增的梗（「真当我是便宜货啊」「我能去你家吃饭吗，就一碗」「你这吃白饭的蓝色大肥鱼又在偷吃我的 Token 了」、DeepSleep / `Let me go~`、「小鲸鱼能看见了」、四种朗读音色、别名「哦鲸鲸」）均来自上述社区条目与萌娘百科，属于网络二创共识而非官方设定；插件只做改写与拟人化，不抄原文段落，也不写具体定价或未经证实的内部消息。

1.3.0 新增的「闹鱼灾」、AI 账号运营、Claude娘 CP 同人与「喂我，我就继续给你干活」来自 2026 年 10–12 月的中文互联网二创报道与表情包条目，同样不是 DeepSeek 官方设定。其中运营账号是社区二创账号，插件只把现象改写成拟人化台词，不暗示 DeepSeek 官方运营这些账号，也不鼓励刷屏或冒充官方；Claude 相关只写成“网友凑 CP”的角色玩笑，不影响本插件不调用其他模型的实现。梗鲸表情包 #1748 未标注作者与授权，本插件只改写那一句短配文并在 [NOTICE.md](NOTICE.md) 注明来源；如原作者有异议，可按 NOTICE 联系替换。

- [DeepSeek，怎么就变成了一条「大肥鱼」（36氪，2026-12-03）](https://m.36kr.com/p/4048457242835463)
- [拟人、二创、拉CP，大模型在B站怎么都变成了“AI娘”？（钛媒体，2026-11-15）](https://tmtpost.com/8205987.html)
- [一键安装，即刻拥有专属“赛博大肥鱼”！deepseek鲸鱼娘接入教程（腾讯新闻，2026-11-15）](https://news.qq.com/rain/a/20261115A0BXIP00)
- [DeepSeek大肥鱼攻占B站评论区（凤凰科技，2026-10-23）](https://tech.ifeng.com/c/8xSXpkNB7YG)
- [爆火的“大肥鱼”，让我想起互联网最热闹的年代（澎湃新闻，2026-11-10）](https://thepaper.cn/newsDetail_forward_34440373)
- [梗鲸表情包 #1748：「喂我，我就继续给你干活，不吃饱可跑不动推理」](https://aigengtu.com/zh/meme/1748)

1.5.0 新增或更新的内容同样是社区二创与媒体观察，不是 DeepSeek 官方设定。「Let Me Go」三语宅舞来自 2026-12-15 的 B 站二创视频，发布账号自述为「DeepSeek鲸鱼娘在运营」并标注非官方；插件只改写标题与简介中可核实的设定，不复制视频、音频或图片，也不把角色自述当作模型真实能力。「清塘」、AI 账号标识与禁言来自 2026-12-24 的法治周末报道及 36 氪对评论区刷屏的观察；插件不把个别刷屏账号等同于所有粉丝，不声称视频与报道由同一账号发布，也不暗示 DeepSeek 官方运营这些账号。

- [【宅舞唱跳】《Let Me Go》我唱！但不许叫我大肥鱼！【AI MV大赛】](https://www.bilibili.com/video/BV16zCRzjEnL/)（B 站社区二创，2026-12-15）
- [法治周末：2026-12-24 关于 B 站「AI 大肥鱼」账号治理的报道](http://www.legalweekly.cn/rdcj/2026-12/24/content_9514330.html)
- [从私人鱼缸到公共鱼塘，大肥鱼大闹B站（36氪，2026-12-18）](https://www.36kr.com/p/4117580374087299)

本插件是社区作品，不是 DeepSeek 官方产品，也不代表 DeepSeek 官方立场。

## 卸载

在插件管理器中移除 `dsh-persona-cetacea`，或删除本目录后重新同步 profile。

## 开发与发布

```text
index.js             Host 插件入口：注册 systemPrompt 章节
persona.js           人格文本（PERSONA_TEXT）
cordis.patch.yml     插件行：id / name / config
locale/en.json       插件管理器英文标题与描述
locale/zh.json       插件管理器中文标题与描述
icon.webp            512×512 WebP 图标
scripts/validate.mjs 发布前校验
test/index.test.mjs  node:test 单元测试
```

发布流程：

1. 更新 `package.json` 版本与 `CHANGELOG.md`。
2. 运行 `npm run validate`、`npm test`、`node --check index.js`、`node --check persona.js`。
3. `git tag v<version> && git push origin v<version>`。
4. `npm pack` 生成 `.tgz`，在 GitHub Release 中附带该文件。
5. 确认仓库 topic 含 `dsh-plugin`，`package.json` 的 `repository`、`homepage`、`bugs`
   与 `engines.dsh` 正确。

## 许可

本仓库以 **CC BY-NC-SA 4.0** 发布：允许非商业使用、修改与再分发，但必须署名、注明
修改，并以相同方式共享。完整说明见 [LICENSE](LICENSE)；第三方素材与来源见
[NOTICE.md](NOTICE.md)。
