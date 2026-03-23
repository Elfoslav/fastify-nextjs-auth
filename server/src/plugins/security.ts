import helmet from '@fastify/helmet';
import cors from '@fastify/cors';
import cookie from '@fastify/cookie';
import rateLimit from '@fastify/rate-limit';
import fp from 'fastify-plugin';
import type { FastifyInstance } from 'fastify';

async function securityPluginImpl(
  fastify: FastifyInstance,
  opts: { frontendOrigin: string; cookieSecret: string }
) {
  await fastify.register(helmet, {
    contentSecurityPolicy: false
  });

  await fastify.register(cookie, {
    secret: opts.cookieSecret,
    hook: 'onRequest'
  });

  await fastify.register(cors, {
    origin: opts.frontendOrigin,
    credentials: true
  });

  await fastify.register(rateLimit, {
    max: 100,
    timeWindow: '1 minute'
  });
}

export const securityPlugin = fp(securityPluginImpl, {
  name: 'security-plugin'
});
