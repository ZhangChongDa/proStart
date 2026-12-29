import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import {
  ensureFeedbackAnalyzed,
  parseOpenRouterAnalysis,
  readFeedbackBatch,
} from '../server/utils/vscode-ai-feedback'
import type { FeedbackRecord } from '../shared/vscode-ai-feedback'

const fixtureText = (name: string) => readFile(new URL(`./fixtures/vscode-ai-feedback/${name}`, import.meta.url), 'utf8')

async function withTempBatch<T>(work: (path: string) => Promise<T>): Promise<T> {
  const directory = await mkdtemp(join(tmpdir(), 'vscode-ai-feedback-'))
  const path = join(directory, 'batch.json')
  await writeFile(path, await fixtureText('valid-batch.json'), 'utf8')
  try {
    return await work(path)
  } finally {
    await rm(directory, { recursive: true, force: true })
  }
}

function responseFor(content: string): typeof fetch {
  return async (_input, init) => {
    assert.equal(init?.method, 'POST')
    assert.equal((init?.headers as Record<string, string>).Authorization, 'Bearer fixture-key')
    const request = JSON.parse(String(init?.body)) as { model: string }
    assert.equal(request.model, 'openai/gpt-6.1-sol')
    return new Response(JSON.stringify({ choices: [{ message: { content } }] }), { status: 200 })
  }
}

test('OpenRouter content accepts one fenced JSON payload and exact record IDs', async () => {
  const content = await fixtureText('valid-analysis.json')
  const rawRecords = JSON.parse(await fixtureText('valid-batch.json')).records as FeedbackRecord[]
  const parsed = parseOpenRouterAnalysis(`\`\`\`json\n${content}\n\`\`\``, rawRecords)
  assert.equal(parsed.analyses.length, 2)
})

test('first analysis persists only classifications and the second call reuses saved results', async () => {
  await withTempBatch(async (path) => {
    const before = await readFeedbackBatch(path)
    let requests = 0
    const fetcher: typeof fetch = async (...args) => {
      requests += 1
      return responseFor(await fixtureText('valid-analysis.json'))(...args)
    }
    const first = await ensureFeedbackAnalyzed({ path, apiKey: 'fixture-key', fetcher, now: () => new Date('2026-12-29T12:00:00Z') })
    assert.equal(first.reused, false)
    assert.equal(requests, 1)
    assert.equal(first.batch.records[0]?.sentiment, 'negative')
    assert.equal(first.batch.records[0]?.analysis_status, 'complete')
    assert.equal(first.batch.records[0]?.url, before.records[0]?.url)

    const second = await ensureFeedbackAnalyzed({ path, apiKey: 'fixture-key', fetcher })
    assert.equal(second.reused, true)
    assert.equal(requests, 1)
  })
})

test('changed evidence for the same record id invalidates the model cache', async () => {
  await withTempBatch(async (path) => {
    let requests = 0
    const fetcher: typeof fetch = async (...args) => {
      requests += 1
      return responseFor(await fixtureText('valid-analysis.json'))(...args)
    }
    await ensureFeedbackAnalyzed({ path, apiKey: 'fixture-key', fetcher })
    const updated = JSON.parse(await readFile(path, 'utf8'))
    updated.records[0].excerpt = 'The original excerpt has materially changed.'
    await writeFile(path, JSON.stringify(updated), 'utf8')

    const second = await ensureFeedbackAnalyzed({ path, apiKey: 'fixture-key', fetcher })
    assert.equal(second.reused, false)
    assert.equal(requests, 2)
  })
})

test('malformed model output leaves the original batch unchanged', async () => {
  await withTempBatch(async (path) => {
    const before = await readFile(path, 'utf8')
    await assert.rejects(
      ensureFeedbackAnalyzed({
        path,
        apiKey: 'fixture-key',
        fetcher: responseFor(await fixtureText('malformed-analysis.json')),
      }),
      /INVALID_MODEL_OUTPUT/,
    )
    assert.equal(await readFile(path, 'utf8'), before)
  })
})

test('missing API key does not change the input batch', async () => {
  await withTempBatch(async (path) => {
    const before = await readFile(path, 'utf8')
    await assert.rejects(ensureFeedbackAnalyzed({ path, apiKey: '' }), /OPENROUTER_KEY_MISSING/)
    assert.equal(await readFile(path, 'utf8'), before)
  })
})
