# Fastify + Next.js Auth Demo

This repo contains:

- `server/`: Fastify API with registration, login, logout, and protected endpoints
- `web/`: Next.js frontend to test auth and access protected pages

## Quick start

1. Install dependencies:

```bash
cd server
npm install
cd ../web
npm install
```

2. Configure environment:

```bash
cp server/.env.example server/.env
cp web/.env.local.example web/.env.local
```

Set strong values for `JWT_SECRET` and `COOKIE_SECRET` in `server/.env`.

3. Run the API (TypeScript via tsx):

```bash
cd server
npm run dev
```

4. Run the web app (new terminal):

```bash
cd web
npm run dev
```

Open `http://localhost:3000`.

## API endpoints

- `GET /api/csrf` -> returns CSRF token and sets CSRF cookie
- `POST /api/register` -> create user (protected by CSRF)
- `POST /api/login` -> login (protected by CSRF)
- `POST /api/logout` -> logout (protected by CSRF)
- `GET /api/me` -> current user (auth required)
- `GET /api/secret` -> protected data (auth required)
- `GET /api/projects` -> protected data (auth required)

## Security notes

- Passwords hashed with Argon2id.
- JWT stored in an `HttpOnly` cookie.
- CSRF protection via double-submit token.
- Rate limits on login/register endpoints.
- Helmet security headers enabled.
