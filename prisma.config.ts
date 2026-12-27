import { config } from 'dotenv'
import { defineConfig } from 'prisma/config'
import { resolve } from 'node:path'

config({ path: '.env.development', quiet: true })
const url = process.env.DIRECT_DATABASE_URL
if (url) {
  const connection = new URL(url)
  connection.searchParams.set('sslcert', resolve('prisma/certs/prod-ca-2021.crt'))
  connection.searchParams.set('sslaccept', 'strict')
  connection.searchParams.set('sslmode', 'require')
  process.env.PRISMA_MIGRATION_URL = connection.toString()
}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  datasource: { url: process.env.PRISMA_MIGRATION_URL ?? '' },
})
