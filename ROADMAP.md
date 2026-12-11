# VOUCH — FRONTEND DEVELOPMENT ROADMAP

**Product:** Vouch
**Tagline:** Deals built on certainty.
**Brand direction:** Terracotta & Graphite
**Approach:** Phase-by-phase. A phase starts only after the previous one is reviewed and accepted.
**Primary stack:** Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, GSAP + ScrollTrigger, Lucide

## Progress overview

- [x] Phase 01 — Foundation & Design System *(accepted 2026-12-11)*
- [x] Phase 02 — Marketing Website & Hero Experience *(accepted 2026-12-11)*
- [x] Phase 03 — Interactive Protocol Experience *(accepted 2026-12-11)*
- [x] Phase 04 — Application Shell & Dashboard *(accepted 2026-12-11)*
- [x] Phase 05 — Core Product Interfaces *(accepted 2026-12-11)*
- [x] Phase 06 — Escrow, Audit & Developer Portal *(accepted 2026-12-11)*
- [x] Phase 07 — Backend Integration *(accepted 2026-12-11)*
- [x] Phase 08 — Polish, Testing & Deployment *(accepted 2026-12-11)*

Visual direction: [docs/DESIGN-SPEC.md](docs/DESIGN-SPEC.md) · Website experience: [docs/VISUAL-EXPERIENCE-SPEC.md](docs/VISUAL-EXPERIENCE-SPEC.md) · Progress log: [docs/PROGRESS.md](docs/PROGRESS.md)

## Brand palette (non-negotiable)

| Colour | Hex | Usage |
|---|---|---|
| Warm white | `#FAF7F2` | Primary background |
| Burnt terracotta | `#C45C43` | Primary actions and highlights |
| Dusty peach | `#E7B6A5` | Subtle secondary surfaces |
| Sand | `#E9E1D7` | Cards, borders, section backgrounds |
| Graphite | `#292C30` | Typography and strong surfaces |

No additional brand accents. No purple, electric blue, neon, or generic Web3 gradients. Use the approved Vouch logo as-is; never redesign or replace it.

---

## PHASE 01 — FOUNDATION & DESIGN SYSTEM

**Objective:** Establish the technical foundation and full visual design system before building any pages, supporting both the marketing site and the authenticated app.

### 1. Project foundation
- [x] Inspect existing repo (structure, dependencies, conventions) before changing anything
- [x] Next.js with App Router
- [x] TypeScript, strict config
- [x] Tailwind CSS
- [x] ESLint + code formatting (Prettier)
- [x] Framer Motion
- [x] GSAP + ScrollTrigger
- [x] Lucide icons
- [x] React Three Fiber — added in Phase 02 for the desktop hero only (lazy-loaded)

### 2. Design tokens
- [x] Five brand colours as tokens (Tailwind theme + CSS variables)
- [x] Spacing scale
- [x] Radius, border and shadow tokens (restrained — avoid over-rounded cards)
- [x] Motion tokens (durations, easings) with reduced-motion handling

### 3. Typography
- [x] Expressive editorial display face for marketing headlines
- [x] Clean, highly readable sans-serif for app interfaces
- [x] Type scale: sizes, weights, line heights, letter spacing

### 4. Reusable components
- [x] Buttons
- [x] Inputs
- [x] Selects
- [x] Badges
- [x] Tooltips
- [x] Modals
- [x] Dropdowns
- [x] Navigation components
- [x] Cards
- [x] Tabs
- [x] Tables
- [x] Empty states
- [x] Loading states
- [x] Toast notifications
- [x] All components: responsive, keyboard accessible, reduced-motion aware

### 5. Application architecture
- [x] Marketing website (route group + layout)
- [x] Authenticated application (route group + layout)
- [x] Shared UI components
- [x] Design tokens module
- [x] Feature-specific component folders
- [x] API / service layer
- [x] Types and validation schemas

### Open item
- [x] Approved logo files added to `public/brand/` (from the brand kit; swap for master vectors before release)

### Deliverables
- [x] Project architecture
- [x] Design tokens
- [x] Typography system
- [x] Reusable component library
- [x] Marketing and application layout foundations
- [x] Documentation explaining the structure
- [x] App runs and builds successfully; completed work reported

<details>
<summary>Agent prompt — Phase 01</summary>

You are a senior frontend architect and product designer building Vouch, a premium confidential business-deal infrastructure platform.

