import type { FastifyInstance } from 'fastify';
import { setCsrfCookie } from '../lib/csrf.js';

export async function csrfRoutes(
  fastify: FastifyInstance,
  opts: { isProd: boolean }
) {
  fastify.get('/api/csrf', async (_request, reply) => {
    const token = setCsrfCookie(reply, opts.isProd);
    reply.send({ csrfToken: token });
  });
}
