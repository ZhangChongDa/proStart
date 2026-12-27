import { useStorage } from 'nitropack/runtime'
import { createDatabaseClient } from '../database/client'

type Database = ReturnType<typeof createDatabaseClient>
const globalDatabase = globalThis as typeof globalThis & { holidayDatabase?: Promise<Database> }

export function getDatabase(): Promise<Database> {
  if (!globalDatabase.holidayDatabase) {
    globalDatabase.holidayDatabase = (async () => {
      const ca = await useStorage('assets:certs').getItem<string>('prod-ca-2021.crt')
      if (!ca) throw new Error('DATABASE_CERTIFICATE_MISSING')
      return createDatabaseClient(process.env.DATABASE_URL ?? '', ca)
    })().catch((error) => {
      globalDatabase.holidayDatabase = undefined
      throw error
    })
  }
  return globalDatabase.holidayDatabase
}
