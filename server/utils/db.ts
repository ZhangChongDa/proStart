import { useStorage } from 'nitropack/runtime'
import { createDatabaseClient } from '../database/client'
import { decodeDatabaseCertificate } from '../database/certificate'

type Database = ReturnType<typeof createDatabaseClient>
const globalDatabase = globalThis as typeof globalThis & { holidayDatabase?: Promise<Database> }

export function getDatabase(): Promise<Database> {
  if (!globalDatabase.holidayDatabase) {
    globalDatabase.holidayDatabase = (async () => {
      const ca = decodeDatabaseCertificate(await useStorage('assets:certs').getItemRaw('prod-ca-2021.crt'))
      return createDatabaseClient(process.env.DATABASE_URL ?? '', ca)
    })().catch((error) => {
      globalDatabase.holidayDatabase = undefined
      throw error
    })
  }
  return globalDatabase.holidayDatabase
}
