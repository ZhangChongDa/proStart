import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../generated/prisma/client'

export function createDatabaseClient(connectionString: string, ca: string) {
  if (!connectionString || !ca.includes('BEGIN CERTIFICATE')) {
    throw new Error('DATABASE_CONFIGURATION_REQUIRED')
  }
  const adapter = new PrismaPg({
    connectionString,
    ssl: { ca, rejectUnauthorized: true },
    max: 5,
    connectionTimeoutMillis: 10_000,
    idleTimeoutMillis: 30_000,
  })
  return new PrismaClient({ adapter })
}
