// Local-only browser fixture harness. Never imported by the application.
import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'

const snapshot = JSON.parse(readFileSync(new URL('../fixtures/holiday-snapshot/cn-2027.json', import.meta.url), 'utf8'))
const unavailable = readFileSync(new URL('../fixtures/holiday-snapshot/database-unavailable.json', import.meta.url), 'utf8')
const upstream = 'http://127.0.0.1:3003'
let mode = 'english'

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://127.0.0.1:3002')
  if (url.pathname.startsWith('/__fixture/')) {
    mode = url.pathname.split('/').at(-1)
    response.writeHead(302, { Location: '/' }).end()
    return
  }
  if (url.pathname === '/api/holidays' && ['error', 'empty', 'loading'].includes(mode)) {
    if (mode === 'loading') await new Promise(resolve => setTimeout(resolve, 2000))
    response.writeHead(mode === 'error' ? 503 : 200, { 'Content-Type': 'application/json' })
    response.end(mode === 'error' ? unavailable : JSON.stringify({ ...snapshot, holidays: mode === 'empty' ? [] : snapshot.holidays }))
    return
  }
  try {
    const result = await fetch(new URL(request.url, upstream), { headers: { 'Accept-Language': 'en' } })
    const body = Buffer.from(await result.arrayBuffer())
    response.writeHead(result.status, { 'Content-Type': result.headers.get('content-type') ?? 'application/octet-stream' })
    response.end(body)
  } catch {
    if (!response.headersSent) response.writeHead(502).end('Local test upstream unavailable')
    else response.destroy()
  }
}).listen(3002, '127.0.0.1', () => console.log('Browser fixture harness: http://127.0.0.1:3002'))
