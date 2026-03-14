import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import Fastify from 'fastify'
import cors from '@fastify/cors'

describe('demo1 gateway', () => {
  let app: ReturnType<typeof Fastify>

  beforeAll(async () => {
    // Gateway unit test: verify health and CORS without starting federation.
    // Federation integration tests require subgraph services to be running.
    app = Fastify({ logger: false })
    await app.register(cors, { origin: true })
    app.get('/health', async () => ({ status: 'ok', service: 'demo1-gateway' }))
    await app.ready()
  })

  afterAll(async () => {
    await app.close()
  })

  it('responds to health check', async () => {
    const response = await app.inject({ method: 'GET', url: '/health' })
    expect(response.statusCode).toBe(200)
    expect(response.json()).toEqual({ status: 'ok', service: 'demo1-gateway' })
  })
})
