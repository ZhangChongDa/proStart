# VS Code AI 社群反馈数据交接格式

本文件提供给负责用 CLI 拉取社区公开反馈的 Agent。它规定交付文件和人工标注口径，不指定或虚构某个平台 CLI 命令。采集 Agent 应使用环境已授权、项目方允许的 CLI；将真实执行的命令模板、CLI 名称/版本和返回状态记入清单。不得提交访问令牌、登录 Cookie 或其他凭证。

## 一、交付文件

交付一个 UTF-8 JSON 文件：`vscode-ai-feedback-batch.json`。限 30 天范围、所有来源合计最多 15 条符合条件的记录；实际不足时如实交付，不补造、不从标题猜正文。

`records` 是原始记录的唯一事实来源。Dashboard 聚合数由这组记录计算；不要手工填一份与 records 不一致的总数。

## 二、JSON 结构

```ts
type SourceName = 'github' | 'stack_overflow'
type SourceStatus = 'success' | 'partial' | 'failed' | 'not_run'
type FeatureId =
  | 'inline_completions'
  | 'next_edit_suggestions'
  | 'chat_ask'
  | 'inline_quick_chat'
  | 'plan'
  | 'agent'
  | 'workspace_context'
  | 'debug_test'
  | 'review_undo'
  | 'customization_mcp'
  | 'cross_feature'
  | 'unknown'
type FeedbackType =
  | 'bug_or_regression'
  | 'feature_request'
  | 'usage_question'
  | 'praise_or_value'
  | 'comparison'
  | 'discussion'
  | 'other'
type Sentiment = 'positive' | 'negative' | 'mixed' | 'neutral' | 'unclear'
type Emotion =
  | 'frustration'
  | 'confusion'
  | 'disappointment'
  | 'concern'
  | 'appreciation'
  | 'excitement'
  | 'relief'
  | 'none'
type BarrierSeverity = 'blocking' | 'workaround' | 'friction' | 'none' | 'unknown'
type Confidence = 'high' | 'medium' | 'low'

interface SourceRun {
  source: SourceName
  status: SourceStatus
  cli_name: string
  cli_version: string | null
  command_template: string // redact credentials and private arguments
  query_summary: string
  window_start: string // YYYY-MM-DD
  window_end: string // YYYY-MM-DD
  started_at: string // ISO 8601 UTC
  finished_at: string // ISO 8601 UTC or null if run did not finish
  pages_read: number
  items_seen: number
  items_included: number
  items_excluded: number
  excluded_reason_counts: Record<string, number>
  error_code: string | null
  error_message: string | null // short, safe to share; no token or private path
}

interface FeedbackRecord {
  record_id: string // deterministic: `${source}:${external_id}`
  source: SourceName
  external_id: string
  url: string
  title: string
  published_at: string // ISO 8601 UTC
  retrieved_at: string // ISO 8601 UTC
  product: 'vscode_ai'
  feature: FeatureId
  feedback_type: FeedbackType
  sentiment: Sentiment
  emotions: Emotion[] // [] when no clear specific emotion; never infer from punctuation alone
  sentiment_evidence: string // short text supporting sentiment, max 240 chars
  sentiment_confidence: Confidence
  barrier_severity: BarrierSeverity
  excerpt: string // short evidence excerpt, max 500 chars; omit author handles and unrelated personal data
  environment: {
    vscode_version?: string
    operating_system?: string
    model?: string
    extension_or_language?: string
  }
  duplicate_group_id: string | null // only assign when records clearly describe the same issue
  review_status: 'unreviewed' | 'reviewed'
}

interface FeedbackBatch {
  schema_version: '1.0'
  batch_id: string
  generated_at: string // ISO 8601 UTC
  window_start: string
  window_end: string
  collection_limit_per_source: number
  sources: SourceRun[]
  records: FeedbackRecord[]
}
```

## 三、示例记录

以下是**格式示例**，内容摘自本轮已核验的公开 GitHub Issue，不代表本批次实际采集结果：

```json
{
  "record_id": "github:342011",
  "source": "github",
  "external_id": "342011",
  "url": "https://github.com/microsoft/vscode/issues/342011",
  "title": "Copilot receives Ask-mode instructions while VS Code shows Agent mode",
  "published_at": "2026-10-16T10:43:11Z",
  "retrieved_at": "2026-12-29T00:00:00Z",
  "product": "vscode_ai",
  "feature": "agent",
  "feedback_type": "bug_or_regression",
  "sentiment": "negative",
  "emotions": ["frustration"],
  "sentiment_evidence": "用户描述界面显示 Agent mode，但模型收到 Ask mode 指令并拒绝修改文件。",
  "sentiment_confidence": "high",
  "barrier_severity": "blocking",
  "excerpt": "I selected Agent mode in VS Code ... The session instructions visible to the assistant identified its mode as Ask.",
  "environment": {
    "vscode_version": "1.142.0",
    "operating_system": "Windows; remote WSL2"
  },
  "duplicate_group_id": null,
  "review_status": "unreviewed"
}
```

