# Remy Backend

Fastify + TypeScript + Prisma + Zod backend scaffold.

## Setup

```bash
npm install
cp .env.example .env
# edit .env
```

## Commands

- `npm run dev` – run the API in watch mode (ts-node-dev)
- `npm run build` – compile TypeScript to `dist/`
- `npm start` – run compiled server
- `npm test` – run tests (Vitest)
- `npm run lint` – run ESLint
- `npm run typecheck` – TypeScript typecheck

### Prisma

This scaffold includes Prisma client wiring, but no models yet.

- `npm run prisma:generate` – generate Prisma client
- `npm run prisma:studio` – open Prisma Studio

## Endpoints

- `GET /healthz` → `{ ok: true }`
- `GET /version` → `{ name, version }`
- `POST /auth/login` → placeholder passwordless login (returns JWT)
- `GET /auth/me` → requires `Authorization: Bearer <token>`
