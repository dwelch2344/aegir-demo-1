import { createApp } from './app.js'

const port = Number(process.env.GATEWAY_PORT ?? 4000)
const host = process.env.GATEWAY_HOST ?? '0.0.0.0'

const app = await createApp()
await app.listen({ port, host })
console.log(`Gateway listening on ${host}:${port}`)
