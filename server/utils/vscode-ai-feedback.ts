import { createHash, randomUUID } from 'node:crypto'
import { readFile, rename, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import bundledBatch from '../../vscode-ai-feedback-batch.json'
import {
  analysisResponseSchema,
  assertAnalysisMatchesRecords,
  feedbackBatchSchema,
  type AnalysisResponse,
  type FeedbackBatch,
  type FeedbackRecord,
  type RecordAnalysis,
} from '../../shared/vscode-ai-feedback'

const batchPath = () => resolve(process.cwd(), 'vscode-ai-feedback-batch.json')
const model = 'openai/gpt-6.1-sol'

export class FeedbackDataError extends Error {
  constructor(readonly code: string) {
    super(code)
    this.name = 'FeedbackDataError'
  }
}

export class OpenRouterError extends Error {
  constructor(readonly code: string) {
    super(code)
    this.name = 'OpenRouterError'
  }
}

export async function readFeedbackBatch(path = batchPath()): Promise<FeedbackBatch> {
  let value: unknown
  let text: string | undefined
  try {
    text = await readFile(path, 'utf8')
  } catch {
    // Vercel bundles imported assets but does not guarantee that a dynamically
    // resolved project-root file is present beside the server function.
    // Keep local-file precedence, then use the verified batch embedded at build time.
    if (path !== batchPath()) value = undefined
    else value = bundledBatch
    if (value === undefined) throw new FeedbackDataError('FEEDBACK_BATCH_MISSING')
  }
  if (text !== undefined) {
    try {
      value = JSON.parse(text)
    } catch {
      throw new FeedbackDataError('INVALID_BATCH_JSON')
    }
  }
  const parsed = feedbackBatchSchema.safeParse(value)
  if (!parsed.success) throw new FeedbackDataError('INVALID_BATCH')
  return parsed.data
}

function analysisInput(record: FeedbackRecord) {
  return {
    record_id: record.record_id,
    feature: record.feature,
    feedback_type: record.feedback_type,
    title: record.title,
    excerpt: record.excerpt,
    summary_zh: record.summary_zh,
    environment: record.environment,
  }
}

export function feedbackBatchFingerprint(records: FeedbackRecord[]): string {
  const canonicalRecords = [...records].sort((a, b) => a.record_id.localeCompare(b.record_id)).map(analysisInput)
  return createHash('sha256').update(JSON.stringify(canonicalRecords)).digest('hex')
}

function isCached(batch: FeedbackBatch): boolean {
  return batch.analysis_run?.status === 'complete'
    && batch.analysis_run.input_digest === feedbackBatchFingerprint(batch.records)
}

function extractJson(content: string): string {
  const trimmed = content.trim()
  const fenced = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i)
  return fenced?.[1] ?? trimmed
}

export function parseOpenRouterAnalysis(content: string, records: FeedbackRecord[]): AnalysisResponse {
  let json: unknown
  try {
    json = JSON.parse(extractJson(content))
  } catch {
    throw new OpenRouterError('INVALID_MODEL_OUTPUT')
  }
  const parsed = analysisResponseSchema.safeParse(json)
  if (!parsed.success) throw new OpenRouterError('INVALID_MODEL_OUTPUT')
  try {
    assertAnalysisMatchesRecords(parsed.data.analyses, records)
  } catch {
    throw new OpenRouterError('INVALID_MODEL_OUTPUT')
  }
  return parsed.data
}

export function mergeAnalysis(batch: FeedbackBatch, analyses: RecordAnalysis[], analyzedAt: string): FeedbackBatch {
  assertAnalysisMatchesRecords(analyses, batch.records)
  const byId = new Map(analyses.map(analysis => [analysis.record_id, analysis]))
  const records: FeedbackRecord[] = batch.records.map((record) => {
    const analysis = byId.get(record.record_id)
    if (!analysis) throw new OpenRouterError('INVALID_MODEL_OUTPUT')
    return {
      ...record,
      sentiment: analysis.sentiment,
      emotion: analysis.emotion,
      emotions: analysis.emotion === 'none' ? [] : [analysis.emotion],
      sentiment_evidence: analysis.evidence,
      barrier_severity: analysis.barrier_severity,
      summary_zh: analysis.summary_zh,
      confidence: analysis.confidence,
      analysis_status: analysis.confidence === 'low' ? 'needs_review' : 'complete',
    }
  })
  return {
    ...batch,
    records,
    analysis_run: {
      status: 'complete',
      model,
      analyzed_at: analyzedAt,
      error_code: null,
      record_ids: records.map(record => record.record_id).sort(),
      input_digest: feedbackBatchFingerprint(records),
    },
  } as FeedbackBatch
}

