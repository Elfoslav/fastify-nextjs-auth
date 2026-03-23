import jwt from '@fastify/jwt';
import fp from 'fastify-plugin';
import type { FastifyInstance } from 'fastify';

export type JwtPayload = {
  sub: number;
};

async function authPluginImpl(
  fastify: FastifyInstance,
  opts: { jwtSecret: string }
) {
  await fastify.register(jwt, {
    secret: opts.jwtSecret,
    cookie: {
      cookieName: 'token',
      signed: true
    },
    sign: {
      expiresIn: '7d'
    }
  });

  fastify.decorate('authenticate', async function authenticate(request, reply) {
    try {
      await request.jwtVerify<JwtPayload>();
    } catch (error) {
      return reply.code(401).send({ error: 'Unauthorized' });
    }
  });
}

export const authPlugin = fp(authPluginImpl, {
  name: 'auth-plugin'
});