Your first task is to establish the frontend foundation and complete design system.

Before writing code, inspect the existing repository. Understand its current structure, installed dependencies, routing, existing components and conventions. Do not overwrite working functionality or introduce unnecessary dependencies.

Build a scalable Next.js App Router architecture using TypeScript and Tailwind CSS.

Implement Vouch's official design system using these exact colours: #FAF7F2 (Warm white), #C45C43 (Burnt terracotta), #E7B6A5 (Dusty peach), #E9E1D7 (Sand), #292C30 (Graphite). These colours are non-negotiable. Do not introduce purple, blue, neon or unrelated brand accents.

The visual identity must feel premium, editorial, innovative and enterprise-grade. Avoid generic SaaS templates, excessive rounded cards, generic Web3 styling and unnecessary gradients.

Build reusable design primitives, establish typography and spacing systems, and create a clear separation between marketing and application layouts.

The approved Vouch logo must be used as the brand asset. Do not redesign it or generate a replacement.

Ensure all components support responsive layouts, keyboard accessibility and reduced-motion preferences.

Do not start implementing the complete website yet.

Run the application, verify that it builds successfully and report the completed work before proceeding.
</details>

---

## PHASE 02 — MARKETING WEBSITE & HERO EXPERIENCE

**Objective:** Build the public website around the central story — **The Invisible Deal**. Explain through storytelling, not feature lists.

### 1. Navigation
- [x] Vouch logo
- [x] Protocol
- [x] How it works
- [x] Security
- [x] Developers
- [ ] Documentation *(shown as "Soon": destination not decided)*
- [x] Launch App CTA
- [x] Mobile navigation

### 2. Hero — The Invisible Deal
- [x] Two translucent architectural glass structures on opposite sides (two businesses)
- [x] Thin terracotta line forming between them
- [x] Subtle pointer-responsive motion (desktop only, not distracting)
- [x] Controlled depth, lighting, layered glass materials
- [x] Headline: "Business moves forward when trust moves with it."
- [x] Supporting headline: "But trust shouldn't require total transparency."
- [x] Supporting copy: "Vouch gives autonomous agents the infrastructure to negotiate and close business deals without exposing confidential commercial information."
- [x] CTAs: Explore Vouch · Read the protocol
- [x] Performant mobile version of the hero
- [x] Reduced-motion version of the hero

### 3. The problem
- [x] Headline: "You shouldn't have to reveal your hand to make a deal."
- [x] Visualise buyer's confidential budget
- [x] Visualise seller's minimum acceptable price
- [x] Visualise private commercial constraints
- [x] Visualise negotiating positions
- [x] Show these staying protected while parties still negotiate

### 4. Introducing Vouch
- [x] Vouch as the infrastructure between the two parties
- [x] Agent mandates
- [x] Confidential computation
- [x] Agreement verification
- [x] Private escrow
- [x] Selective auditability

### 5. How it works
- [x] Visual explanation of the deal lifecycle

### 6. Security and privacy
- [x] Security model and trust assumptions, stated honestly (no exaggerated claims)

### 7. Developer infrastructure
- [x] API and MCP connectivity introduction

### 8. Final CTA
- [x] "The future of business shouldn't require giving everything away."
- [x] CTA: Build with Vouch

### Scroll storytelling (GSAP + ScrollTrigger)
- [x] 1. Two businesses have an opportunity
- [x] 2. Both have sensitive commercial information
- [x] 3. Sharing everything creates vulnerability
- [x] 4. Vouch enables confidential agent negotiation
- [x] 5. Both reach agreement without exposing private boundaries

### Restrictions checklist
- [x] No purple gradients / electric blue
- [x] No robot illustrations, AI globes, excessive particles
- [x] No glass cards everywhere; no stock Web3 illustrations
- [x] Real explanatory copy — no placeholder text
- [x] No invented protocol capabilities or claims of operational features that aren't live

### Deliverables
- [x] Complete responsive landing page
- [x] Navigation and footer
- [x] Hero animation
- [x] All marketing sections
- [x] Responsive mobile experience
- [x] Working navigation and CTA links
- [x] Full page tested

<details>
<summary>Agent prompt — Phase 02</summary>

Build Vouch's complete public marketing website. The design concept is called "The Invisible Deal".

This is not a conventional SaaS landing page. It should feel like an editorial, architectural and cinematic experience for a serious financial infrastructure company.

Use the established Vouch design system from Phase 01.

