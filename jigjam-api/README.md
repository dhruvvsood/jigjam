# jigjam-api

The server half of Jigjam: Express for REST, Socket.IO for the live table, Postgres through Drizzle.
The web app lives in `../jigjam-web`; the product spec is `../docs/PRD.md`.

## Run it locally

Needs Node 22+ and Docker Desktop.

```bash
npm install
cp .env.example .env        # optional: every variable has a dev default
npm run db:up               # Postgres 17 in Docker on :5432
npm run db:migrate          # create the tables
npm run dev                 # http://localhost:4000/health
```

Run the tests (the database tests run when `TEST_DATABASE_URL` is set):

```bash
npm test
TEST_DATABASE_URL=postgres://jigjam:jigjam@localhost:5432/jigjam npm test
```

## Scripts

| Script | Does |
| --- | --- |
| `dev` | Start with reload (`tsx watch`) |
| `build` / `start` | Compile to `dist/` and run it |
| `lint` / `typecheck` / `test` | What CI runs on every pull request |
| `db:up` | Start Postgres in Docker |
| `db:generate` | Write a new migration after changing `src/db/schema.ts` |
| `db:migrate` | Apply migrations |
| `db:studio` | Browse the database |

## Layout

```
src/
  server.ts            starts HTTP + Socket.IO, graceful shutdown
  app.ts               Express app (helmet, CORS to the web app only, JSON errors)
  instrument.ts        Sentry, only when SENTRY_DSN is set
  config/env.ts        every environment variable, checked with Zod
  modules/
    health/            GET /health (also checks the database)
    tables/            create and join (M2/M3) — DTOs and piece presets are here already
    game/              socket server: deviceId handshake, Zod on every event, rate limits
    images/            upload, resize, storage (M3)
    results/           finished games and share data (M4)
  db/                  Drizzle schema, client, migrator
  shared/              ApiError, ApiResponse, validate(), table codes, host keys, TokenBucket
  jobs/                expiry jobs (M5)
drizzle/               generated SQL migrations — commit these
```

Each module follows routes → controller → service → repository, so any of them can become its own service later.

## Conventions

- Every response is `{ ok: true, data }` or `{ ok: false, error: { code, message, details? } }`.
- Throw `ApiError` for anything the player should see; everything else becomes a 500 and goes to Sentry.
- Every REST body and socket event is parsed with Zod before it reaches a handler.
- Socket limits: 60 messages/s per connection, `move` 20/s, `cursor` 15/s, `chat` 1/s.
