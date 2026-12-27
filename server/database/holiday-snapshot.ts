import { holidaySnapshotSchema } from '../../shared/holiday-snapshot'

type SnapshotRecord = {
  schemaVersion: number
  countryCode: string
  countryName: string
  year: number
  source: unknown
  coverage: unknown
  holidays: { name: string; date: Date; calendarType: string }[]
}

export function serializeHolidaySnapshot(record: SnapshotRecord) {
  return holidaySnapshotSchema.parse({
    schemaVersion: record.schemaVersion,
    countryCode: record.countryCode,
    countryName: record.countryName,
    year: record.year,
    source: record.source,
    coverage: record.coverage,
    holidays: record.holidays.map(({ name, date, calendarType }) => ({
      name,
      date: date.toISOString().slice(0, 10),
      calendarType,
    })),
  })
}
