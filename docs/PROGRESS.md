# Progress log

Tracks completed work, architectural decisions, known issues and outstanding tasks (global rule 15). The checklist lives in [ROADMAP.md](../ROADMAP.md).

## Phase 01 — Foundation & Design System

**Status:** accepted 2026-12-11.

### Completed
- Next.js 16.5 App Router, React 19.3, TypeScript strict, Tailwind 4, ESLint, Prettier (Tailwind class sorting).
- Motion (Framer Motion), GSAP + ScrollTrigger (`@/lib/gsap`), Lucide, Radix UI, Zod.
- Design tokens: five brand colours, semantic aliases, type scale, radii, shadows, motion. Tailwind's default palette removed.
- Typography: Newsreader display, Hanken Grotesk interface, Geist Mono for IDs and code.
- Glass material system (frosted, frosted-lite, clear, tinted, layered) per DESIGN-SPEC §3.
- Component library: Button, Field/Input/Textarea, Select, Badge family, Tooltip, Modal, Dropdown, NavLink, Breadcrumbs, Card, Tabs, Table, EmptyState, loading states, Toast, GlassPanel; motion helpers Reveal, Magnetic, LayeredGlass.
- Layouts: marketing (header with mobile menu, footer) and application (persistent sidebar, mobile drawer, top bar, PageHeader). One route per sidebar destination, with honest "not built yet" placeholders.
- `/design-system` reference page.
- Typed API client skeleton with Zod response validation (no endpoints).
- Docs: README, ARCHITECTURE, DESIGN-SYSTEM, DESIGN-SPEC, this file.
- Verified: lint, typecheck and production build pass; pages checked in the browser at mobile and desktop widths with no console errors.

### Decisions
| Decision | Why |
|---|---|
| Accept create-next-app's Next 16 defaults (Cache Components, Partial Prefetching) | Current framework direction; constraints documented in ARCHITECTURE.md |
| Radix UI for interactive primitives | Accessible focus, keyboard and ARIA behaviour without writing it ourselves |
| `action` colour = terracotta deepened with graphite | Exact terracotta fails AA for small text (3.9:1); same hue, no new colour |
| Status conveyed by icon + label, not colour | Five-colour palette can't encode five states by colour alone |
| Static route per app screen instead of a `[section]` catch-all | Dynamic params outside Suspense block instant navigation in Next 16 |
| No React Three Fiber, React Hook Form or TanStack Query yet | Added in the phase that needs them (avoid unnecessary dependencies) |
| Package `motion` instead of `framer-motion` | Same library, current package name |

### Known issues
- **Logo is a placeholder.** The approved convergence symbol and wordmark files are needed (see DESIGN-SYSTEM.md › Logo).
- No git repository has been initialised.
- No automated tests yet (planned for Phase 08; consider adding Vitest + Testing Library earlier).


## Phase 02 — Marketing Website & Hero Experience

**Status:** accepted 2026-12-11.

### Completed
- Landing page at `/` telling one story in six chapters: Opportunity → Tension → Privacy → Connection → Negotiation → Certainty. Each section carries its chapter marker.
- **Hero (Opportunity)**: React Three Fiber scene with two clear-glass towers, each holding a terracotta "confidential core", and two terracotta lines that grow from the towers and meet at a central node. It also has pointer parallax, frosted info panels pinned to 3D anchors ("Budget · Sealed", "Floor price · Sealed") and a status panel. Scrolling draws the towers together and switches the status to "Terms agreed · neither limit revealed".
  - Lazy-loaded with `next/dynamic` (`ssr: false`). Renders only on viewports ≥ 768px with a fine pointer, no reduced-motion preference and WebGL2 available. Stops rendering when off screen. Area-light reflections, no HDR download.
  - Everyone else gets `HeroFallback`, an SVG version of the same story with a CSS line-draw. Mobile loads a 1 KB loader stub only; three.js is never downloaded.