批次封套中必须把示例记录替换为本次真实 CLI 结果。例子里的 `retrieved_at` 仅演示格式。

## 四、情绪分类：5 种主类别

情绪描述的是**作者对 VS Code AI 功能体验表达出的态度**，不是帖子类型、问题严重程度，也不是分析者认为产品应该如何。

| 分类 | 含义 | 判断例子 |
| --- | --- | --- |
| `positive` 正向 | 明确表达满意、感谢、认可或价值 | “Agent saved me hours; the diff review made it safe to use.” |
| `negative` 负向 | 明确表达不满、挫折、失望或担忧 | “Agent mode is shown, but it refuses to edit because it behaves like Ask mode.” |
| `mixed` 混合 | 同一条反馈对同一功能同时表达明确的正向和负向体验 | “The suggestions are useful, but they interrupt IntelliSense constantly.” |
| `neutral` 中性 | 只有事实描述、询问或建议，没有明确褒贬 | “How do I configure inline suggestions for this language?” |
| `unclear` 不明确 | 内容太短、反讽/语境不明，无法可靠判断态度 | “Interesting…” 或只有标题无法读取正文 |

不要把“功能请求”自动标成负向。比如“Can you add X?” 如果没有不满表述，应是 `feedback_type=feature_request`、`sentiment=neutral`。一句话里先抱怨再提功能请求，类型可以是 `feature_request`，情绪按实际语气标 `negative`。如果既称赞又抱怨，标 `mixed`。

### 标注流程

1. **确定目标**：只评估帖子作者对 VS Code AI 功能/体验的态度。对 VS Code 本体、价格或其他产品的情绪不能误记到 AI 功能。
2. **先读正文与必要上下文**：只看标题不足以判断时标 `unclear`；不能凭评论标题猜作者态度。
3. **给一个主情绪**：每条记录必须且只能选一个主类别。跨多个功能时选主诉求对应的功能；无法确定用 `cross_feature` 或 `unknown`。
4. **记录证据**：`sentiment_evidence` 写简短理由或原文要点，不超过 240 字符；不只写“语气负面”。
5. **选信心**：`high` = 明确直述；`medium` = 需要上下文但有合理依据；`low` = 语义、反讽或目标对象不清。低信心一般配 `unclear`，例外要在 evidence 解释。
6. **可选标次级情绪**：从 `emotions` 选择 0–2 个明确情绪。不要把普通技术描述推成情绪；纯提问通常为空数组。
7. **单独判阻断程度**：`blocking` = 核心任务无法继续；`workaround` = 可以靠明显绕路或关闭功能继续；`friction` = 有干扰/额外操作但任务能完成；`none` = 明确没有阻断；`unknown` = 原文不足。它不是情绪强度。

## 五、其他分类规则

- `feedback_type` 说明帖子在做什么；`sentiment` 说明态度；两者必须分开标注。
- `feature` 选最具体的一项，跨功能问题使用 `cross_feature`；不能确认则 `unknown`。
- 只纳入与 VS Code AI 相关的内容。Copilot 搜索结果若实际讨论 Microsoft 365 Copilot 等产品，记入排除统计，不加入 `records`。
- GitHub PR 不算 Issue 反馈；排除机器人、纯公告、无关结果和不可读正文。重复记录保留各自原始来源，只有内容明确指向同一问题时才设置共同 `duplicate_group_id`。
- `published_at` 取帖子创建时间，不用更新时间替代。时间统一 UTC ISO 8601；缺失或无法解析的记录排除并统计原因。
- 不收集作者用户名、头像、邮箱、个人主页或推测出的身份/地域。保留原帖公开 URL；`excerpt` 只留理解问题所需的短句，并去掉无关个人信息。
- 采集结果要可追溯：每个来源都必须有 `SourceRun`，包括失败来源；失败返回空 records 时仍需保留错误和覆盖范围。

## 六、Dashboard 聚合口径

Dashboard 从 `records` 计算：

- 总反馈数：过滤和去重前后的规则须固定；建议主数字按原始记录数，另显示可能重复组数，不直接删掉跨来源原文。
- 情绪占比：默认分母只含 `positive / negative / mixed / neutral`；`unclear` 单独显示，不能算进负向。
- 负向占比：`negative` 条数 ÷ 明确情绪记录数。不要把 `mixed` 自动算为负向；如需“含负向体验”指标，应单独定义为 `negative + mixed` 并改名。
- 主题数：按归一化后的 `feature + feedback_type` 组合或后续人工主题 ID 计算；不能直接把情绪类别叫产品主题。
- 排序：报告的阻断程度 → 独立帖子数/跨来源佐证 → 近期变化；所有数量标注为“本次采集样本”。低信心标签和单来源主题要有提示。
- 趋势：按 `published_at` 统计；数据不足、查询上限或来源失败时显示覆盖差异，不展示误导性的增长百分比。
