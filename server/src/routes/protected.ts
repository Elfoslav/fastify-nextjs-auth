import type { FastifyInstance } from 'fastify';
import { getUserById } from '../db/index.js';

export async function protectedRoutes(fastify: FastifyInstance) {
  fastify.get('/api/me', { preHandler: [fastify.authenticate] }, async (request, reply) => {
    const { sub } = request.user as { sub: number };
    const user = getUserById(sub);
    if (!user) {
      reply.code(401).send({ error: 'Unauthorized' });
      return;
    }
    reply.send({ user });
  });

  fastify.get('/api/secret', { preHandler: [fastify.authenticate] }, async (_request, reply) => {
    reply.send({ secret: 'This is protected data.' });
  });

  fastify.get('/api/projects', { preHandler: [fastify.authenticate] }, async (_request, reply) => {
    reply.send({ projects: ['Apollo', 'Hermes', 'Poseidon'] });
  });
}
