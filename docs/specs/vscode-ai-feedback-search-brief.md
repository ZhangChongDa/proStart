# VS Code AI 用户反馈搜索任务单

> **用途**：将本任务单完整发送给负责搜索的 Agent。请它使用获准的 CLI 搜索公开反馈，并按指定格式返回结果，供 VS Code AI 社群反馈 Dashboard 使用。

## 任务目标

请搜索并整理最近 30 天内，开发者对 **Visual Studio Code（VS Code）AI 功能**的公开用户反馈。目标是帮助 VS Code 产品团队发现具体体验问题、用户认可的价值和待调查的需求，并回到原帖核验。

这不是使用率调查。帖子数量只代表本次搜到的公开讨论样本，不能代表全体用户、功能使用率、真实缺陷率或满意度。

## 搜索来源与方式

优先搜索以下两个来源：

1. **GitHub**：`microsoft/vscode` 仓库的 Issues；也可查看与 VS Code AI 直接相关的公开讨论。排除 Pull Request、机器人公告、重复项和非 VS Code AI 内容。
2. **Stack Overflow**：VS Code / VS Code Copilot / VS Code Agent 相关问题。排除 Microsoft 365 Copilot 等其他产品，以及与 VS Code AI 无关的结果。

使用搜索环境中已获准的 CLI。不要在结果中声称运行过未实际执行的命令；不要附带访问令牌、Cookie 或其他凭证。若某来源无法访问或没有符合条件的结果，请如实报告，不要用虚构或合成数据补足。

## 话题范围

搜索以下 VS Code AI 功能。可用功能名、常见别名和相关体验词扩展检索：

1. **Inline completions**：行内代码补全、ghost text。
2. **Next edit suggestions**：下一处编辑建议。
3. **Chat / Ask**：代码问答、代码解释。
4. **Inline Chat / Quick Chat**：选中代码修改、快速聊天。
5. **Plan**：任务规划、先分析后执行。
6. **Agent**：Agent mode、自动多步任务、文件编辑、工具或终端调用。
7. **Workspace context**：工作区搜索、文件/符号上下文、上下文引用。
8. **Debug / Test assistance**：调试、生成测试、运行测试和修复失败。
9. **Review / Undo**：查看差异、接受/撤销修改、恢复检查点。
10. **Customization / MCP**：自定义指令、Agent、工具连接、MCP servers。

横跨多个功能的反馈可以归为 `cross_feature`。不确定具体功能时标为 `unknown`，不要猜。

## 数量与取样

- **最多交付 15 条反馈记录（总数，不是每个来源各 15 条）**。
- 尽量同时覆盖 GitHub 和 Stack Overflow；不要求为了来源配额牺牲相关性或真实性。
- 优先选择有具体使用场景、清楚描述体验、包含复现/环境信息，或明确表达价值和需求的反馈。
- 相同作者或不同来源重复讨论同一个问题时，保留最有信息量的原帖；其余记录可作为重复/相关链接列在该条备注中，不重复计入 15 条。
- 不要只收集负面问题。尽可能纳入明确的正向体验；若 30 天内没有找到可信正向反馈，写明“本次样本未找到”，不要扩展时间范围来补数量。
- 若合格结果少于 15 条，交付实际数量并说明搜索范围和不足原因。

## 每条反馈必须提供的字段

请使用下面的字段名，便于后续直接整理进 Dashboard：

| 字段 | 填写要求 |
| --- | --- |
| `record_id` | 唯一编号，例如 `github:342011` 或 Stack Overflow 问题 ID |
| `source` | `github` 或 `stack_overflow` |
| `url` | 可打开的原帖完整链接 |
| `published_at` | 原帖发布时间，格式 `YYYY-MM-DD`；无法确认写 `unknown` |
| `feature` | 上述 10 项之一；跨功能写 `cross_feature`；无法判断写 `unknown` |
| `feedback_type` | `bug_or_regression`、`feature_request`、`usage_question`、`praise_or_value`、`comparison`、`discussion`、`other` 之一 |
| `sentiment` | `positive`、`negative`、`mixed`、`neutral`、`unclear` 之一 |
| `emotion` | 可选具体情绪，如 `frustration`、`confusion`、`disappointment`、`concern`、`appreciation`、`excitement`、`relief`；没有明确情绪写 `none` |
| `barrier_severity` | `blocking`、`workaround`、`friction`、`none`、`unknown` 之一 |
| `title` | 原帖标题，保留原语言 |
| `evidence_excerpt` | 一段支持分类判断的短摘录，最多 300 个字符；保留原语言，避免复制无关内容或个人信息 |
| `summary_zh` | 用简体中文概括用户遇到的问题或认可的价值，不加入原文没有的推测 |
| `environment` | 原帖明确提供的 VS Code 版本、OS、模型、语言/扩展等；未提供写 `unknown` |
| `classification_reason` | 简短说明为何归入该功能、反馈类型和情绪；必须能由原帖支持 |
| `confidence` | `high`、`medium`、`low`；依据是分类证据清晰度，不是问题影响大小 |
| `duplicate_or_related` | 若与其他结果明显重复/相关，列出对应 `record_id`；否则为空 |

