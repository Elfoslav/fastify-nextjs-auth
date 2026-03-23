import { randomBytes } from 'node:crypto';
import type { FastifyReply, FastifyRequest } from 'fastify';

export const csrfCookieName = 'csrf';
export const csrfHeaderName = 'x-csrf-token';

export function setCsrfCookie(reply: FastifyReply, isProd: boolean) {
  const token = randomBytes(32).toString('hex');
  reply.setCookie(csrfCookieName, token, {
    httpOnly: false,
    secure: isProd,
    sameSite: 'lax',
    path: '/'
  });
  return token;
}

export function getCsrfHeader(request: FastifyRequest) {
  return request.headers[csrfHeaderName] || request.headers[csrfHeaderName.toLowerCase()];
}