- **Problem (Tension → Privacy)**: buyer and seller cards with illustrative figures for a compute purchase. On desktop, scrolling a sticky stage flips from "Conventional" (everything exposed) to "With Vouch" (every limit sealed, only offers and outcomes cross). A toggle lets anyone switch; a live region announces the change.
- **Introducing Vouch (Connection)**, `#protocol`: mandates, confidential computation, agreement verification, private escrow, selective auditability. Editorial numbered list with an in-development notice.
- **How it works (Negotiation)**, `#how-it-works`: seven-step lifecycle on a scroll-drawn terracotta spine. Each step states who can see what.
- **Security (Certainty)**, `#security`: "What stays private" and "What you are trusting". Every caveat from the project brief is named (TEE/MPC trust, addresses not hidden, Helius dependency, mainnet availability unconfirmed, delivery attestations, hash ≠ legal contract).
- **Developers**, `#developers`: API + MCP integration model and diagram. No endpoints or SDK methods shown; states that interfaces are not published.
- **Final CTA**: "Build with Vouch" → `/app/developer`.
- Navigation anchors enabled (Protocol, How it works, Security, Developers). Mobile menu scrolls to the section after it closes.
- Verified: lint, typecheck, production build pass; checked in the browser at 1440×900 and 375×812, including scroll states, mobile menu navigation and that three.js doesn't load on mobile.

### Revisions after first review (2026-12-11)
- Hero is now a tall section with a sticky stage: scrolling closes the two towers together like doors (squared to camera, sealed seam drawn, node moves to the seam and becomes a seal). No scroll hijacking. Mobile SVG towers slide together too.
- Towers use real refractive glass (drei `MeshTransmissionMaterial`, rounded edges) over a faint blueprint backdrop inside the scene, so the glass has something to refract.
- Once sealed, the node is clickable (and keyboard-focusable): it opens "Inside a sealed deal", a glass dialog showing what each side sees, what stayed sealed and what is recorded on Solana. Labelled "Illustration". On mobile a button opens it.
- Added docs/VISUAL-EXPERIENCE-SPEC.md. Applied its §8 placement: spatial glass + light backdrop on the Vouch reveal, glass privacy layers on Problem, structured (non-glass) Security, subtle dark glass on Developers. New utilities `glass-sheen`, `glass-dark`; `Glow` backdrop; Modal `material="glass"`.
- **Exploded architecture** (VISUAL-EXPERIENCE-SPEC §6) at the top of How it works: six glass planes in CSS 3D (identity, mandates, negotiation, verification, escrow, audit). They spread apart when scrolled into view. Hover lifts a plane; selecting one brings it forward, opens space around it, dims unrelated layers and draws terracotta lines to the layers it works with. A glass panel explains the layer, what it protects and what it relies on (caveats included), with links to related layers. Built with CSS 3D, not WebGL, so it costs nothing extra to load and works on mobile. Accessible control is a row of toggle buttons; the panel is a live region. Content lives in `features/marketing/architecture/layers.ts`.
- The seven-step timeline stays below it as "The life of one deal".
- Pointer-lit glass: every `glass-sheen` surface gets a terracotta/peach rim and soft inner glow that follow the pointer (`GlassPointer`, one delegated listener in the root layout, one write per frame). Off for touch and reduced motion; a static top highlight stays.
- Grain: `bg-grain` utility (inline SVG noise, no download) on the hero, the Vouch reveal and the closing CTA only.
- Mobile fixes: the architecture stack scales to the screen width and is centred (its wrapper previously shrank to ~133px and pushed the planes right); layer buttons wrap instead of scrolling. The mobile hero towers now close fully while the drawing is on screen, faces meet at the centre and the seal rises to the seam.
- Security returned to a structured, non-glass layout per spec §8 (an earlier revert had silently not applied).

