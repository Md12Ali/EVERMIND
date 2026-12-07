# EVERMIND

Global useful platform for future.

**Think better. Remember more. Live smarter.**

EVERMIND is a personal AI workspace: an AI assistant, user-controlled personal
memory, notes, tasks and goals, in one private web app. The name is provisional
until trademark and domain checks are done.

## Status

Phase 1 (foundation and design) is in progress. The public website is a
static Next.js export, published as a free Render static site. Accounts, AI
and payments are not live yet.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

Requires Node.js 20.9 or newer.

## Documentation

- [Architecture and approved decisions](docs/architecture.md)

## Environment

Copy `.env.example` to `.env.local` and fill in the values. Never commit real
keys.