The hero is the most important section. Create two opposing translucent architectural structures representing independent businesses. They should appear to exist in the same spatial environment, separated by a subtle distance. Introduce a thin terracotta connection between them. Use carefully controlled motion, depth, lighting and layered glass materials. The structures should respond subtly to pointer movement on desktop. Do not make the experience distracting.

Use GSAP and ScrollTrigger for meaningful scroll-driven storytelling. Use Framer Motion for UI transitions.

Create the remaining sections with a strong editorial layout, asymmetric compositions, generous whitespace and purposeful visual hierarchy. The website must communicate complex infrastructure in language understandable to a business owner, developer or investor. Use real explanatory copy, not generic placeholder text. Do not invent protocol capabilities or claim that features are operational when they are not.

Use the official logo and preserve the exact five-colour palette. Make the website fully responsive. Provide a reduced-motion experience and a performant mobile version of the hero.

Test the complete page before considering this phase finished.
</details>

---

### Additions from the Visual Experience Spec (docs/VISUAL-EXPERIENCE-SPEC.md)
- [x] Hero towers converge on scroll and seal (sticky stage, no scroll hijacking)
- [x] Clear optical glass in the hero: real refraction of a blueprint backdrop, edge reflections
- [x] Glass only where something sits behind it (soft light backdrops behind glass sections)
- [x] Effects placed per §8: spatial glass on the Vouch reveal, privacy layers on Problem, structured layout on Security, subtle glass on Developers
- [x] Interactive exploded architecture (six layers, select to bring forward, info panel, relationship line) for How it works
- [x] Glass border highlights shift with the pointer
- [x] Fine grain texture, used sparingly

## PHASE 03 — INTERACTIVE PROTOCOL EXPERIENCE

**Objective:** Interactive experiences that show what Vouch actually does. Centrepiece: the **Vouch Deal Simulator**.

### Feature 1: Vouch Deal Simulator
- [x] Prominent "Simulation" labelling — never implies a real deal was executed
- [x] Stage 1: Buyer and seller agents enter a deal room
- [x] Stage 2: Each agent has an authorised mandate
- [x] Stage 3: Buyer submits an offer
- [x] Stage 4: Seller submits a counteroffer
- [x] Stage 5: Confidential computation evaluates terms against both mandates
- [x] Stage 6: Both parties approve the resulting agreement
- [x] Stage 7: Agreement verification demonstrated
- [x] Stage 8: Escrow and delivery stages demonstrated
- [x] Stage 9: Settlement completed (simulated)
- [x] Forward progression + revisit completed stages
- [x] Inspect: what the buyer sees
- [x] Inspect: what the seller sees
- [x] Inspect: what the protocol can evaluate
- [x] Inspect: what remains confidential
- [x] Inspect: what is eventually recorded on-chain
- [x] Never expose either party's private negotiating limits
- [x] Feels like a premium financial environment, not a game

### Feature 2: Privacy visualisation
- [x] Buyer/seller perspective switcher
- [x] Information visible to the buyer
- [x] Information visible to the seller
- [x] Information processed in the confidential compute environment
- [x] Information recorded on-chain

### Feature 3: Interactive architecture explorer
- [x] Mandate layer
- [x] Agent negotiation layer
- [x] Confidential computation layer
- [x] Verification layer
- [x] Escrow and settlement layer
- [x] Audit layer
- [x] API and MCP infrastructure
- [x] Each layer: concise explanation panel + supporting visual

### Deliverables
- [x] Interactive Deal Simulator
- [x] Privacy comparison interface
- [x] Clickable architecture explorer
- [x] Responsive layouts
- [x] Clear simulated-data indicators
- [x] Components modular enough to reuse with real backend data later

<details>
<summary>Agent prompt — Phase 03</summary>

Build the interactive protocol experience for Vouch. This phase focuses on demonstrating the product rather than merely describing it.

The primary deliverable is an interactive Vouch Deal Simulator: a polished, self-contained simulated business transaction between a buyer agent and seller agent, covering mandate establishment, private negotiation, offer and counteroffer, confidential constraint evaluation, agreement approval, agreement verification, escrow, delivery attestation and settlement.

Provide clear stage progression and allow visitors to move forward and inspect completed stages. The visual interface should feel like a premium financial transaction environment, not a game.

Create a privacy inspection interaction. Visitors should be able to switch between buyer and seller perspectives and understand which information is available to each party. Never display another party's private commercial limits.