### 单条记录格式示例

以下仅演示格式，不计入搜索结果，也不能冒充本次新采集记录：

```json
{
  "record_id": "github:342011",
  "source": "github",
  "url": "https://github.com/microsoft/vscode/issues/342011",
  "published_at": "2026-10-16",
  "feature": "agent",
  "feedback_type": "bug_or_regression",
  "sentiment": "negative",
  "emotion": "frustration",
  "barrier_severity": "blocking",
  "title": "Copilot receives Ask-mode instructions while VS Code shows Agent mode",
  "evidence_excerpt": "界面选择 Agent mode，但会话指令却表明它处于 Ask mode，导致 Agent 拒绝修改文件。",
  "summary_zh": "用户报告界面显示 Agent 模式，但实际行为像 Ask 模式，无法执行文件修改。",
  "environment": "VS Code 1.142.0；Windows；远程 WSL2",
  "classification_reason": "用户明确报告模式不一致并因此无法继续执行任务，属于 Agent 工作流阻断和负向体验。",
  "confidence": "high",
  "duplicate_or_related": []
}
```

## 情绪标注规则

主情绪必须且只能选一个，判断对象是用户对 **VS Code AI 功能体验**表达的态度：

- `positive`：明确表示满意、感谢、认可或获得价值。
- `negative`：明确表示不满、挫折、失望或担忧。
- `mixed`：对同一项体验同时明确表达正向和负向感受。
- `neutral`：只是在问用法、陈述事实或提出建议，没有明显褒贬。
- `unclear`：内容太短、反讽难辨、正文不可读，或无法判断作者态度。

情绪、反馈类型和阻断程度是三件不同的事。例如：

- “请增加某功能” → `feature_request`；如果没有表达不满，情绪标 `neutral`。
- “这个功能很有帮助，但偶尔会卡住” → `mixed`。
- “怎么启用这个功能？” → `usage_question` + `neutral`。
- “任务完全无法继续”描述的是 `barrier_severity=blocking`；只有原文表达不满时才标 `negative`。

不要只凭标题、感叹号或技术问题本身推断情绪。正文缺失或证据不足时用 `unclear`，并降低 `confidence`。

## 返回结果结构

请按以下顺序返回：

1. **搜索范围摘要**：搜索日期范围、实际使用的来源、使用的 CLI 名称/版本，以及实际执行的查询词或查询意图。命令中须移除凭证。
2. **覆盖情况**：每个来源检查了多少结果、纳入多少条、主要排除原因；来源失败或限制也要说明。
3. **反馈记录**：最多 15 条，按“报告阻断程度 → 跨来源/重复佐证 → 发布时间新近程度”排序；每条包含上表字段。
4. **主题汇总**：列出最多 5 个主要主题。每个主题给出涉及的 `record_id`、相关功能、问题/价值摘要、情绪构成和是否跨来源。不要仅凭小样本写“最常见”或推断全体用户比例。
5. **正向价值**：单独列出用户明确认可的体验及对应 `record_id`；若没有，明确说明本次没有找到。
6. **不确定项**：列出低信心分类、无法读取的正文、可能重复项及仍需团队核验的问题。

## 交付前检查

- 总记录不超过 15 条，所有记录都能打开原帖。
- 时间在最近 30 天内；超出范围的结果不得混进主样本。
- 每条记录都与 VS Code AI 有关；其他 Copilot 产品内容已排除。
- 所有摘要、情绪和严重程度都能从原文找到依据。
- 明确区分“帖子表达的体验”与“已证实的产品缺陷”。
- 不汇报 DAU、使用率、任务成功率或全体满意度等本次社群样本无法证明的数据。
