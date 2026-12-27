import { z } from 'zod'

export const calendarTypes = ['NATIONAL_HOLIDAY', 'OBSERVANCE', 'SEASON'] as const
export const holidaySnapshotSchema = z.object({
  schemaVersion: z.literal(1),
  countryCode: z.string().regex(/^[A-Z]{2}$/),
  countryName: z.string().min(1),
  year: z.number().int().min(1).max(9999),
  source: z.object({
    provider: z.string().min(1),
    sourceUrl: z.url({ protocol: /^https?$/ }),
    retrievedAt: z.iso.date(),
    sourceKind: z.literal('MANUAL_SNAPSHOT'),
  }).strict(),
  coverage: z.object({
    status: z.literal('PARTIAL'),
    level: z.literal('NATIONAL_ONLY'),
    notes: z.string().min(1),
  }).strict(),
  holidays: z.array(z.object({
    name: z.string().min(1),
    date: z.iso.date(),
    calendarType: z.enum(calendarTypes),
  }).strict()),
}).strict().superRefine((snapshot, ctx) => {
  const seen = new Set<string>()
  snapshot.holidays.forEach((holiday, index) => {
    if (Number(holiday.date.slice(0, 4)) !== snapshot.year) {
      ctx.addIssue({ code: 'custom', message: 'Date must belong to snapshot year', path: ['holidays', index, 'date'] })
    }
    const key = `${holiday.date}\0${holiday.name}`
    if (seen.has(key)) {
      ctx.addIssue({ code: 'custom', message: 'Duplicate holiday', path: ['holidays', index] })
    }
    seen.add(key)
  })
})

export type HolidaySnapshotData = z.infer<typeof holidaySnapshotSchema>