Create an interactive protocol architecture diagram with clickable layers. Selecting a layer should reveal an explanatory panel and its role in the transaction.

All data must be clearly marked as simulated. Do not claim that encryption, confidential computation, signatures, blockchain verification or settlement actually occurred.

Keep the components modular so that they can later be reused with real backend data.
</details>

---

## PHASE 04 — APPLICATION SHELL & DASHBOARD

**Objective:** The authenticated app — clarity, speed, precision, usability over expressiveness.

### Application shell
- [ ] Persistent sidebar (desktop)
- [ ] Responsive navigation (mobile)
- [ ] Top navigation
- [ ] Organisation selector
- [ ] User profile menu
- [ ] Notifications
- [ ] Breadcrumbs where appropriate
- [ ] Reusable page headers

### Sidebar destinations
- [x] Overview
- [x] Deal Rooms
- [x] Mandates
- [x] Agents
- [x] Escrow
- [x] Audit & Compliance
- [x] Developer
- [x] Settings

### Overview dashboard
- [x] Total deals / deal activity summary
- [x] Active negotiations
- [x] Pending approvals
- [x] Escrow activity
- [x] Recent transactions
- [x] Agent activity
- [x] Recent protocol events
- [x] All figures clearly labelled as **sample data**
- [x] No decorative charts that don't communicate useful information

### Reusable dashboard components
- [x] Metric cards
- [x] Activity lists
- [x] Status indicators (pending, completed, failed, processing)
- [x] Data tables
- [x] Empty, loading and error states

### Deliverables
- [x] Responsive application shell
- [x] Sidebar and navigation
- [x] Overview dashboard
- [x] Reusable dashboard components
- [x] Mock/sample-data service layer (swappable for real API)
- [x] Empty, loading and error states

<details>
<summary>Agent prompt — Phase 04</summary>

Build the authenticated Vouch application shell and dashboard. This is the operational interface of a confidential business-deal infrastructure platform. It must feel like serious financial infrastructure: precise, structured, dependable and highly usable.

Use the existing Vouch design system. Maintain the official colour palette: warm white background, graphite typography, terracotta for primary actions, sand for supporting surfaces, selective glass effects, clean data tables, strong information hierarchy.

Build a responsive application layout with persistent sidebar on desktop, responsive navigation on mobile, top navigation, organisation selector, user profile menu, notifications, breadcrumbs where appropriate, and theme-consistent reusable page headers.

Implement the Overview dashboard with realistic illustrative data, clearly identified as sample data. Create reusable metric cards, activity lists, status indicators, data tables and empty states. Ensure dashboard components distinguish between pending, completed, failed and processing states.

Do not create decorative charts that do not communicate useful information. Do not build fake backend functionality. The dashboard should use a clean mock-data layer that can be replaced with actual API services.
</details>

---

## PHASE 05 — CORE PRODUCT INTERFACES

**Objective:** Core operational interfaces for managing autonomous negotiations. Feature-based modules — each with its own components, types, validation and service layer. React Hook Form + Zod for forms.

### 1. Deal Rooms
- [x] Listing page: search, filters, status tabs, transaction summaries
- [x] Detail: deal identification
- [x] Detail: buyer and seller
- [x] Detail: participating agents / identities
- [x] Detail: mandate compliance status
- [x] Detail: negotiation timeline
- [x] Detail: offer and counteroffer progression
- [x] Detail: confidential computation status
- [x] Detail: approval status
- [x] Detail: agreement verification
- [x] Detail: escrow, delivery and transaction state
- [x] Never reveals protected commercial terms or the other party's limits

### 2. Mandates
- [ ] ⚠️ Confirm backend mandate contract before building fields *(no contract yet: built on the field list below, isolated in `features/mandates/types.ts` + `schemas.ts`)*
- [x] Create mandate
- [x] Inspect mandate
- [x] Update mandate
- [x] Revoke mandate (with confirmation dialog)
- [x] Fields (as supported): authorised agent, permitted counterparties, budget/transaction limits, permitted terms, validity period, approval requirements, revocation status
- [x] No invented fields or unsupported validation rules

### 3. Agents
- [x] Connected agents list
- [x] Agent identity
- [x] Assigned mandates
- [x] Connection status
- [x] Permissions
- [x] Recent activity
- [x] Agent configuration

