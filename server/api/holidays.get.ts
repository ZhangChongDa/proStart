import { createError, defineEventHandler, getQuery, setHeader } from 'h3'
import { getDatabase } from '../utils/db'
import { serializeHolidaySnapshot } from '../database/holiday-snapshot'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const country = query.country ?? 'CN'
  const year = query.year ?? '2027'
  if (typeof country !== 'string' || !/^[A-Z]{2}$/.test(country)
    || typeof year !== 'string' || !/^[1-9]\d{3}$/.test(year)) {
    throw createError({ statusCode: 400, statusMessage: 'INVALID_QUERY' })
  }
  setHeader(event, 'Cache-Control', 'no-store')
  let record
  try {
    const db = await getDatabase()
    record = await db.holidaySnapshot.findUnique({
      where: { countryCode_year: { countryCode: country, year: Number(year) } },
      include: { holidays: { orderBy: [{ date: 'asc' }, { id: 'asc' }] } },
    })
    if (record) return serializeHolidaySnapshot(record)
  } catch {
    throw createError({ statusCode: 503, statusMessage: 'DATABASE_UNAVAILABLE' })
  }
  throw createError({ statusCode: 404, statusMessage: 'SNAPSHOT_NOT_FOUND' })
})
