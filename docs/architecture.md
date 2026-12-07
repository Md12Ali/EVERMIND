# EVERMIND architecture

Approved on 7 December 2026 (Phase 0). The full audit and plan lives in the doc
"EVERMIND Website Phase 0 Audit and Plan". This file records the decisions the
code must follow.

## Scope

The first release is a website and web application only. Mobile apps are out
of scope, but every feature is exposed through a versioned `/api/v1` so they
can be added later without rebuilding the platform.

## Approved decisions

| # | Decision | Choice |
| --- | --- | --- |
| 1 | Code layout | One Next.js app (App Router). UI in `src/app` and `src/components`; business logic in `src/server` |
| 2 | API | `/api/v1` route handlers that call `src/server` |
| 3 | Database, auth, files | Supabase, London region, Row Level Security on every table |
| 4 | Hosting | Vercel Hobby for development; Vercel Pro or Cloudflare before payments go live |
| 5 | UI components | Tailwind CSS + shadcn/ui (Radix) with EVERMIND design tokens |
| 6 | Default AI model | Claude Haiku 5.5 behind a provider adapter; provider and model configurable |
| 7 | Memory search | Postgres full-text search plus recency; vector search only if tests show a real gain |
| 8 | Rate limits and usage | Counters in Postgres; plans and limits in database tables |
| 9 | Languages | `next-intl`; English at launch; right-to-left-safe CSS |
| 10 | Payments | Stripe Checkout and Customer Portal in Phase 6, webhook-driven entitlements |
| 11 | Admin | Separate `/admin` area, server-side role check, audited actions |
| 12 | Release gating | Phase 1 pages stay on a preview URL until sign-up works; unbuilt features say "Coming soon" |

## Phase 1 hosting note (7 December 2026)

At the owner's request, the Phase 1 public website is published now as a
static export (`output: "export"`) on a free Render static site, built from
the `phase-1/foundation` branch. It has no accounts, database or API keys.
Phase 2 switches to a server build (Vercel, per decision 4) when sign-up is
added. Until then, copy lives in `src/content/en.ts`; it moves to `next-intl`
message files with the Phase 2 server build.

## Rules every change must follow

- Secrets live only in server environment variables. Only the Supabase URL and
  anon key may reach the browser.
- The user id always comes from the verified session, never from the request.
- Every user-owned table has Row Level Security, tested so one user cannot
  reach another user's data.
- All user-facing text lives in message files, not in components.
- No feature is shown as working until it works and is tested.

## Phases

1. Foundation and design
2. Backend and authentication
3. AI assistant
4. Personal AI Memory
5. Productivity (notes, library, tasks, goals, dashboard)
6. Documents and billing
7. Admin and monitoring
8. Final quality assurance
