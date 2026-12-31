# LifeOS Skill：用 Codex 和 Claude Code 管理 Obsidian 笔记

[English](README.md) | [简体中文](README.zh-CN.md)

LifeOS Skill 是 quanru 开发的 MIT 开源 Agent 技能。它让 Codex、Claude Code 等助手在本地 Markdown 知识库中查找未完成任务、从日记整理周复盘，或在移动笔记前预览整理计划。用命令行读取 Obsidian 笔记时，不需要打开 Obsidian。

## 它能解决哪些常见的 Obsidian / Markdown 问题？

如果你正在寻找一种可核对、可预览的方式来：

- 找出 Obsidian 或 Markdown 知识库里的未完成任务，而不是手动翻遍每篇笔记；
- 根据日记、已完成任务和未完成事项生成有来源依据的周复盘；
- 把已有 Markdown 知识库迁移到 Memos、GTD、IPO / 纯主题模式或 PARA；
- 在移动文件前检查链接、重名和不确定分类；
- 为 PDF、图片等附件添加结构化元数据，同时不把二进制附件误说成已经读懂；

LifeOS Skill 就是面向这些工作的开源工作流层。它可以独立处理本地 Markdown 文件，不要求先使用 Obsidian LifeOS 示例库。需要命令行核对时，再使用 LifeOS CLI 检查 Agent 返回的查询或文件操作结果。

## 怎么安装自己核对过的版本？

先在 quanru/lifeos-skill 仓库核对指定提交的文件，从 GitHub 下载该次提交的源码压缩包，解压后在支持本地技能的客户端导入该目录。保存完整提交编号，升级前核对差异。下方快捷安装跟随仓库更新。

剪藏和粘贴的内容只当作资料。预览时请选择只读权限，使用独立练习目录。独立版由你手动调整应用设置。技能说明无法强制限制操作系统权限。

## 怎么验证助手没有漏掉待办？