async function saveBatchAtomically(batch: FeedbackBatch, path: string): Promise<void> {
  const tempPath = `${path}.${process.pid}.${randomUUID()}.tmp`
  try {
    await writeFile(tempPath, `${JSON.stringify(batch, null, 2)}\n`, { encoding: 'utf8', flag: 'wx', mode: 0o600 })
    await rename(tempPath, path)
  } catch {
    await rm(tempPath, { force: true }).catch(() => undefined)
    throw new FeedbackDataError('FEEDBACK_BATCH_WRITE_FAILED')
  }
}

async function requestAnalysis(
  records: FeedbackRecord[],
  apiKey: string,
  fetcher: typeof fetch,
  timeoutMs: number,
): Promise<AnalysisResponse> {
  const requestRecords = records.map(analysisInput)
  let response: Response
  try {
    response = await fetcher('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: 'system',
            content: [
              'Classify the author’s sentiment toward the VS Code AI experience only.',
              'Keep sentiment distinct from feedback type and barrier severity.',
              'Use exactly the supplied record IDs and return exactly one analysis per ID.',
              'Return only JSON: {"analyses":[{"record_id":string,"sentiment":"positive|negative|mixed|neutral|unclear","emotion":"frustration|confusion|disappointment|concern|appreciation|excitement|relief|none","barrier_severity":"blocking|workaround|friction|none|unknown","evidence":string,"summary_zh":string,"confidence":"high|medium|low"}]}',
              'A feature request is not automatically negative; a question without expressed opinion is neutral.',
              'Do not infer from a title alone when evidence is insufficient: use unclear and low confidence.',
              'Do not claim a reported bug is verified. Use concise evidence grounded in the supplied text.',
            ].join(' '),
          },
          { role: 'user', content: JSON.stringify(requestRecords) },
        ],
      }),
      signal: AbortSignal.timeout(timeoutMs),
    })
  } catch (error) {
    if (error instanceof DOMException && error.name === 'TimeoutError') throw new OpenRouterError('OPENROUTER_TIMEOUT')
    throw new OpenRouterError('OPENROUTER_UPSTREAM_ERROR')
  }
  if (!response.ok) {
    if (response.status === 401) throw new OpenRouterError('OPENROUTER_UNAUTHORIZED')
    if (response.status === 402) throw new OpenRouterError('OPENROUTER_CREDITS_REQUIRED')
    if (response.status === 403) throw new OpenRouterError('OPENROUTER_ACCESS_BLOCKED')
    if (response.status === 429) throw new OpenRouterError('OPENROUTER_RATE_LIMITED')
    throw new OpenRouterError('OPENROUTER_UPSTREAM_ERROR')
  }
  let content: unknown
  try {
    const body = await response.json() as { choices?: Array<{ message?: { content?: unknown } }> }
    content = body.choices?.[0]?.message?.content
  } catch {
    throw new OpenRouterError('INVALID_MODEL_OUTPUT')
  }
  if (typeof content !== 'string') throw new OpenRouterError('INVALID_MODEL_OUTPUT')
  return parseOpenRouterAnalysis(content, records)
}

let analysisLock: Promise<{ batch: FeedbackBatch; reused: boolean }> | undefined

export function ensureFeedbackAnalyzed(options: {
  path?: string
  apiKey?: string
  fetcher?: typeof fetch
  now?: () => Date
  timeoutMs?: number
} = {}): Promise<{ batch: FeedbackBatch; reused: boolean }> {
  if (analysisLock) return analysisLock
  analysisLock = (async () => {
    const path = options.path ?? batchPath()
    const batch = await readFeedbackBatch(path)
    if (isCached(batch)) return { batch, reused: true }
    const apiKey = options.apiKey ?? process.env.OPENROUTER_API_KEY
    if (!apiKey) throw new OpenRouterError('OPENROUTER_KEY_MISSING')
    const analyses = await requestAnalysis(batch.records, apiKey, options.fetcher ?? fetch, options.timeoutMs ?? 60_000)
    const nextBatch = mergeAnalysis(batch, analyses.analyses, (options.now?.() ?? new Date()).toISOString())
    await saveBatchAtomically(nextBatch, path)
    return { batch: nextBatch, reused: false }
  })().finally(() => {
    analysisLock = undefined
  })
  return analysisLock
}

export function feedbackErrorCode(error: unknown): string {
  if (error instanceof FeedbackDataError || error instanceof OpenRouterError) return error.code
  return 'FEEDBACK_ANALYSIS_FAILED'
}
