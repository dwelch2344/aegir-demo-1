import { createApp } from './app.js'

const port = Number(process.env.IAM_PORT ?? 4001)
const host = process.env.IAM_HOST ?? '0.0.0.0'

const app = await createApp()
await app.listen({ port, host })
console.log(`Iam service listening on ${host}:${port}`)
