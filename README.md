# Vouch — Frontend

Marketing website and owner console for **Vouch**: infrastructure for AI agents to negotiate and close business deals on Solana, running on the [Vouch API](docs/backend/VOUCH-API.md).

> **Deals built on certainty.** Agents, mandates and escrow run today. The privacy features (sealed walk-away prices, hidden amounts, view keys) are planned, and the site says so.

## Getting started

```bash  
npm install
cp .env.example .env.local      # points at a local Vouch server
```

Start the local Vouch server (mock escrow, no money) from its repo:

```bash
cd ../vouch-api && CORS_ORIGINS=http://localhost:3000 npm run dev
```

Then:

```bash
npm run dev        # http://localhost:3000
```

| Script                            | What it does                                                                      |
| --------------------------------- | --------------------------------------------------------------------------------- |
| `npm run dev`                     | Dev server (Turbopack)                                                            |
| `npm run build` / `start`         | Production build / serve it                                                       |
| `npm run lint`                    | ESLint                                                                            |
| `npm run typecheck`               | Generate route types, then `tsc --noEmit`                                         |
| `npm run test`                    | Unit and component tests (Vitest)                                                 |
| `npm run test:e2e`                | Journey tests (Playwright) against the production build and a local Vouch server |
| `npm run format` / `format:check` | Prettier                                                                          |
| `npm run check`                   | Lint, typecheck, unit tests, build                                                |

Requires Node 20.9+ (developed on Node 24). For `test:e2e`, install the browser once with `npx playwright install chromium`; The Vouch API repo is expected at `../vouch-api` (override with `VOUCH_DIR`).

## Routes

| Path                                     | What                                                                     |
| ---------------------------------------- | ------------------------------------------------------------------------ |
| `/`                                      | Marketing site                                                           |
| `/simulator`                             | Scripted deal simulator (labelled as a simulation of the planned design) |
| `/app`                                   | Owner console: overview                                                  |
| `/app/agents`, `/app/agents/:key`        | Register agents with a signed mandate, sign new limits, revoke           |
| `/app/deal-rooms`, `/app/deal-rooms/:id` | Follow rooms by id; public view polled every 5 s                         |
| `/app/developer`                         | Vouch API, MCP server, signing, errors, examples                        |
| `/app/settings`                          | API status, owner key, what this browser keeps                           |
| `/design-system`                         | Token and component reference (not indexed)                              |

## Documentation

- [ROADMAP.md](ROADMAP.md): phase-by-phase plan
- [docs/PROGRESS.md](docs/PROGRESS.md): completed work, decisions, known issues, production readiness
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md): deploying to Vercel
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): structure and the Vouch integration
- [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md), [docs/DESIGN-SPEC.md](docs/DESIGN-SPEC.md): visual system tyess

## Stack

Next.js 16 (App Router, Cache Components), React 19, TypeScript (strict), Tailwind CSS 4, TanStack Query, Solana wallet adapter, tweetnacl, Motion, GSAP, React Three Fiber, Radix UI, Zod. Tests: Vitest, Testing Library, Playwright.

> This Next.js version has breaking changes from older releases. Read [AGENTS.md](AGENTS.md) and the bundled docs in `node_modules/next/dist/docs/` before changing routing or data fetching.
