# 技术开发与验收规约：VS Code AI 社群反馈 Dashboard

## 0. 工作卡

- **关联 PRD**：`docs/prd/changes/CR-001_vscode-ai-feedback-dashboard.md`
- **基线**：`main`；既有首页为假日快照页面，允许本功能替换首页演示内容；不得修改假日 API/Schema。
- **交付目标**：`VALIDATED_LOCAL`
- **UI**：Operate；沿用 `DESIGN.md`、Tailwind 4、现有 shadcn-vue 与 Lucide。
- **用户决策**：页面首屏加载后自动分类；模型结果持久化到本地批次 JSON；读取项目根目录 `vscode-ai-feedback-batch.json`；单批最多 15 条。
- **模型**：OpenRouter Chat Completions，固定 `openai/gpt-6.1-sol`；私密环境变量 `OPENROUTER_API_KEY`。
- **不在范围**：社区 API/网页抓取、Survey、Supabase/Prisma 新表、身份信息、自动轮询社区、写入 GitHub/Stack Overflow。

## 1. 链路与文件边界

`repo/vscode-ai-feedback-batch.json → GET /api/feedback → Nuxt 首页 → 首次挂载 POST /api/feedback/analyze → OpenRouter GPT-6.1 Sol → Zod 验证 → 原子替换批次 JSON → 返回结果 → 页面刷新 GET 恢复`

- `[修改]` `app/pages/index.vue`：Dashboard 与筛选、详情、自动分析状态。
- `[修改]` `app/app.vue`：首个 body 内容放简短 HTML direction contract。
- `[修改]` `docs/prd/changes/CR-001_vscode-ai-feedback-dashboard.md`、`docs/progress/vscode-ai-feedback-dashboard_PROGRESS.md`。
- `[修改]` `docs/specs/vscode-ai-feedback-dashboard_TECH_SPEC.md`。
- `[新建]` `shared/vscode-ai-feedback.ts`：输入/输出 Zod schemas 与类型。
- `[新建]` `server/utils/vscode-ai-feedback.ts`：读取、结构验证、原子写入、OpenRouter 调用和响应解析。
- `[新建]` `server/api/feedback.get.ts`、`server/api/feedback/analyze.post.ts`。
- `[新建]` `tests/fixtures/vscode-ai-feedback/`：模型正常/畸形/缺项负向样本；不得复制真实数据到测试夹具。
- 唯一可更新的真实样本文件为用户提供的 repo 根目录 `vscode-ai-feedback-batch.json`。API 只写入模型分析字段，不重写来源/原文。

## 2. 精确数据契约

既有 batch 外层保留字段与每条 record 保留来源字段；以下为运行时扩展字段：

```ts
export const sentimentSchema = z.enum(['positive', 'negative', 'mixed', 'neutral', 'unclear'])
export const emotionSchema = z.enum([
  'frustration', 'confusion', 'disappointment', 'concern',
  'appreciation', 'excitement', 'relief', 'none',
])
export const confidenceSchema = z.enum(['high', 'medium', 'low'])
export const barrierSeveritySchema = z.enum(['blocking', 'workaround', 'friction', 'none', 'unknown'])

export const recordAnalysisSchema = z.object({
  record_id: z.string().min(1),
  sentiment: sentimentSchema,
  emotion: emotionSchema,
  barrier_severity: barrierSeveritySchema,
  evidence: z.string().min(1).max(240),
  summary_zh: z.string().min(1).max(400),
  confidence: confidenceSchema,
})
export const analysisResponseSchema = z.object({
  analyses: z.array(recordAnalysisSchema).max(15),
})
```

- Model response must contain exactly one analysis per input record, same unique `record_id` set; reject duplicate, unknown, and missing IDs.
- Persist at batch root: `analysis_run: { status: 'complete' | 'failed', model: string, analyzed_at: ISO8601 | null, error_code: string | null, input_digest: string, record_ids: string[] }`.
- Persist on each record: `sentiment`, `emotion`, `barrier_severity`, `sentiment_evidence`, `summary_zh`, `confidence`, `analysis_status: 'complete' | 'needs_review'`.
- `feature`, `feedback_type`, `source`, external IDs, URLs, evidence excerpt, dates, environment, and collection notes are immutable under analysis.
- Model classifications with `confidence='low'` become `analysis_status='needs_review'`. Other valid classifications become `complete`.
- The app computes all metrics from the saved records; do not accept model-generated totals or charts.

## 3. API contracts

### `GET /api/feedback`

Returns the verified batch. `Cache-Control: no-store`. Validates schema version, source metadata, 0–15 records, unique `record_id`, allowed source values, and required evidence/URL/date fields. Invalid batch returns `500 INVALID_BATCH`; missing file returns `503 FEEDBACK_BATCH_MISSING`. No write or model call in GET.

### `POST /api/feedback/analyze`

No request body. The server reads the local batch when present, otherwise uses the statically bundled verified batch, and returns saved output without charging if `analysis_run.status === 'complete'` and the SHA-256 digest of the sorted model input records (`record_id`, `feature`, `feedback_type`, `title`, `excerpt`, `summary_zh`, `environment`) matches `analysis_run.input_digest`. Otherwise it sends only `record_id`, `feature`, `feedback_type`, `title`, `excerpt`, `summary_zh`, `environment` to OpenRouter. Do not send URL, author identity, token, or unrelated metadata to the model.

