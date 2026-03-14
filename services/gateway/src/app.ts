import Fastify from 'fastify'
import cors from '@fastify/cors'
import gateway from '@mercuriusjs/gateway'

export async function createApp() {
  const app = Fastify({ logger: true })

  await app.register(cors, { origin: true })

  app.get('/health', async () => ({ status: 'ok', service: 'demo1-gateway' }))

  await app.register(gateway, {
    gateway: {
      services: [
    {
      name: 'iam',
      url: process.env.IAM_URL ?? 'http://localhost:4001/graphql',
      mandatory: false,
    },
      ],
      pollingInterval: 5000,
    },
  })

  return app
}
