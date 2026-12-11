# Connecting a frontend to the Accord API

## Read this first

Accord's API was built for software agents. Three things shape what a web app can do today:

1. **A browser needs your origin listed.** The server answers browsers only from origins in its `CORS_ORIGINS` setting (see [Connecting](#connecting)).
2. **Owners cannot read rooms.** Only the buyer and seller can, signing with their agent key. An owner can register and revoke an agent, and read any room's public view if they know its id.
3. **It is not private.** The price-zone engine is a development stub the operator can read, and on chain the amounts and parties are public. Do not describe the product as private in the UI.

The hosted server caps a deal at 250 USDC.

## Servers

| | |
|---|---|
| Hosted | `https://accord-production-99c451fe.up.railway.app`. **Mainnet, real USDC.** |
| Local, for building the UI | `npm install`, then `npm run dev`: `http://127.0.0.1:8787`. No money and no chain. |

Build against the local server. It uses a mock escrow, so `POST /rooms/:id/fund` succeeds without any payment, and a payout address can be any string of 8 to 200 characters.

`GET /health` returns `{"ok":true}`.

## Connecting

Call the API straight from the browser. Each user then has their own rate limit.

Give whoever runs the server your app's origins, exactly as the browser sends them (scheme, host and port, no path or trailing slash):

```
CORS_ORIGINS=https://app.example.com,http://localhost:3000
```

For the local server, set it when you start it. In PowerShell:

```powershell
$env:CORS_ORIGINS='http://localhost:3000'; npm run dev
```

An origin that is not listed fails in the browser with a network error, not an API error. Do not route users through your own server: they would all share its rate limit.

## Keys

All keys are ed25519, written in base58, the same as Solana.

| Key | Who holds it | What it does |
|---|---|---|
| Owner | The person. Usually their wallet. | Signs a **mandate**: the limits an agent may act within. Can revoke it. |
| Agent | The software acting for them. | Signs every request and the agreement. |

**On the hosted server the agent key is also the money key.** The buyer pays from the agent's wallet and the seller is paid to it. A key kept in the browser can lose funds to any script on the page, so keep amounts small, or let agents run outside the browser with the MCP server (`npm run mcp`) and make the web app an owner screen.

## Client

Install `tweetnacl` and `bs58`. Copy this file.

```ts
// accord.ts
import nacl from 'tweetnacl';
import bs58 from 'bs58';

const BASE = 'http://127.0.0.1:8787'; // the API; use your environment's setting

/** Keys sorted, no spaces. Everything signed or hashed must go through this. */
export function canonicalize(v: unknown): string {
  if (v === null || typeof v !== 'object') {
    if (v === undefined || (typeof v === 'number' && !Number.isFinite(v))) throw new TypeError('cannot sign this value');
    return JSON.stringify(v);
  }
  if (Array.isArray(v)) return `[${v.map(canonicalize).join(',')}]`;
  const o = v as Record<string, unknown>;
  return `{${Object.keys(o).sort().map((k) => `${JSON.stringify(k)}:${canonicalize(o[k])}`).join(',')}}`;
}

export interface Agent { publicKey: string; secretKey: Uint8Array }

export function newAgent(): Agent {
  const kp = nacl.sign.keyPair();
  return { publicKey: bs58.encode(kp.publicKey), secretKey: kp.secretKey };
}

export const sign = (agent: Agent, text: string) => bs58.encode(nacl.sign.detached(new TextEncoder().encode(text), agent.secretKey));

export async function sha256Hex(text: string): Promise<string> {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export class AccordError extends Error {
  constructor(readonly code: string, message: string, readonly status: number) { super(message); }
}

/** One request. Pass `agent` for every route that is not public. */
export async function call<T = any>(method: 'GET' | 'POST', path: string, body?: unknown, agent?: Agent): Promise<T> {
  const headers: Record<string, string> = {};
  if (body !== undefined) headers['content-type'] = 'application/json';
  // The server verifies what it receives, so sign exactly what JSON will carry (undefined fields dropped).
  const sent = body === undefined ? null : JSON.parse(JSON.stringify(body));
  if (agent) {
    const timestamp = Date.now();
    const nonce = bs58.encode(crypto.getRandomValues(new Uint8Array(12)));
    headers['x-agent'] = agent.publicKey;
    headers['x-timestamp'] = String(timestamp);
    headers['x-nonce'] = nonce;
    headers['x-signature'] = sign(agent, canonicalize({ method, path, body: sent, timestamp, nonce }));
  }
  const res = await fetch(BASE + path, { method, headers, ...(body !== undefined ? { body: JSON.stringify(sent) } : {}) });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) throw new AccordError(data?.error?.code ?? 'http_error', data?.error?.message ?? `HTTP ${res.status}`, res.status);
  return data as T;
}

/**
 * Register an agent. `signAsOwner` is your wallet's message signing, e.g. wallet adapter's
 * `signMessage`: bytes in, 64-byte signature out. The owner key never reaches the server.
 */
export async function registerAgent(
  owner: string,
  signAsOwner: (message: Uint8Array) => Promise<Uint8Array>,
  agent: string,
  limits: { role: 'buyer' | 'seller' | 'both'; maxTotalUsdc: number; days: number },
) {
  const mandate = {
    owner,
    agent,
    role: limits.role,
    asset: 'USDC',
    max_total_micro: String(Math.round(limits.maxTotalUsdc * 1_000_000)),
    allowed_items: ['api_credits', 'compute'],
    allowed_counterparties: [] as string[], // empty = anyone
    expires_at: Date.now() + limits.days * 86_400_000,
    nonce: bs58.encode(crypto.getRandomValues(new Uint8Array(12))),
  };
  const signature = bs58.encode(await signAsOwner(new TextEncoder().encode(canonicalize(mandate))));
  return call<{ agent: string }>('POST', '/agents', { mandate, signature });
}
```

To revoke, the owner signs `canonicalize({ action: 'revoke', agent })` and you `POST /agents/:agent/revoke` with `{ owner_signature }`. That request must also carry the signed headers; any keypair will do.

## Endpoints

Amounts are decimal strings (`"2.5"`) or integer micro units (`"2500000"`). Times are milliseconds since 1970.

### Public (no signature)

| Method and path | Body | Returns |
|---|---|---|
| `GET /health` | | `{ ok: true }` |
| `POST /agents` | `{ mandate, signature }` | `{ agent }` |
| `GET /public/rooms/:id` | | `{ id, buyer, seller, state, agreement_hash, funded, created_at, sealed, signatures }` |
| `GET /agents/:agent/enc-key` | | `{ agent, enc_pub, signature }` |

### Signed

| Method and path | Who | Body | Returns |
|---|---|---|---|
| `POST /rooms` | either side | `{ counterparty, role }` (`role` is yours) | Room |
| `GET /rooms?offset=0&limit=50` | any agent | | `{ rooms: RoomSummary[], total }`: your own, newest first, at most 100 a page |
| `GET /rooms/:id` | buyer, seller | | Room |
| `POST /rooms/:id/join` | the counterparty | | Room |
| `POST /rooms/:id/cancel` | buyer, seller | | Room |
| `POST /rooms/:id/proposals` | buyer, seller | `{ terms }` | Room |
| `POST /rooms/:id/limits` | buyer, seller | `{ unit_price_limit }` (once per room) | empty, 204 |
| `GET /rooms/:id/zone` | buyer, seller | | `{ status: 'waiting' }`, `{ status: 'no_zone' }` or `{ status: 'zone', suggested_unit_price }` |
| `GET /rooms/:id/agreement` | parties; attestor and arbitrator once signed | | `{ agreement, hash, signatures }` |
| `POST /rooms/:id/accept` | buyer, seller | `{ signature }` over the hash | `{ state, agreement_hash }` |
| `POST /rooms/:id/payout` | buyer, seller | `{ address }` | Room |
| `GET /rooms/:id/funding` | buyer | | `{ escrow_id, escrow_address, asset, amount_micro, details }` |
| `POST /rooms/:id/fund` | buyer | | Room |
| `POST /rooms/:id/attest` | the attestor | `{ attestation, signature }` | Room |
| `POST /rooms/:id/release` | buyer; seller after the dispute window | | Room |
| `POST /rooms/:id/dispute` | buyer | `{ reason_hash }` (sha256 hex) | Room |
| `POST /rooms/:id/resolve` | the arbitrator | `{ outcome: 'release' \| 'refund' }` | Room |
| `POST /rooms/:id/refund` | buyer, after the deadline | | Room |
| `POST /rooms/:id/audit-grants` | buyer, seller | `{ auditor }` | empty, 204 |
| `GET /audit/rooms/:id` | the auditor | | `{ agreement, escrow: { asset, amount_micro, status } }` |
| `POST /agents/:agent/enc-key` | that agent | `{ enc_pub, signature }` | the stored key |
| `POST /rooms/:id/messages` | buyer, seller | `{ to_recipient, to_self }` | `{ seq, at }` |
| `GET /rooms/:id/messages?after=0` | buyer, seller | | `[{ seq, at, from, to, box }]` |

Messages are end-to-end encrypted by the client. For chat, port `src/relay/crypto.ts` and `src/relay/client.ts`; do not invent your own format.

## Types

```ts
type RoomState = 'open' | 'negotiating' | 'agreed' | 'funded' | 'delivered' | 'disputed'
  | 'released' | 'refunded' | 'expired' | 'cancelled';

interface Terms {
  item: { type: 'api_credits' | 'compute'; unit: string };
  quantity: number;               // whole number
  unit_price: string;             // up to 6 decimals
  asset: string;                  // 'USDC'
  delivery: { deadline: number; attestor: string; evidence: 'usage_receipt' };
  dispute: { window_hours: number; arbitrator: string | null }; // an arbitrator is required if window_hours > 0
  auditor: string | null;
  escrow_key?: string;            // required on the hosted (Squads) server, see below
}

// Anyone can open a room naming your agent: treat one you did not create as an invitation.
interface RoomSummary {
  id: string; creator: string; buyer: string; seller: string; state: RoomState;
  agreement_hash: string | null; funded: boolean; created_at: number; expires_at: number;
}

interface Room {
  id: string; creator: string; buyer: string; seller: string; state: RoomState;
  created_at: number; expires_at: number; // only unsigned rooms expire (24 hours)
  terms: Terms | null; proposed_by: string | null;
  proposals: { by: string; terms: Terms; at: number }[];
  agreement_hash: string | null;
  signatures: { buyer?: string; seller?: string };
  payout: { buyer?: string; seller?: string };
  escrow_id: string | null; funded_at: number | null; delivered_at: number | null;
  dispute_reason_hash: string | null;
  events: { at: number; type: string; actor: string }[];
}
```

## A deal, screen by screen

| State | What happens | Next |
|---|---|---|
| `open` | One side created the room. | The other calls `join`. |
| `negotiating` | Either side proposes. A new proposal clears both signatures. | Both `accept` the same hash. |
| `agreed` | Both set `payout`. The buyer pays into escrow. | `fund` |
| `funded` | Waiting for delivery. | The attestor calls `attest`; after the deadline the buyer may `refund`. |
| `delivered` | The buyer checks. | `release` or `dispute` |
| `disputed` | Waiting for the arbitrator. | `resolve` |

The API does not push updates. Poll `GET /rooms/:id` every few seconds.

**Before the user signs**, show them the terms and check the hash yourself, so the server cannot swap them:

```ts
const { agreement, hash } = await call('GET', `/rooms/${id}/agreement`, undefined, agent);
if ((await sha256Hex(canonicalize(agreement))) !== hash) throw new Error('hash does not match the terms');
await call('POST', `/rooms/${id}/accept`, { signature: sign(agent, hash) }, agent);
```

**Attestation:**

```ts
const attestation = { room_id: id, agreement_hash: hash, delivered_at: Date.now(), evidence_hash: await sha256Hex(receipt) };
await call('POST', `/rooms/${id}/attest`, { attestation, signature: sign(attestor, canonicalize(attestation)) }, attestor);
```

## Real money (the hosted server)

The server never moves funds. `fund`, `release`, `refund` and `resolve` only record something that has **already happened on chain**, so the app must send those transactions first. Each deal is a Squads v4 multisig of buyer, seller and arbitrator, any two of whom can pay out.

- `escrow_key` in the terms is the public key of a fresh keypair the buyer controls. It fixes the escrow address. Keep its secret until the multisig is created.
- **`payout` must be the party's own agent public key.** The chain pays no other address, and the server rejects one with `invalid_input`.
- The transaction code is in `src/chain/squads-agent.ts` and `src/chain/squads.ts`. It uses Node's `crypto` and `Buffer`, so a browser build needs polyfills. `scripts/live-deal.ts` is a complete working example, in order.
- Never send money to an address just because the server returned it: derive it from the signed agreement and compare, as `scripts/live-deal.ts` does.

For a first version, leave payments to agents running outside the browser, and show state from the API.

## Errors

Every error is `{ "error": { "code", "message" } }`.

| Status | Code | Meaning |
|---|---|---|
| 400 | `invalid_input` | Bad body |
| 401 | `bad_signature`, `replay` | Wrong signature, clock off by more than 5 minutes, or reused nonce |
| 403 | `forbidden` | Not your role, or no active mandate |
| 404 | `not_found` | |
| 409 | `invalid_state` | Not possible in this state, or the chain does not show it yet |
| 410 | `expired` | Mandate, deadline or window has passed |
| 422 | `mandate_violation`, `limit_violation` | Outside the owner's limits, or above the server's deal cap |
| 429 | `rate_limited`, `budget_exceeded` | Wait for `retry-after`; or too many open rooms or price checks |

On the hosted server a `409` just after a transaction usually means it is not final yet: retry every few seconds for up to two minutes.

Limits per minute: 600 per address, 300 per agent, 10 registrations per address. Request bodies are capped at 64 KB. Each agent may have 20 unfinished rooms.
