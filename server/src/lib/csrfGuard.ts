import type { FastifyReply, FastifyRequest } from 'fastify';
import { csrfCookieName, getCsrfHeader } from './csrf.js';

export function createCsrfGuard(frontendOrigin: string) {
  return async function csrfGuard(request: FastifyRequest, reply: FastifyReply) {
    if (['GET', 'HEAD', 'OPTIONS'].includes(request.method)) return;

    const origin = request.headers.origin;
    if (origin && origin !== frontendOrigin) {
      reply.code(403).send({ error: 'Invalid origin' });
      return;
    }

    const headerToken = getCsrfHeader(request);
    const cookieToken = request.cookies?.[csrfCookieName];

    if (!headerToken || !cookieToken || headerToken !== cookieToken) {
      reply.code(403).send({ error: 'Invalid CSRF token' });
      return;
    }
  };
}
