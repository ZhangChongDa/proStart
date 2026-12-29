import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import {
  analysisResponseSchema,
  assertAnalysisMatchesRecords,
  feedbackBatchSchema,
} from '../shared/vscode-ai-feedback'

const fixture = (name: string) => readFile(new URL(`./fixtures/vscode-ai-feedback/${name}`, import.meta.url), 'utf8')

test('analysis contract accepts valid labels and distinguishes neutral questions', async () => {
  const parsed = analysisResponseSchema.parse(JSON.parse(await fixture('valid-analysis.json')))
  assert.equal(parsed.analyses.length, 2)
  assert.equal(parsed.analyses[1]?.sentiment, 'neutral')
})

test('analysis contract rejects invalid sentiment and confidence', async () => {
  const result = analysisResponseSchema.safeParse(JSON.parse(await fixture('malformed-analysis.json')))
  assert.equal(result.success, false)
})

test('analysis result must contain exactly the input record ids', async () => {
  const analyses = analysisResponseSchema.parse(JSON.parse(await fixture('valid-analysis.json'))).analyses
  const records = [
    { record_id: 'github:example-1' },
    { record_id: 'github:example-2' },
  ]
  assert.doesNotThrow(() => assertAnalysisMatchesRecords(analyses, records as never))
  assert.throws(() => assertAnalysisMatchesRecords(analyses.slice(0, 1), records as never), /MODEL_RECORD_ID_MISMATCH/)
  assert.throws(() => assertAnalysisMatchesRecords([analyses[0]!, analyses[0]!], records as never), /MODEL_DUPLICATE_RECORD_ID/)
})

test('invalid source batches fail closed', async () => {
  const result = feedbackBatchSchema.safeParse(JSON.parse(await fixture('invalid-batch.json')))
  assert.equal(result.success, false)
})

test('user-provided batch has at most 15 valid unique records', async () => {
  const batch = JSON.parse(await readFile(new URL('../vscode-ai-feedback-batch.json', import.meta.url), 'utf8'))
  const parsed = feedbackBatchSchema.parse(batch)
  assert.ok(parsed.records.length > 0)
  assert.ok(parsed.records.length <= 15)
})
