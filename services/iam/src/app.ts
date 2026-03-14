import Fastify from 'fastify'
import federation from '@mercuriusjs/federation'
import { schema } from './schema.js'
import { resolvers } from './resolvers.js'

export async function createApp() {
  const app = Fastify({ logger: true })

  await app.register(federation, {
    schema,
    resolvers,
    graphiql: true,
  })

  app.get('/health', async () => ({ status: 'ok', service: 'demo1-iam' }))

  return app
}