### Cross-cutting
- [x] Loading, empty and error states
- [x] Success feedback
- [x] Confirmation dialogs for sensitive actions
- [x] Responsive layouts
- [x] Every button has implemented behaviour (mock data OK)

<details>
<summary>Agent prompt — Phase 05</summary>

Build Vouch's core product interfaces: Deal Rooms, Mandates and Agents. Create a modular feature-based implementation. Each feature must have its own components, types, validation and service layer.

DEAL ROOMS: Build a deal-room listing page with search, filters, status tabs and transaction summaries. Create a detailed deal-room interface showing participating parties, agent identities, mandate compliance status, negotiation progression, offer and counteroffer events, confidential computation status, agreement approval, agreement verification, and escrow and delivery progression. The interface must never expose confidential commercial limits or another party's protected information.

MANDATES: Build an interface for creating, inspecting, updating and revoking agent mandates. Support the mandate fields defined by the actual product and backend specification. Do not invent new fields or assume unsupported validation rules. Provide clear confirmation interactions for sensitive actions such as mandate revocation.

AGENTS: Build agent management screens showing connected agents, assigned mandates, permissions, connection status and activity.

Use clear state management and realistic sample data until the backend is integrated. All forms should use appropriate validation (React Hook Form and Zod where suitable). Provide loading, empty, error states, success feedback, confirmation dialogs and responsive layouts.

Do not implement buttons that only look functional. Every interaction must have an implemented behaviour, even if it operates on mock data at this stage.
</details>

---

## PHASE 06 — ESCROW, AUDIT & DEVELOPER PORTAL

**Objective:** Complete the remaining product interfaces.

### 1. Escrow
- [ ] Escrow overview page
- [ ] Deal-specific escrow detail page
- [x] Deal reference
- [x] Funding status
- [x] Escrow lifecycle
- [x] Release conditions
- [x] Delivery attestation status
- [x] Settlement status
- [x] Transaction history
- [x] States: pending, funded, released, disputed, failed (where supported)
- [x] Distinguish actual protocol states from illustrative/pending states

### 2. Audit & Compliance
- [x] Deal-specific audit records
- [x] Audit access requests
- [x] View-key authorisation
- [x] Access permissions
- [x] Access / audit history
- [x] Verification records
- [x] UI makes clear audit access is scoped to **one deal**, never unrestricted

### 3. Developer portal
- [x] API overview / introduction
- [x] Authentication — principles only; credential details marked pending
- [x] API reference (endpoint structure) — resource groups only; paths and schemas marked "Published with the API contract"
- [x] MCP integration
- [x] Webhooks
- [x] SDKs — states that none is published yet
- [x] Code examples
- [x] Integration guides
- [x] Reusable code-block component: syntax highlighting + copy button
- [x] No invented endpoints, SDK methods or auth flows

### Deliverables
- [x] Escrow pages
- [x] Audit and compliance pages
- [x] Developer portal
- [x] Reusable code-block component
- [x] Responsive layouts
- [x] Empty, loading and error states

<details>
<summary>Agent prompt — Phase 06</summary>

Build the remaining Vouch product interfaces: Escrow, Audit & Compliance and Developer Portal.

ESCROW: Create an escrow overview and deal-specific escrow detail page. Display the escrow lifecycle, funding status, delivery attestation, release conditions and settlement status. Make transaction states clear and distinguish actual protocol states from illustrative or pending states.

AUDIT & COMPLIANCE: Build a deal-specific audit interface. Represent selective auditability accurately. Support interfaces for audit access requests, view-key authorisation, deal-specific audit records, access permissions, audit history and verification records. Do not imply that a user can inspect every deal or access unrestricted commercial information.

DEVELOPER PORTAL: Build a developer experience for external agents and application developers. Include API introduction, authentication documentation, endpoint reference structure, MCP integration, webhooks, SDK sections, code examples and integration guides. Code blocks must support copying. Use realistic examples based on documented product interfaces. Do not invent working endpoints, SDK methods or authentication flows. Ensure all sections are navigable and responsive. The developer portal should feel like professional infrastructure documentation, not a generic marketing page.
</details>

---

## PHASE 07 — BACKEND INTEGRATION

**Objective:** Replace mock data with real backend functionality. **Starts only when backend API contracts are available.**