Request:

```http
POST https://openrouter.ai/api/v1/chat/completions
Authorization: Bearer ${OPENROUTER_API_KEY}
Content-Type: application/json
```

```json
{
  "model": "openai/gpt-6.1-sol",
  "messages": [
    { "role": "system", "content": "Classify the author's sentiment toward the VS Code AI experience only. Keep sentiment distinct from feedback type and barrier. Use exactly the supplied IDs. Return only JSON matching {\"analyses\":[{\"record_id\":string,\"sentiment\":\"positive|negative|mixed|neutral|unclear\",\"emotion\":\"frustration|confusion|disappointment|concern|appreciation|excitement|relief|none\",\"barrier_severity\":\"blocking|workaround|friction|none|unknown\",\"evidence\":string,\"summary_zh\":string,\"confidence\":\"high|medium|low\"}]}. Never infer from a title alone when evidence is insufficient; then use unclear/low. Do not claim a reported bug is verified." },
    { "role": "user", "content": "<serialized record payload>" }
  ]
}
```

- Parse `choices[0].message.content` as JSON; allow one outer Markdown JSON fence only. Validate with `analysisResponseSchema`, then check IDs.
- Use `AbortSignal.timeout(60_000)`. No automatic retries on 401/402/403/429/502; return clear error state and leave batch untouched.
- `200` returns `{ batch, reused: boolean }`.
- `400 INVALID_MODEL_OUTPUT`, `503 OPENROUTER_KEY_MISSING`, `502 OPENROUTER_UPSTREAM_ERROR`, `504 OPENROUTER_TIMEOUT`, `500 FEEDBACK_BATCH_WRITE_FAILED`.
- No raw provider response/body or secret is returned to client or logs.
- One in-process promise lock prevents duplicate first-load analysis. Write with temp file in same directory plus `rename`; never partially overwrite source batch. This demo is single local Node process; no multi-instance file-lock guarantee.

## 4. AI classification invariants

- Sentiment: positive / negative / mixed / neutral / unclear. `feature_request` is not automatically negative. A question without expressed opinion is neutral. Mixed requires explicit praise and criticism about the same experience.
- Emotion and barrier are independent. Do not infer frustration from a bug title. Use `none` or `unknown` where evidence is absent.
- Every classification has short evidence; low confidence is visibly marked for review.
- Model output is probabilistic and never establishes that an issue is a confirmed defect.
- On malformed response or provider failure, preserve all original record content/classification and show retryable error. No fallback that invents AI results.

## 5. UI contract

- Header: “VS Code AI feedback” + “15 条公开反馈样本” + GitHub source coverage and Stack Overflow “未采集” status; no whole-user claims.
- Summary: 反馈数、负向占比（negative / explicit non-unclear count）、待复核数、主要功能主题。
- Main view: filterable evidence table/list with feature, type, sentiment, date, concise excerpt, confidence; controls for sentiment, feature, text search.
- Detail view: original title, summary, excerpt, classification evidence, separate feedback type/barrier, environment, and external link.
- First client mount calls the analysis endpoint to validate the batch input digest; unchanged complete results are reused without a paid model request. Show `Loading`, `Ready`, `NeedsReview`, `ProviderError`, and empty/invalid batch states.
- No manual “analyze” requirement, no synthetic records, no direct community API fetch. `375px` / `1440px` layout and keyboard-accessible controls >=44px.
- When file is missing, explain expected path and show empty recovery state. Do not display fake metrics.

## 6. Atomic implementation steps

- **STEP-01 Data contract**: validate user's batch; update max 15 contract; implement shared schema and meaningful validation tests. Commands: `yarn typecheck`, targeted test. Update progress and commit.
- **STEP-02 OpenRouter analysis**: add server GET/POST routes; validate malformed, mismatched ID, timeout/missing-key cases via `tests/fixtures/vscode-ai-feedback/`; call configured model once and persist result to local JSON. Run tests and one real configured model smoke call; redact credentials. Update progress and commit.
- **STEP-03 Dashboard UI**: replace the Hello World home content with responsive evidence-first board; wire actual APIs, filters, detail links, states, keyboard interactions. Run typecheck. Update progress and commit.
- **STEP-04 Full local verification**: check 375px/1440px, run detector once, `yarn typecheck`, `yarn test:holidays`, `yarn build`; verify no API key in client bundle; update progress and commit.

## 7. Test fixtures and acceptance

Fixtures are schema/LLM parser examples only, never app data:
- `valid-analysis.json`: all IDs match and every label is allowed.
- `malformed-analysis.json`: invalid sentiment, duplicate ID, missing ID, extra ID, invalid JSON.
- `provider-error.json`: provider error response shape, no credential.

Acceptance: source batch remains 15 real CLI-collected records; a real OpenRouter run yields 15 validated classifications and persists them; second page load reuses saved classification without another model request; malformed/provider errors preserve the JSON and surface retry; filtered counts match visible records; every row links to its source; absent source coverage stays explicit; browser/client bundle contains no key.
