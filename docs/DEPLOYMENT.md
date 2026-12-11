# Deploying the Vouch frontend (Vercel)

The app is a standard Next.js 16 project, so Vercel needs no special config. Headers (CSP, frame and referrer rules) are set in `next.config.ts`.

## Before the first deploy

1. **Decide which Accord server it talks to.**
   - The hosted Accord server is **Solana mainnet with real USDC**. The console flags it as "real USDC" in the top bar on every screen size.
   - Accord is unaudited and caps every deal.
   - For a demo, run your own Accord instance with mock settlement instead. A server on localhost can't be reached from a deployed site.
2. **Allow the site's origin in Accord.**
   - Accord only accepts browser calls from origins listed in its `CORS_ORIGINS`.
   - Add the production domain, for example `https://vouch.example.com`.
   - Each Vercel preview deployment has its own URL, so previews can't reach Accord unless you list them. Use a fixed preview domain, or accept that previews can't connect.
3. **Set the environment variables** in Vercel (Production and Preview):

   | Variable                       | Required | Value                                                            |
   | ------------------------------ | -------- | ---------------------------------------------------------------- |
   | `NEXT_PUBLIC_ACCORD_API_URL`   | yes      | Accord's address, e.g. `https://accord.example.com`              |
   | `NEXT_PUBLIC_ERROR_REPORT_URL` | no       | A collector that accepts JSON POSTs. Unset means nothing is sent |
   - Both are public: they're compiled into the client and the CSP at build time, so **redeploy after changing them**.
   - Never put secrets in `NEXT_PUBLIC_*` variables.
   - The app needs no server-side secrets.

## Deploy

- Import the repository in Vercel. The framework preset is detected as Next.js.
- Build command: `npm run build`. Node 20.9+ (`engines` in package.json).
- To check before deploying, run `npm run check` (lint, types, unit tests, build). Then run `npm run test:e2e` against a local Accord server.

## What changes between local and deployed

|                        | Local Accord              | Any other address                |
| ---------------------- | ------------------------- | -------------------------------- |
| "Use a local test key" | Offered                   | Hidden: owners must use a wallet |
| Top-bar badge          | "Local server · no money" | "<host> · real USDC"             |

## Error monitoring

- Route errors show a recovery screen, from `error.tsx` and `global-error.tsx`.
- `src/lib/report-error.ts` scrubs keys, ids, hashes and amounts from each report. It then sends the report to `NEXT_PUBLIC_ERROR_REPORT_URL` if that is set.
- Uncaught errors and rejected promises are caught in `src/instrumentation-client.ts`.
- There are no usage analytics.

## After deploying

- [ ] `/` and `/app` load, and the top-bar badge shows the expected server.
- [ ] Settings shows "Reachable". If it says the API can't be reached, check `CORS_ORIGINS`.
- [ ] Connect a real wallet (Phantom, Solflare or Backpack). Register a test agent with a small limit, then revoke it.
- [ ] Response headers include `Content-Security-Policy` with the Accord origin in `connect-src`.
