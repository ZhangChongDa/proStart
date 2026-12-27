import { readFile } from 'node:fs/promises'
import { isDeepStrictEqual } from 'node:util'
import { config } from 'dotenv'
import { createDatabaseClient } from '../server/database/client'
import { serializeHolidaySnapshot } from '../server/database/holiday-snapshot'
import { holidaySnapshotSchema } from '../shared/holiday-snapshot'

config({ path: '.env.development', quiet: true })
const source = new URL('../server/data/holiday-snapshots/2027/CN.json', import.meta.url)
const snapshot = holidaySnapshotSchema.parse(JSON.parse(await readFile(source, 'utf8')))
const ca = await readFile(new URL('../prisma/certs/prod-ca-2021.crt', import.meta.url), 'utf8')
const db = createDatabaseClient(process.env.DIRECT_DATABASE_URL ?? '', ca)

try {
  const result = await db.$transaction(async (tx) => {
    const existing = await tx.holidaySnapshot.findUnique({
      where: { countryCode_year: { countryCode: snapshot.countryCode, year: snapshot.year } },
      include: { holidays: { orderBy: [{ date: 'asc' }, { id: 'asc' }] } },
    })
    if (existing) {
      if (!isDeepStrictEqual(serializeHolidaySnapshot(existing), snapshot)) {
        throw new Error('SNAPSHOT_ALREADY_EXISTS_WITH_DIFFERENT_DATA')
      }
      return 'unchanged'
    }
    const { holidays, ...metadata } = snapshot
    await tx.holidaySnapshot.create({
      data: {
        ...metadata,
        holidays: { create: holidays.map(holiday => ({
          ...holiday,
          date: new Date(`${holiday.date}T00:00:00.000Z`),
        })) },
      },
    })
    return 'created'
  })
  console.log(`${snapshot.countryCode} ${snapshot.year}: ${result}, ${snapshot.holidays.length} holidays`)
} catch (error) {
  console.error(error instanceof Error && error.message === 'SNAPSHOT_ALREADY_EXISTS_WITH_DIFFERENT_DATA'
    ? error.message
    : 'Holiday import failed. Check database configuration and migrations.')
  process.exitCode = 1
} finally {
  await db.$disconnect()
}