### Prerequisites
- [x] Backend docs received: Accord `frontend.md` from github.com/Adefolabi/accord @ 886ceb5, saved as [docs/backend/ACCORD-API.md](docs/backend/ACCORD-API.md) (no OpenAPI spec)
- [x] Authentication confirmed: ed25519 request signing by the agent key; owners sign mandates with a wallet
- [x] Real-time transport confirmed: none; poll `GET /rooms/:id`
- [x] Local Accord server runs from `../accord` (`CORS_ORIGINS=http://localhost:3000 npm run dev`, port 8787); owner flow checked end to end
- [x] Owner wallet signing: Solana wallet adapter (core packages, our own connect dialog)

### Decisions (2026-12-11)
- **The app is an owner console.** Owners register agents (sign a mandate with their wallet), revoke them, and follow rooms through `GET /public/rooms/:id`. Agents run outside the browser (MCP). No agent keys in the browser or the server.
- **Room ids are kept by the app.** `GET /rooms` lists rooms only for a signing agent, and there's no owner read of agents or mandates, so the console stores the agents it registered and the room ids the owner adds (in the browser).
- **Direct browser calls.** The server allows listed origins (`CORS_ORIGINS`); no proxy, so each user keeps their own rate limit.
- **Honest copy.** Accord isn't private yet: the price-zone engine is a readable stub, amounts and parties are public on chain, escrow is a Squads multisig. Screens showing real data say what's live; marketing marks privacy features as planned.
- **Remove what the API doesn't support:** organisations and the switcher, approvals, audit requests and view-key management, agent names, permissions and pausing, per-deal limits and the approval rule, offers and terms for owners, and the sample-data lists.
- **Build against the local server only.** The hosted server is mainnet with real USDC.

