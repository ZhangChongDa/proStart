import { z } from 'zod'

export const sentimentSchema = z.enum(['positive', 'negative', 'mixed', 'neutral', 'unclear'])
export const emotionSchema = z.enum([
  'frustration',
  'confusion',
  'disappointment',
  'concern',
  'appreciation',
  'excitement',
  'relief',
  'none',
])
export const confidenceSchema = z.enum(['high', 'medium', 'low'])
export const barrierSeveritySchema = z.enum(['blocking', 'workaround', 'friction', 'none', 'unknown'])

export const sourceRunSchema = z.object({
  source: z.enum(['github', 'stack_overflow']),
  status: z.enum(['success', 'partial', 'failed', 'not_run']),
  cli_name: z.string().nullable(),
  cli_version: z.string().nullable(),
  command_template: z.string(),
  query_summary: z.string(),
  window_start: z.string(),
  window_end: z.string(),
  started_at: z.string(),
  finished_at: z.string().nullable(),
  pages_read: z.number().int().min(0),
  items_seen: z.number().int().min(0),
  items_included: z.number().int().min(0),
  items_excluded: z.number().int().min(0),
  excluded_reason_counts: z.record(z.string(), z.number().int().min(0)),
  error_code: z.string().nullable(),
  error_message: z.string().nullable(),
}).passthrough()

export const feedbackRecordSchema = z.object({
  record_id: z.string().min(1),
  source: z.enum(['github', 'stack_overflow']),
  external_id: z.string().min(1),
  url: z.string().url(),
  title: z.string().min(1),
  published_at: z.string().min(1),
  retrieved_at: z.string().min(1),
  product: z.literal('vscode_ai'),
  feature: z.enum([
    'inline_completions', 'next_edit_suggestions', 'chat_ask', 'inline_quick_chat', 'plan',
    'agent', 'workspace_context', 'debug_test', 'review_undo', 'customization_mcp',
    'cross_feature', 'unknown',
  ]),
  feedback_type: z.enum([
    'bug_or_regression', 'feature_request', 'usage_question', 'praise_or_value',
    'comparison', 'discussion', 'other',
  ]),
  sentiment: sentimentSchema,
  emotion: emotionSchema,
  emotions: z.array(emotionSchema).optional(),
  sentiment_evidence: z.string(),
  barrier_severity: barrierSeveritySchema,
  excerpt: z.string(),
  summary_zh: z.string(),
  confidence: confidenceSchema,
  environment: z.union([z.record(z.string(), z.unknown()), z.string()]),
  duplicate_group_id: z.string().nullable(),
  review_status: z.enum(['unreviewed', 'reviewed']),
  analysis_status: z.enum(['pending', 'complete', 'needs_review']).optional(),
}).passthrough()

export const analysisRunSchema = z.object({
  status: z.enum(['complete', 'failed']),
  model: z.string(),
  analyzed_at: z.string().nullable(),
  error_code: z.string().nullable(),
}).passthrough()

export const feedbackBatchSchema = z.object({
  schema_version: z.literal('1.0'),
  batch_id: z.string().min(1),
  generated_at: z.string().min(1),
  window_start: z.string().min(1),
  window_end: z.string().min(1),
  collection_limit_per_source: z.number().int().positive(),
  sources: z.array(sourceRunSchema).min(1),
  records: z.array(feedbackRecordSchema).max(15),
  collection_notes: z.record(z.string(), z.unknown()).optional(),
  analysis_run: analysisRunSchema.optional(),
}).passthrough().superRefine((batch, context) => {
  const seen = new Set<string>()
  batch.records.forEach((record, index) => {
    if (seen.has(record.record_id)) {
      context.addIssue({ code: 'custom', path: ['records', index, 'record_id'], message: 'DUPLICATE_RECORD_ID' })
    }
    seen.add(record.record_id)
  })
})

export const recordAnalysisSchema = z.object({
  record_id: z.string().min(1),
  sentiment: sentimentSchema,
  emotion: emotionSchema,
  barrier_severity: barrierSeveritySchema,
  evidence: z.string().trim().min(1).max(240),
  summary_zh: z.string().trim().min(1).max(400),
  confidence: confidenceSchema,
})

export const analysisResponseSchema = z.object({
  analyses: z.array(recordAnalysisSchema).min(1).max(15),
})

export type FeedbackBatch = z.infer<typeof feedbackBatchSchema>
export type FeedbackRecord = z.infer<typeof feedbackRecordSchema>
export type RecordAnalysis = z.infer<typeof recordAnalysisSchema>
export type AnalysisResponse = z.infer<typeof analysisResponseSchema>

export function assertAnalysisMatchesRecords(analyses: RecordAnalysis[], records: FeedbackRecord[]): void {
  const recordIds = records.map(record => record.record_id)
  const analysisIds = analyses.map(analysis => analysis.record_id)
  if (new Set(analysisIds).size !== analysisIds.length) throw new Error('MODEL_DUPLICATE_RECORD_ID')
  if (recordIds.length !== analysisIds.length || recordIds.some(id => !analysisIds.includes(id))) {
    throw new Error('MODEL_RECORD_ID_MISMATCH')
  }
}
