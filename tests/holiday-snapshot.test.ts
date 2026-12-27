import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { holidaySnapshotSchema } from '../shared/holiday-snapshot'
import { serializeHolidaySnapshot } from '../server/database/holiday-snapshot'
import { decodeDatabaseCertificate } from '../server/database/certificate'

const snapshot = JSON.parse(readFileSync(new URL('./fixtures/holiday-snapshot/cn-2027.json', import.meta.url), 'utf8'))
const invalidCases = JSON.parse(readFileSync(new URL('./fixtures/holiday-snapshot/invalid-cases.json', import.meta.url), 'utf8'))
const certificateInputs = JSON.parse(readFileSync(new URL('./fixtures/holiday-snapshot/certificate-inputs.json', import.meta.url), 'utf8'))

test('decode both development text and Nitro binary certificate assets', () => {
  assert.equal(decodeDatabaseCertificate(certificateInputs.text), certificateInputs.text)
  assert.equal(decodeDatabaseCertificate(new TextEncoder().encode(certificateInputs.text)), certificateInputs.text)
  for (const invalid of certificateInputs.invalid) {
    assert.throws(() => decodeDatabaseCertificate(invalid), /DATABASE_CERTIFICATE_MISSING/)
  }
})

test('user snapshot contains 35 correctly typed rows', () => {
  const parsed = holidaySnapshotSchema.parse(snapshot)
  assert.equal(parsed.holidays.length, 35)
  assert.deepEqual(parsed.holidays.reduce<Record<string, number>>((counts, holiday) => {
    counts[holiday.calendarType] = (counts[holiday.calendarType] ?? 0) + 1
    return counts
  }, {}), { NATIONAL_HOLIDAY: 18, OBSERVANCE: 13, SEASON: 4 })
})

for (const fixture of invalidCases) {
  test(`reject ${fixture.name}`, () => {
    const input = structuredClone(snapshot)
    if (fixture.duplicateFirst) input.holidays.push(input.holidays[0])
    else {
      let target = input
      for (const key of fixture.path.slice(0, -1)) target = target[key]
      target[fixture.path.at(-1)] = fixture.value
    }
    assert.equal(holidaySnapshotSchema.safeParse(input).success, false)
  })
}

test('database date serialization preserves exact supplied snapshot', () => {
  const record = { ...snapshot, holidays: snapshot.holidays.map((row: { date: string }) => ({ ...row, date: new Date(row.date + 'T00:00:00.000Z') })) }
  assert.deepEqual(serializeHolidaySnapshot(record), snapshot)
})