### Decisions
| Decision | Why |
|---|---|
| Real 3D (R3F) for the desktop hero only | DESIGN-SPEC §4 asks for an interactive 3D environment; mobile and reduced motion get an SVG with the same story |
| Transmission glass with an in-scene backdrop | Transmission over an empty transparent canvas rendered flat white; a faint grid wall behind the towers gives it something to refract |
| Sticky stage instead of GSAP pinning in the problem section | Same scroll-driven effect without hijacking scroll (DESIGN-SPEC §5) |
| Scroll drives state, but a toggle always works | Story is reachable without scrolling, on touch, and with reduced motion |
| "Build with Vouch" goes to `/app/developer` | Developer portal is where building starts; it is a placeholder until Phase 06 |

### Known issues
- **Logo is still a placeholder.**
- Documentation nav item stays disabled ("Soon") until a destination is chosen.
- Reduced-motion behaviour is implemented (GSAP `matchMedia`, MotionConfig, CSS) but couldn't be emulated in the test browser; check it with the OS setting.
- The 3D scene hasn't been profiled on low-end integrated GPUs yet; `dpr` is capped at 1.75.
- The header stays warm-white over the graphite Developers section (it doesn't invert).

### Outstanding before Phase 03
- Review and accept Phase 02.
- Supply the approved logo assets.
- Decide where "Documentation" should point.

## Phase 03 — Interactive Protocol Experience

**Status:** accepted 2026-12-11.

### Completed
- **Deal Simulator** at `/simulator` (`features/simulator`). A scripted compute purchase (500 GPU-hours) between a generic buyer agent and seller agent, in nine stages: deal room, mandates, offer, counteroffer, confidential check, approval, verification, escrow and delivery, settlement.
  - A "Simulation" notice is always visible and can't be dismissed. It states that no deal, encryption, computation, signature, chain record or payment takes place. The scenario file is marked as simulated data.
  - Stage rail: run forward stage by stage, go back, or jump to any completed stage to inspect it. "Run it again" restarts.
  - Inspector tabs per stage: buyer sees, seller sees, compute evaluates, stays confidential, recorded on-chain.
  - Mobile: the controls float at the bottom of the screen so the next stage is always in reach.
- **Privacy view** (Feature 2): a perspective switch (buyer, seller, confidential compute, public chain) that re-renders the whole room.
  - A mandate is readable only from its owner's view. Private limits are marked "Only you"; every other view sees "Sealed".
  - Deal room events carry who can read them. Others see a sealed trace, or nothing.
  - The public chain sees only on-chain traces: the agreement hash, the shielded deposit and the withdrawal.
- **Architecture explorer** (Feature 3): added the API and MCP access layer (now seven layers) and a small diagram for each layer in its panel.
- Landing page: "See it happen, one stage at a time" section after How it works, linking to the simulator. Footer link added.

### Decisions
| Decision | Why |
|---|---|
| Simulator renders a `DealScenario` type, state in `useSimulator` | A real deal-room feed can replace the script in Phase 07 without touching the UI |
| Private limits are in the scenario file but shown only to their owner's view | The simulation needs them to be consistent; the UI never shows one side's limit to anyone else, including the compute view |
| The proposed price isn't described as a midpoint | A midpoint would let each side work out the other's limit; the copy says only that each side learns the price fits its own limit |
| Separate `sealedAs` (for parties) and `publicTrace` (for the chain) | An off-chain step, like the confidential check, must not appear as an on-chain trace |
| Simulator gets its own page, not a landing section | Nine stages and four perspectives need room; the landing page keeps a short teaser |

### Known issues
- The simulator has one scenario. More (e.g. API-credit purchase, a deal with no overlap) would show the "no deal possible" path.
- The `$` prices in the scenario are illustrative and not tied to any real market rate.
- `glass-sheen` sets `position: relative`; elements that need `absolute` must put that class after it in source (works today, fragile).

### Outstanding before Phase 04
- Review and accept Phase 03.
- Supply the approved logo assets.
- Decide where "Documentation" should point.

## Phase 04 — Application Shell & Dashboard

**Status:** accepted 2026-12-11.

### Completed
- **Service layer** (`services/workspace`): one `WorkspaceService` interface (current user, organisations, overview, notifications, members). Today it's backed by `sample.ts`, which is clearly marked sample data with "Example …" counterparties and placeholder people. Phase 07 swaps in an API implementation behind the same interface; the UI doesn't change. Sample responses wait about 350 ms so loading states are real.
- **Two sample workspaces**: *Example Research Lab* (full activity) and *Example Holdings* (new, empty). Switching shows every empty state for real.
- **Top bar**: organisation selector (radio menu, confirmation toast), notifications popover (unread count, mark all as read, links to the relevant screen, loading, error and empty states) and profile menu (Settings, Vouch website, and a note that sign-in arrives with the backend; no fake sign-out). The "Sample data" badge stays.
- **Overview dashboard** (`/app`):
  - Four headline figures: deals closed (30 days), active negotiations, pending approvals, held in escrow.
  - Active negotiations table.
  - Pending approvals.
  - Escrow activity covering all four statuses.
  - Agent activity.
  - Recent protocol events timeline.
  - Recent transactions table with agreement hashes.
  - No charts.
- **Reusable components**: `components/dashboard` (`MetricCard`, `Panel`, `ActivityList`), `ui/error-state` (`ErrorState` with retry), and `Table` gained a `bare` variant for use inside panels.
- **Helpers**: `lib/use-resource` (loading/error/success with retry, keyed so a stale response never shows) and `lib/format` (USD and UTC dates with a fixed locale, so server and client match).
- **Settings** (`/app/settings`): read-only organisation details and members. Editing and invites wait for the backend rather than showing forms that can't save.

### Decisions
| Decision | Why |
|---|---|
| Data fetched client-side through `useResource` | The selected organisation is client state until auth exists; Phase 07 can move to server fetching or TanStack Query behind the same service |
| Wide tables get full-width rows | At two-thirds width they scrolled sideways and hid the status column |
| Settings is read-only | Forms that can't save would be placeholder UI |
| Notification read state is kept in memory only | There's nowhere to store it yet; it resets on reload |

### Known issues
- Organisation selection and notification read state reset on reload.
- Deal Rooms, Mandates, Agents, Escrow, Audit and Developer are still placeholders (Phases 05–06); dashboard links point to them.
- Error states were checked by reading the code, not by forcing a failure in the browser.

### Outstanding before Phase 05
- Review and accept Phase 04.
- Supply the approved logo assets.
- Decide where "Documentation" should point.

## Phase 05 — Core Product Interfaces

**Status:** accepted 2026-12-11.

### Completed
- **Feature modules** following the convention in ARCHITECTURE.md: `features/deal-rooms`, `features/mandates` and `features/agents`, each with `types.ts`, `mock.ts` (sample data), `service.ts` and components. Mandates and Agents also have `schemas.ts` (Zod). Services keep an in-memory copy of the sample data, so actions really change what you see until the page reloads. A fixed sample clock (`services/sample-clock.ts`, 11 Dec 2026 12:00 UTC) keeps statuses and timestamps stable.
- **Deal Rooms**
  - **List** (`/app/deal-rooms`):
    - Four summary figures.
    - Search by ID, subject or counterparty.
    - Side and agent filters, with "Clear filters".
    - Status tabs with counts: all, negotiating, needs approval, escrow & delivery, closed.
    - Empty state for a workspace with no rooms, and a separate one for no matches.
  - **Detail** (`/app/deal-rooms/[id]`):
    - Approval card: approve and sign, or reject with an optional reason. Both ask for confirmation.
    - Seven-step progress tracker. Each state has an icon and text, not colour alone.
    - Offers, including the confidential check's proposed price.
    - Full timeline.
    - Parties and agent identities.
    - Mandate compliance.
    - Confidential check status and enclave attestation.
    - Agreement hash and Solana transaction, with "Verify against the Solana record".
    - Escrow and delivery.
  - The counterparty's limit is never in the data the UI receives; it's shown only as "Sealed, never shared".
- **Mandates**
  - **List** with status tabs (active, scheduled, expired, revoked, all) and budget used.
  - **Detail** with authority, limits and terms, validity, approval rule, revocation status, and the deal rooms the mandate governs.
  - **Create** (`/new`) and **edit** (`/[id]/edit`) with React Hook Form + Zod. Saving an edit creates a new version. Revoked and expired mandates can't be edited.
  - **Revoke**: confirmation with consequences, optional reason, and an "I understand" checkbox. Revoking stops the unsigned deal rooms under that mandate; signed deals carry on.
  - The price limit is marked "Only you" everywhere it appears.
- **Agents**
  - **List**: connection, active mandates, open deal rooms, last seen.
  - **Detail**: identity, assigned mandates, recent activity and open deal rooms.
  - **Configuration form** (React Hook Form + Zod): name, description and four permissions.
  - **Pause and resume**.
  - **Disconnect**, with confirmation.
- **Shared**:
  - `ui/confirm-dialog` (closes only once the action succeeds) and `ui/checkbox`.
  - `dashboard/detail-list` and `dashboard/not-found-state`.
  - `useOrgResource`.
  - `useResource().set` to update data after an action without reloading.
- **Fix:** sidebar links read the current path behind a Suspense boundary, so dynamic `[id]` routes keep an instant, prerendered shell (Next flagged this).
- **Dependencies added:** `react-hook-form`, `@hookform/resolvers` (the Phase 05 brief asks for them).

### Decisions
| Decision | Why |
|---|---|
| Mandate fields come from the ROADMAP list, isolated in `mandates/types.ts` and `schemas.ts` | No backend contract exists yet. When it does, those two files change first |
| Validation only checks what follows from the fields (required, positive, per-deal ≤ total, end ≥ start, threshold ≤ per-deal) | The brief forbids assuming backend rules |
| Two categories, GPU compute and API credits | The MVP use case in the project brief |
| Offers are visible to both parties, limits to their owner only | Offers are exchanged in the room; limits are what the confidential check protects |
| Forms reset after saving | Next keeps visited pages alive, so an old form would otherwise reappear filled in |

### Known issues
- No backend mandate contract: fields may change.
- Sample changes (approvals, new mandates, revocations, agent settings) reset on reload. The Overview dashboard reads its own sample data and doesn't reflect actions taken on these screens.
- Disconnecting an agent doesn't change its deal rooms in the sample data.
- Checked at desktop and phone widths; keyboard use relies on native inputs and Radix components and was spot-checked, not fully audited.

### Outstanding before Phase 06
- Review and accept Phase 05.
- Backend mandate contract (when available).
- Supply the approved logo assets.
- Decide where "Documentation" should point.

## Phase 06 — Escrow, Audit & Developer Portal

**Status:** accepted 2026-12-11.

### Completed
- **Escrow** (`/app/escrow`, `/app/escrow/[dealId]`)
  - Derived from the deal rooms, so the two screens never disagree.
  - Summary: held, awaiting delivery, disputed, released. Tabs by state: pending, funded, disputed, released, failed.
  - Detail: lifecycle (signed → funded → attested → released), funding with the fresh per-deal address, release conditions, delivery attestation, settlement, and transaction history including a failed deposit (DR-1037).
  - Every step and transaction carries a confirmation label: confirmed on Solana, pending, expected, failed or held. A legend explains them.
  - "Raise a dispute" on funded escrow: needs a reason, holds the funds and updates the deal room.
  - Deals with no escrow show an empty state that links to the deal room.
- **Audit & Compliance** (`/app/audit`, `/app/audit/[dealId]`)
  - A banner on every view says access is one deal at a time; a "Reveals / Never reveals" statement appears wherever access is granted.
  - Tabs for requests, active view keys and history; approve (with an expiry), decline and revoke, each with a confirmation dialog.
  - "Grant access" form (React Hook Form + Zod): offers only deals with a signed agreement, and requires confirming what the auditor will see.
  - Combined access history, and a list of auditable deals.
  - Deal record: verification records (hash on Solana, mandate compliance, TEE attestation, delivery attestation), what an auditor sees, and access and history for that deal only.
  - Only the key's fingerprint is shown, never the key.
- **Developer portal** (`/app/developer`)
  - Sticky section navigation (a horizontal scroller on phones).
  - Sections: overview, concepts, authentication, API reference, MCP integration, webhooks, SDKs, code examples, integration guides.
  - The concepts and guides carry real content. Anything that depends on the API contract shows a "Published with the API contract" marker, with no paths, methods or credential formats.
  - Code examples use only published APIs: MCP TypeScript SDK `listTools`, `@solana/web3.js` `getTransaction`, Web Crypto SHA-256 and Zod.
- **`ui/code-block.tsx`**: dependency-free highlighting (ts, json, bash) in palette colours on graphite; the copy button announces success or failure to screen readers; the code area scrolls and can take keyboard focus.

### Decisions
| Decision | Why |
|---|---|
| Escrow is built from deal room data | One source of truth; disputes raised in Escrow show in the deal room |
| Five confirmation labels, kept separate from the escrow state | The brief asks to tell real on-chain states apart from expected ones |
| Grant types have a single `dealId` | The UI then can't express multi-deal access |
| Auditable = deal has a signed agreement | There's nothing to verify before that |
| The portal describes resource groups in plain language | We picked "Structure + pending": no invented endpoints |
| Own small tokenizer instead of a highlighting library | Avoids a dependency for three languages |

### Known issues
- Sample changes (disputes, grants, revocations) reset on reload, and the Overview dashboard doesn't reflect them.
- The "failed" escrow state is supported but has no sample deal in it; its tab shows an empty state.
- Clipboard copy needs a secure context. In the app's embedded browser it fails and shows "Couldn't copy".
- Keyboard use was spot-checked, not fully audited.

### Outstanding before Phase 07
- Backend API and MCP contract: endpoints, auth, webhook payloads and the canonical agreement format.
- Supply the approved logo assets.
- Decide where "Documentation" should point (the developer portal is a candidate).

## Phase 07 — Backend Integration (Accord)

**Status:** accepted 2026-12-11.

The backend is the Accord API (github.com/Adefolabi/accord @ 886ceb5; contract in [docs/backend/ACCORD-API.md](backend/ACCORD-API.md)). Decisions are in the ROADMAP: an owner console only, honest about privacy, with unsupported screens removed.

### Completed
- **Accord client** (`lib/accord`)
  - Canonical JSON and ed25519 request signing, as in Accord's own client.
  - Zod-validated responses, and error codes explained in plain language.
  - The API address comes from `NEXT_PUBLIC_ACCORD_API_URL`.
- **Owner identity**
  - The Solana wallet adapter, behind our own palette-styled connect dialog.
  - Against a local API only, a test key kept in this browser. Discarding it asks for confirmation.
  - The top bar always shows which server the app uses; real USDC is flagged at every screen size.
- **Agents**
  - Register an agent with a wallet-signed mandate: role, per-deal max and min, items, counterparties, duration.
  - Sign new limits, which re-registers the agent.
  - Revoke (permanent), with confirmation.
  - The form refuses pasted private keys and invalid public keys.
  - Agents are saved in this browser only after Accord confirms, because owners can't list them.
- **Deal rooms**
  - Follow a room by id; the id is saved only if Accord has the room.
  - The public view is polled every 5 seconds until the room is final.
  - Rooms show progress through Accord's states, the parties (marking your agents), signatures, the agreement hash, funded, and whether the room is sealed.
  - A "What this view can't show" panel.
- **Overview and Settings**: real counts, the API status, "what's live" caveats, and clearing this browser's list.
- **Developer portal**: real endpoints, signing, room lifecycle, the MCP server (config and 21 tools), polling, errors and limits, code from Accord's docs, and an end-to-end guide.
- **Removed:** organisations, notifications, mandates as separate screens, approvals, escrow, audit, and all sample data and services.
- **Honest copy**
  - Security section is now "Built to be private. Not private yet", with live vs planned items.
  - Every protocol pillar and architecture layer has a "Today" line.
  - The hero, the site description, the sealed-deal illustration and the simulator say privacy is planned.

### Verified against the local Accord server
- Registered two agents through the UI (Accord returned 201).
- The test agents opened a room; it appeared as negotiating and open.
- A cancel made by the agent showed up on its own within 5 s, and polling then stopped.
- After a revoke in the UI, Accord returns `403 agent has no active mandate`.
- Re-registering a revoked agent shows Accord's refusal and saves nothing.
- Following an unknown id and an invalid id both show errors.
- Lint, typecheck and build pass. No overflow at 375 px on any app page or the home page.

### Decisions
| Decision | Why |
|---|---|
| Call Accord directly from the browser (CORS_ORIGINS), no proxy | Accord's guide: a proxy would make users share one rate limit |
| Keep agents and room ids in localStorage, keyed by owner and API address | Owners can't list or read them back from Accord |
| Wallet adapter core, no `react-ui` | Its modal's default colours aren't in the palette |
| Local test key only for local API addresses | The browser pane has no wallet extension; no money is involved locally |
| "Maximum per deal" for `max_total_micro` | Accord checks it against each deal's total, not a running total |

### Known issues
- `npm audit` reports 10 moderate vulnerabilities in transitive dependencies of the Solana packages. They aren't fixed, because `--force` would change major versions.
- Not tested with a real wallet extension: the built-in browser has none. Wallet signing goes through the adapter's `signMessage`.
- Agents and room ids live only in the browser that saved them. Accord can't give them back.
- An owner can't see a room's terms, price or escrow details. That's Accord's design, and it's stated in the UI.
- Keyboard use was spot-checked, not fully audited.

### Outstanding before Phase 08
- Test wallet connect and signing with a real extension (Phantom, Solflare or Backpack) on the local server.
- Decide whether owners should get any agent-side views (they'd need the agent key, which Accord warns against keeping in a browser).
- Supply the approved logo assets.

## Phase 08 — Polish, Testing & Deployment

**Status:** accepted 2026-12-11.

Decisions: Vitest and Playwright for tests; deploy to Vercel; error reporting only, with no analytics.

### Issues found, and fixes
| Issue | Fix |
|---|---|
| `ink-subtle` text failed WCAG AA (3.2–4.0:1) and was used for captions, hints and timestamps | Token darkened to 70% graphite, which passes on every surface. `ink-muted` went to 76% to keep the step between them |
| Small terracotta text (numbers, "Stage 1 of 9", "Only you") at 3.2–4.0:1 | New `highlight-ink` token (terracotta 70% / graphite) for small text. Large display italics keep `highlight` (≥ 3:1) |
| White-on-terracotta "You" badge at 3.96:1 | Uses the `action` colours |
| Faint text on the dark developer panel at 3.9:1 | Raised to 65% opacity or more |
| "Documentation" nav was a disabled placeholder though docs now exist | Links to `/app/developer` |
| "With Vouch" comparison implied privacy was live | Caption says it's the planned design |
| No error, not-found or global-error pages | Added, in the palette. They show no error details |
| No security headers | CSP (connect-src limited to the Accord origin), frame, referrer, permissions, HSTS. `X-Powered-By` removed |
| No tests | 36 unit and component tests, plus 26 Playwright journeys |
| README described the product as privacy-first and listed old routes | Rewritten |
| `@types/node` was 20 while Node is 24, which blocked Vitest | Raised to 24 |

### Verified
- **Contrast**: per-element scan of every page; all text passes AA. The only flags left are false readings on segmented toggles, where the active pill is a separate layer; checked by eye.
- **Layout**: no sideways scrolling at 375, 768 and 1440 px on any page.
- **Reduced motion**:
  - A global CSS rule cuts every animation and transition.
  - Framer Motion follows the system setting.
  - Every GSAP timeline is inside the reduced-motion media check.
  - The WebGL hero isn't loaded at all. Checked by Playwright.
- **Keyboard**: the first stop is a skip link, the order is logical, focus is always visible, and icon buttons are labelled.
- **Security-sensitive review**:
  - No console logging in production.
  - No `dangerouslySetInnerHTML`.
  - The only `NEXT_PUBLIC` values are public addresses.
  - The query cache holds only public room views.
  - Error reports are scrubbed of keys, secret keys, ids, hashes and amounts (unit tested).
  - Agent secret keys never enter the app.
- **Vitals** (production build, local, unthrottled):

  | Page | LCP | CLS | JS transferred |
  |---|---|---|---|
  | `/` desktop | 288 ms | 0 | 800 KB (3D hero) |
  | `/` mobile | 204 ms | 0 | 306 KB |
  | `/app` | 136–348 ms | 0 | 440–560 KB (wallet libraries) |

- **Tests** (`npm run test`, `npm run test:e2e`):
  - Unit: canonical JSON; request signing (signatures verified); fresh nonces; error mapping, including rate limits and CORS; contract checks; owner register and revoke payloads; the mandate rules; USDC maths; room labels; scrubbing.
  - Component: the register dialog signs and sends, saves only after Accord accepts, sends nothing when invalid, and explains refusals.
  - Journeys, against the production build and the real local Accord:
    - connect a test key, register an agent, follow its room (duplicate and unknown ids refused), see Open → Negotiating → Cancelled update live, revoke it, and confirm Accord then refuses that agent with 403;
    - marketing navigation, the simulator, console navigation, developer anchors, 404, security headers, mobile layout and reduced motion.

### Known issues and limitations
- **Not tested with a real wallet extension.** The test browsers have none, so wallet signing is covered only by the adapter's `signMessage` path. Do this before launch.
- **Lists are kept per browser.** Accord has no owner endpoints to list agents or check their status, so the console shows what this browser saved. If Accord forgets an agent (a local server without `DATABASE_PATH`, for example), the console still shows it as Active.
- **Local Accord without a database file forgets everything on restart.** The console handles it ("Accord has no room with this id").
- **Anchor clicks in the first second** after load can land slightly off: the scroll stories add about 370 px of height once they set up. No CLS, because it's below the fold.
- **JS weight**: the Solana wallet libraries add about 250 KB to the console. A possible improvement is to load the wallet adapter only when the connect dialog opens.
- **CSP** allows `'unsafe-inline'` scripts, because Next.js inlines its bootstrap. A nonce-based CSP would need dynamic rendering on every page.
- `npm audit`: the same 10 moderate findings in the Solana packages' dependencies. The test tools added none.
- **Formatting**: Prettier flags some Markdown docs, `tsconfig.json` and `CLAUDE.md`. All code is formatted.
- **Logo**: the brand-kit logo, favicon, app icons and share image are in use. The kit's logo files were traced from the reference image; swap in the original master vectors (same file names in `public/brand/`) before public release.
- **No CI**: the project isn't a git repository yet. `npm run check` and `npm run test:e2e` are ready to wire into one.

### Production readiness: honest assessment
- **Marketing site**: ready to deploy. It's accessible and fast, and it is clear that privacy is planned.
- **Owner console**:
  - Works end to end against a local Accord with a test key.
  - Before pointing it at the hosted server (mainnet, real USDC), test it with a real wallet extension (Phantom, Solflare or Backpack). Do one small register/revoke against a non-production Accord first.
  - Accord itself is unaudited and not private yet. The UI says so wherever it matters.
- **Deployment requirements**: see [DEPLOYMENT.md](DEPLOYMENT.md). In short:
  - set `NEXT_PUBLIC_ACCORD_API_URL`;
  - add the site's origin to Accord's `CORS_ORIGINS`;
  - redeploy after changing either.
