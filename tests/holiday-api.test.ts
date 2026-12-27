import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { test } from 'node:test'

const baseURL = process.env.HOLIDAY_TEST_BASE_URL
const snapshot = JSON.parse(readFileSync(new URL('./fixtures/holiday-snapshot/cn-2027.json', import.meta.url), 'utf8'))

test('live API preserves the complete database snapshot', { skip: !baseURL }, async () => {
  const response = await fetch(`${baseURL}/api/holidays`, { signal: AbortSignal.timeout(15_000) })
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), snapshot)
})

test('live API rejects malformed queries and reports missing snapshots', { skip: !baseURL }, async () => {
  for (const [query, status, message] of [
    ['country=cn', 400, 'INVALID_QUERY'],
    ['year=invalid', 400, 'INVALID_QUERY'],
    ['country=ZZ&year=2027', 404, 'SNAPSHOT_NOT_FOUND'],
  ] as const) {
    const response = await fetch(`${baseURL}/api/holidays?${query}`, { signal: AbortSignal.timeout(15_000) })
    assert.equal(response.status, status)
    assert.equal((await response.json()).statusMessage, message)
  }
})
