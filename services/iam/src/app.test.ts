import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import type { FastifyInstance } from 'fastify'
import { createApp } from './app.js'

describe('demo1 iam service', () => {
  let app: FastifyInstance

  beforeAll(async () => {
    app = await createApp()
    await app.ready()
  })

  afterAll(async () => {
    await app.close()
  })

  it('responds to health check', async () => {
    const response = await app.inject({ method: 'GET', url: '/health' })
    expect(response.statusCode).toBe(200)
    expect(response.json()).toEqual({ status: 'ok', service: 'demo1-iam' })
  })

  it('serves the federated schema', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/graphql',
      payload: { query: '{ _service { sdl } }' },
    })
    expect(response.statusCode).toBe(200)
    const sdl = response.json().data._service.sdl
    expect(sdl).toContain('type IamInfo')
  })

  it('resolves iamInfo query', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/graphql',
      payload: { query: '{ iamInfo { id name createdAt } }' },
    })
    expect(response.statusCode).toBe(200)
    const data = response.json().data
    expect(data.iamInfo.id).toBe('1')
    expect(data.iamInfo.name).toBe('Iam Service')
  })
})