### Integration areas
- [x] Typed API client (`lib/accord`: signing, Zod-validated responses, plain-language errors)
- [x] Authentication: owner wallet signs mandates and revocations; local test key for the local server only
- [x] Organisation and account data: n/a in Accord (removed); owner = connected wallet
- [x] Deal-room retrieval: public view by id, polled. Creating rooms is the agents' job (not available to owners)
- [x] Negotiation events: state, signatures and agreement hash from the public view (owners can't read offers)
- [x] Mandate operations: register, sign new limits (re-register), revoke
- [x] Agent operations: register and revoke (Accord has no pause, names or listing)
- [x] Confidential computation status: not exposed to owners; the engine is a development stub (stated in the UI)
- [x] Agreement verification: hash and both signatures shown; hash check before signing documented for agents
- [x] Escrow information: funded flag from the public view (details are party-only)
- [x] Delivery attestation and settlement status: room states delivered / released / refunded / disputed
- [x] Audit access: n/a for owners (agents grant it); documented in the developer portal
- [x] API credentials and developer settings: Settings shows the API address, status and what the browser keeps

### Quality requirements
- [x] TanStack Query for server state
- [x] Request validation and response typing
- [x] Error handling, loading and empty states
- [x] Optimistic updates only where safe (none: every action waits for Accord)
- [x] Cache invalidation (room queries shared by key; polling stops on final states)
- [x] Pagination where supported (n/a: no owner list endpoints)
- [x] No secrets or sensitive credentials in client code
- [x] Nothing shown as successful until the backend confirms
- [x] Mock data removed (verified end to end against the local server)
- [x] Documentation updated

<details>
<summary>Agent prompt — Phase 07</summary>

Integrate the existing Vouch frontend with the actual backend APIs. Before implementation, inspect the backend documentation, OpenAPI specification, API schemas and authentication requirements. Do not invent endpoints, request fields, response fields or transaction states.

Create a typed API client and organise API interactions into feature-specific service modules. Implement authentication and session management, organisation and account data, deal-room retrieval and creation, negotiation events, mandate operations, agent operations, escrow information, delivery and settlement status, audit access, and developer settings.

Use TanStack Query for server state where appropriate. Implement request validation, response typing, error handling, loading states, empty states, optimistic updates only where safe, cache invalidation, pagination where supported, and appropriate authentication handling.

Never expose secret keys or sensitive credentials in client-side code. For real-time deal updates, inspect the backend's supported transport before implementing polling, WebSockets or server-sent events. Remove mock data only after the corresponding real integration is verified. Do not represent an operation as successful until the backend confirms success.
</details>

---

## PHASE 08 — POLISH, TESTING & DEPLOYMENT

**Objective:** Production quality. Inspect first, fix without unnecessary rewrites.

### Visual quality
- [x] Consistent typography
- [x] Correct colour usage (palette only; ink-muted/ink-subtle darkened and `highlight-ink` added for AA)
- [x] No broken layouts
- [x] Consistent spacing
- [x] Responsive behaviour (desktop, tablet, mobile): no overflow at 375 / 768 / 1440
- [ ] Correct logo usage: wordmark used consistently; approved logo assets still not supplied

### Performance
- [x] Optimised images (n/a: no raster images; SVG and WebGL only)
- [x] Lazy loading (WebGL hero loaded on demand, desktop only)
- [x] No unnecessary animation (console uses short UI transitions only)
- [x] Efficient rendering (WebGL paused off-screen; polling stops on final states)
- [x] Good Core Web Vitals, measured locally: CLS 0, LCP < 350 ms (no throttling; JS weight noted)

### Accessibility
- [x] Keyboard navigation (skip link, logical order, visible focus)
- [x] Accessible forms (labels, errors tied to fields, tested)
- [x] Screen-reader labels (icon buttons, landmarks, radiogroups)
- [x] Sufficient contrast: WCAG AA on every page (per-element scan)
- [x] Reduced-motion support verified (code audit + Playwright with reducedMotion)

### Testing
- [x] Component tests (mandate dialog)
- [x] Page and navigation tests
- [x] Form validation tests
- [x] Critical workflow tests (owner journey end to end)
- [x] API integration tests (mocked unit tests + real local Accord in e2e)
- [x] Mobile viewport testing

### Critical journeys
- [x] Marketing website navigation
- [x] Interactive Deal Simulator
- [x] Application navigation
- [x] Deal-room inspection
- [x] Mandate creation and management
- [x] Agent management
- [x] Escrow inspection (n/a: removed in Phase 07; funded flag covered by deal-room tests)
- [x] Audit access (n/a: removed in Phase 07; agents grant it, documented)
- [x] Developer portal interactions

### Security-sensitive review
- [x] No credentials or private commercial info in client state, logs or rendered UI (one documented exception: local-only test key)

### Deployment
- [x] Environment configuration
- [x] Lint, type check, tests and production build pass
- [x] Deployment setup (Vercel guide, security headers, engines)
- [x] Error monitoring (scrubbed reports, off until a collector URL is set)
- [x] Analytics where appropriate (none, by decision)

### Report
- [x] Issues discovered
- [x] Fixes implemented
- [x] Outstanding limitations
- [x] Deployment requirements
- [x] Honest production-readiness assessment

<details>
<summary>Agent prompt — Phase 08</summary>

Perform a complete production-readiness review of the Vouch frontend. Do not immediately redesign or rewrite existing components. First inspect the entire implementation and identify problems.

Review visual consistency, responsive layouts, navigation, component reuse, accessibility, performance, animation performance, API integration, error handling, and security-sensitive frontend behaviour.

Test all critical user journeys. Check desktop, tablet and mobile layouts. Verify that reduced-motion preferences work correctly. Check that no sensitive credentials or private commercial information are accidentally exposed through client-side state, logs or rendered interfaces.

Fix identified problems without introducing unnecessary architectural changes. Run linting, type checks, tests and the production build.

Document issues discovered, fixes implemented, outstanding limitations, deployment requirements, and a production-readiness assessment. Do not claim production readiness if critical features remain untested or incomplete.
</details>

---

## GLOBAL DEVELOPMENT RULES (every phase)

1. Always inspect the existing repository before modifying it.
2. Do not rebuild working functionality unnecessarily.
3. Maintain the approved Vouch logo and official colour palette.
4. Keep marketing and application experiences visually consistent.
5. Write modular, reusable and maintainable code.
6. Use TypeScript properly; avoid unnecessary `any`.
7. No placeholder buttons without functionality.
8. Do not invent backend endpoints or product capabilities.
9. Clearly label simulated data and illustrative transactions.
10. Do not expose confidential commercial information.
11. Prioritise responsive behaviour and accessibility.
12. Avoid unnecessary dependencies.
13. Run checks and verify the application after every phase.
14. Do not start the next phase until the current phase has been reviewed and accepted.
15. Maintain a project progress document (completed work, architectural decisions, known issues, outstanding tasks).

## FINAL DESIGN STANDARD

- **Marketing website:** expressive, cinematic, memorable.
- **Dashboard:** precise, calm, operational.
- **Developer portal:** technical, clean, credible.
- One brand identity across all three.

**Vouch — Deals built on certainty.**
