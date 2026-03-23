import type { FastifyInstance, FastifyReply } from 'fastify';
import argon2 from 'argon2';
import { z } from 'zod';
import { createUser, getUserByEmail, getUserById } from '../db/index.js';
import { setCsrfCookie } from '../lib/csrf.js';
import { createCsrfGuard } from '../lib/csrfGuard.js';

function setAuthCookie(reply: FastifyReply, token: string, isProd: boolean) {
  reply.setCookie('token', token, {
    httpOnly: true,
    secure: isProd,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
    signed: true
  });
}

function clearAuthCookie(reply: FastifyReply) {
  reply.clearCookie('token', {
    path: '/'
  });
}

const registerSchema = z.object({
  email: z.string().email().max(255),
  password: z.string().min(12).max(72),
  name: z.string().min(2).max(100).optional()
});

const loginSchema = z.object({
  email: z.string().email().max(255),
  password: z.string().min(1).max(72)
});

export async function authRoutes(
  fastify: FastifyInstance,
  opts: { frontendOrigin: string; isProd: boolean }
) {
  const csrfGuard = createCsrfGuard(opts.frontendOrigin);

  fastify.post(
    '/api/register',
    {
      preHandler: [csrfGuard],
      config: {
        rateLimit: { max: 10, timeWindow: '1 minute' }
      }
    },
    async (request, reply) => {
      const parse = registerSchema.safeParse(request.body);
      if (!parse.success) {
        reply.code(400).send({ error: 'Invalid payload', details: parse.error.flatten() });
        return;
      }

      const { email, password, name } = parse.data;
      const normalizedEmail = email.toLowerCase();

      const existing = getUserByEmail(normalizedEmail);
      if (existing) {
        reply.code(409).send({ error: 'Email already registered' });
        return;
      }

      const passwordHash = await argon2.hash(password, {
        type: argon2.argon2id
      });

      const user = createUser({
        email: normalizedEmail,
        name,
        passwordHash
      });

      const token = await reply.jwtSign({ sub: user.id });
      setAuthCookie(reply, token, opts.isProd);

      reply.code(201).send({ user });
    }
  );

  fastify.post(
    '/api/login',
    {
      preHandler: [csrfGuard],
      config: {
        rateLimit: { max: 20, timeWindow: '1 minute' }
      }
    },
    async (request, reply) => {
      const parse = loginSchema.safeParse(request.body);
      if (!parse.success) {
        reply.code(400).send({ error: 'Invalid payload', details: parse.error.flatten() });
        return;
      }

      const { email, password } = parse.data;
      const normalizedEmail = email.toLowerCase();

      const userRecord = getUserByEmail(normalizedEmail);
      if (!userRecord) {
        reply.code(401).send({ error: 'Invalid credentials' });
        return;
      }

      const validPassword = await argon2.verify(userRecord.password_hash, password);
      if (!validPassword) {
        reply.code(401).send({ error: 'Invalid credentials' });
        return;
      }

      const user = getUserById(userRecord.id);
      if (!user) {
        reply.code(401).send({ error: 'Unauthorized' });
        return;
      }

      const token = await reply.jwtSign({ sub: user.id });
      setAuthCookie(reply, token, opts.isProd);

      reply.send({ user });
    }
  );

  fastify.post('/api/logout', { preHandler: [csrfGuard] }, async (_request, reply) => {
    clearAuthCookie(reply);
    setCsrfCookie(reply, opts.isProd);
    reply.send({ ok: true });
  });
}