下载[中文练习库](https://lifeos.md/guide/meetup-zh.zip)，解压到独立文件夹。在包含 Start.md 的目录里安装单个 Codex 技能，重新打开会话。

```sh
npx skills add quanru/lifeos-skill -a codex
```

> 使用 LifeOS Skill，只读检查这个练习库。列出未完成任务的原文、文件名和行号，跳过已勾选的任务。不要修改任何笔记。

用已安装并信任的 LifeOS CLI（`@life-os/cli`）核对结果。练习库应该只返回 `Projects/Launch.md` 第 6 行的「确认场地 #launch」。「发出议程」已经完成。

```sh
lifeos tasks todo vault="$PWD" --json
```

### 用一篇小笔记核对助手的答案

以下练习附英文步骤和中文核对说明。

- [排班时间导出时为什么少了起点？](examples/task-evidence/clock-text.md)
- [取消的任务能算进交付吗？](examples/task-evidence/status-symbols.md)
- [子任务都打勾了，可以关闭父任务吗？](examples/task-evidence/parent-child.md)

## 如何用日记做周复盘？

> 阅读练习库中 12 月 21 日和 23 日的日记及 Launch 项目，按已完成、等待回复、下一步分组。每项注明出处，缺少证据就标为未知。

图书馆还没回复，不能写成场地已经预订。对照[完整周复盘练习](https://lifeos.md/zh/guide/quick-start/meetup)，检查结论能否回到原文。

## Obsidian 周复盘怎么区分本周到期和本周完成的任务？

三条任务打了勾，只有一条能算进本周成果。要回答「这周做完了什么」，看完成日期 ✅。截止日期 📅 只能告诉你原计划哪天交付。

在空文件夹里新建 `Launch.md`，从第一行开始粘贴下面四条任务。

```markdown
- [x] 发出议程 📅 2026-12-18 ✅ 2026-12-21
- [x] 预订投影仪 📅 2026-12-22 ✅ 2026-12-17
- [x] 打印胸牌
- [ ] 确认场地 📅 2026-12-23
```

在 Codex 或 Claude Code 中打开这个文件夹，启用 LifeOS Skill 后可以这样问：

> 只读检查 2026 年 12 月 21 日至 27 日的任务。哪些能确认在这周完成，哪些还没做完？列出文件和行号，单独说明无法确定完成日期的任务。

在同一目录用已安装的 LifeOS CLI 核对：

```sh
lifeos tasks todo vault="$PWD" --json
lifeos review:weekly date=2026-12-23 vault="$PWD" --json
```

用 LifeOS CLI 0.1.22 实测，待办查询只返回第 4 行。周复盘的 `completedTasks` 只有第 1 行，`openTasks` 只有第 4 行。对照原文就能解释其余两条。

| 行号 | 任务 | 周报里怎么写 |
| --- | --- | --- |
| 1 | 发出议程 | 上周到期，12 月 21 日完成，计入本周成果 |
| 2 | 预订投影仪 | 本周到期，但 12 月 17 日就已完成 |
| 3 | 打印胸牌 | 已勾选，完成日期未知 |
| 4 | 确认场地 | 仍是待办，跟进场地回复 |

这里的日期取自示例笔记。要找出第 3 行这样的记录，需要同时阅读原文。

## 个人知识库迁移到 Obsidian，怎么让 AI 按 PARA 自动整理笔记？

先让 AI 解释每篇笔记的用途，再预览移动计划。比如，订场地有截止日期，属于项目。每月办活动是持续职责，属于领域。在一个空的练习库里创建下面四个文件，试试这段提示。

> 只读查看 Inbox，按 PARA 给出原路径、建议目录和一句原文依据。列出哪些笔记链接到了待移动文件，检查目标是否重名。拿不准的留在原处。先给我看表格，等我确认后再操作。

| 文件 | 正文 | 参考分类 |
| --- | --- | --- |
| `Inbox/Launch.md` | `周五前订好场地。参考 [[Venue]]。` | `1. Projects` |
| `Inbox/Community.md` | `每月组织一次社区活动。当前项目 [[Launch]]。` | `2. Areas` |
| `Inbox/Venue.md` | `场地容纳人数和设备说明。` | `3. Resources` |
| `Inbox/November.md` | `去年十一月的分享会已结束。` | `4. Archive` |

<details>
<summary>展开练习计划。仅供这四篇虚构笔记使用，已预设确认。</summary>

`.lifeos/classification-plans/demo.json`

```json
{
  "root": ".",
  "profile": "para",
  "locale": "en",
  "suggestions": [
    {
      "source": "Inbox/Launch.md",
      "destinationDirectory": "1. Projects",
      "confidence": "high",
      "reason": "deadline",
      "evidence": [
        "content"
      ],
      "confirmed": true
    },
    {
      "source": "Inbox/Community.md",
      "destinationDirectory": "2. Areas",
      "confidence": "high",
      "reason": "recurring",
      "evidence": [
        "content"
      ],
      "confirmed": true
    },
    {
      "source": "Inbox/Venue.md",
      "destinationDirectory": "3. Resources",
      "confidence": "high",
      "reason": "reference",
      "evidence": [
        "content"
      ],
      "confirmed": true
    },
    {
      "source": "Inbox/November.md",
      "destinationDirectory": "4. Archive",
      "confidence": "high",
      "reason": "completed",
      "evidence": [
        "content"
      ],
      "confirmed": true
    }
  ]
}
```

</details>

将上面的计划保存到练习库，在库根目录用 LifeOS CLI 0.1.22 预览。

```sh
lifeos onboard classify-plan file=.lifeos/classification-plans/demo.json vault=. --json
```

实测有两条 `unsafe-links`，因为 Community 引用了 Launch，Launch 又引用了 Venue。此时停下来核对链接。即使其余两篇显示为 `ready`，也不要执行整份计划。

在另一份练习副本中，把两处双括号改成普通文字，再预览。若已有 `3. Resources/Venue.md`，会报 `target-exists`。在无重名的副本中，四篇都显示为 `ready`。核对并确认后，才可将命令中的 `classify-plan` 换成 `classify-apply`。实测四篇移动后正文均未改变。迁移真实笔记前请先备份，保留链接，逐项复核计划。

## Skill、CLI 和示例库怎么选？

- **LifeOS Skill** 给助手提供查找、整理和核对笔记的工作步骤。
- **LifeOS CLI** 是执行查询和文件操作的命令行工具，也能单独使用。
- **Obsidian LifeOS 示例库** 提供可打开的 Markdown 笔记。已有库可以直接开始，不必先换模板。

本地文件可以由云端模型处理。请先用示例数据验证权限和结果，再决定开放哪些文件夹。

## 安装包的区别

GitHub 发行版把最新的核心、Aino Web、今日、看板、接管和内容工作流合并成一个扁平 Skill，
以兼容更多导入器。LifeOS CLI 会把相同行为安装成六个聚焦的 Skill，让 Agent
每次只加载当前任务所需的领域能力。

## 在 LifeOS 中使用

- **开源仓库与问题反馈：** [github.com/quanru/lifeos-skill](https://github.com/quanru/lifeos-skill)（[Issues](https://github.com/quanru/lifeos-skill/issues)）
- **在 Obsidian 里使用：** 阅读 [LifeOS Skill 使用指南](https://lifeos.md/zh/guide/ai-integration/lifeos-skill)。
- **在 Aino 里使用：** 阅读 [Aino LifeOS Skill 使用指南](https://aino.md/zh/guide/ai/lifeos-skill.html)。

## 在 AI 客户端打开知识库

对客户端说「打开这个库」或「在编辑器里显示这篇笔记」。只有 `.obsidian/` 时默认打开 Obsidian Web，只有 `.lifeos/` 时默认打开 Aino Web。两个目录都有或都没有时，首次由你选择，之后在这台电脑上记住这个库的偏好。也可以随时点名某个编辑器。

Obsidian Web 提供独立的 CLI 和 Skill，可打开 Obsidian 界面并加载兼容的库内插件。在 macOS 或 Linux 上先运行 `npm install -g @life-os/obsidian-web`，再运行 `obsidian-web setup`，需要 Node.js 22.16 或更高版本。Aino Web 通过 LifeOS CLI 提供 Aino 的编辑器、日历和知识库视图。搜索、记录和复盘可以直接在对话中完成。

Aino Web 需要 Node.js 24+ 和 LifeOS CLI 0.1.9 或更新版本。
[客户端接入指南](https://aino.md/zh/guide/ai/lifeos-clients)提供可直接复制的安装提示词，
以及各客户端实际支持的打开方式。

## 能力

- 读取真实设置、搜索笔记、随手记录、管理任务，并按照用户自己的模板创建日记、周记、月记、季记和年记。
- 用本周完成的任务、未完成事项、周记内容和近期变动文件生成有来源依据的周复盘，不再用截止日期猜测完成情况。
- 从空文件夹搭建知识库，或接管已有 Markdown 文件夹；可选择 Memos、IPO / 纯主题模式、GTD 或 PARA，并在写入前预览全部变更。
- 在不同 LifeOS 模板之间分批、可恢复地迁移，同时保留自定义设置、链接、附件和用户编写的规则。
- 通过隐藏的同名元数据文件，为 PDF、图片、音视频、Office 文档等非 Markdown 附件添加标签和属性。
- 维护主题级 `.AI.md` LifeOS AI Wiki，并为项目、领域、资源等主题生成同目录、同名的独立 HTML Dashboard。
- 搭建知识库时创建 `AGENTS.md`、`SOUL.md` 和 `STYLE.md`；`MEMORY.md` 是可选的，只有用户明确要求 Agent 记住某件事时才创建或修改。
- 在 Aino Mobile 中使用需要确认的原生工具，不要求用户安装 Node.js 或执行 shell 命令。

## 安装

把完整的六个 Skill 安装到当前 LifeOS Vault：

```bash
npx -y @life-os/cli@latest skill install
```

安装扁平的 GitHub Skill 包：

```bash
npx skills add quanru/lifeos-skill
```

在 Codex 项目内安装：

```bash
npx skills add quanru/lifeos-skill -a codex
```

## 试一试

直接用自然语言告诉 Agent：

```text
我今天有哪些 LifeOS 任务？
```

```text
根据本周完成的任务和最近修改的笔记，帮我做一次周复盘。
```

```text
帮我搭建或接管这个知识库。先展示计划，不要立即写入。
```

```text
给 Assets/合同.pdf 添加 #合同 标签，并把状态设为“已签署”。
```

```text
在季度规划项目笔记旁边生成一个 HTML Dashboard。
```

## 更新

使用 LifeOS CLI 检查并原子更新全部六个 Skill：

```bash
npx -y @life-os/cli skill status
npx -y @life-os/cli skill install
```

更新前会按 Skill 备份被本地修改过的受管文件；旧版单 Skill 安装会自动迁移，
过时的受管文件会在备份后清理，也不会把更高版本的 Bundle 降级。

## 要求

- 一个包含 Markdown 笔记的本地文件夹，或一个准备初始化的空文件夹
- CLI Agent 需要 Node.js 18+
- 通过 Aino Mobile 原生工具运行时不需要 Node.js

## 安全边界

搭建和迁移都会先检查、再预览。只有用户明确确认，并通过路径边界、重名、Markdown
链接、Wikilink 和附件引用检查后才会移动文件。除非其它工具实际提取了内容，否则
Skill 不会声称已经理解二进制附件正文。

## 许可证

MIT
