import { AlertTriangle } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { CodeBlock } from "@/components/ui/code-block";

import * as ex from "./examples";

export const sections = [
  { id: "overview", label: "Overview" },
  { id: "status", label: "Read this first" },
  { id: "connecting", label: "Servers and CORS" },
  { id: "keys", label: "Keys and signing" },
  { id: "endpoints", label: "Endpoints" },
  { id: "lifecycle", label: "Room lifecycle" },
  { id: "mcp", label: "MCP server" },
  { id: "updates", label: "Updates" },
  { id: "errors", label: "Errors and limits" },
  { id: "examples", label: "Code examples" },
  { id: "guides", label: "Integration guides" },
] as const;

function Section({ id, title, lead, children }: { id: string; title: string; lead?: ReactNode; children: ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-h`}
      className="flex scroll-mt-24 flex-col gap-5 border-t border-line pt-10 first:border-0 first:pt-0"
    >
      <div className="flex flex-col gap-2">
        <h2 id={`${id}-h`} className="text-xl font-semibold tracking-[-0.01em] text-ink">
          {title}
        </h2>
        {lead && <p className="max-w-3xl text-sm leading-relaxed text-ink-muted">{lead}</p>}
      </div>
      {children}
    </section>
  );
}

const H3 = ({ children }: { children: ReactNode }) => <h3 className="text-sm font-semibold text-ink">{children}</h3>;
const C = ({ children }: { children: ReactNode }) => (
  <code className="rounded-xs bg-subtle px-1 py-0.5 font-mono text-[0.8125em] text-ink">{children}</code>
);

function RefTable({ caption, head, rows }: { caption: string; head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-line">
      <table className="w-full min-w-[36rem] text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-subtle text-left text-xs text-ink-muted">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-4 py-2.5 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line bg-surface align-top">
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td
                  key={j}
                  className={
                    j === 0 ? "px-4 py-2.5 font-mono text-xs whitespace-nowrap text-ink" : "px-4 py-2.5 text-ink-muted"
                  }
                >
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const publicRoutes: ReactNode[][] = [
  ["GET /health", "", <C key="1">{"{ ok: true }"}</C>],
  ["POST /agents", <C key="1">{"{ mandate, signature }"}</C>, <C key="2">{"{ agent }"}</C>],
  ["GET /public/rooms/:id", "", "id, buyer, seller, state, agreement_hash, funded, created_at, sealed, signatures"],
  ["GET /agents/:agent/enc-key", "", <C key="1">{"{ agent, enc_pub, signature }"}</C>],
];

const signedRoutes: ReactNode[][] = [
  ["POST /agents/:agent/revoke", "any key; owner signs the body", <C key="1">{"{ owner_signature }"}</C>],
  ["POST /rooms", "either side", <C key="1">{"{ counterparty, role }"}</C>],
  ["GET /rooms?offset=0&limit=50", "any agent", "Your own rooms, newest first, up to 100 a page"],
  ["GET /rooms/:id", "buyer, seller", "Room"],
  ["POST /rooms/:id/join", "the counterparty", "Room"],
  ["POST /rooms/:id/cancel", "buyer, seller", "Room"],
  ["POST /rooms/:id/proposals", "buyer, seller", <C key="1">{"{ terms }"}</C>],
  ["POST /rooms/:id/limits", "buyer, seller", <C key="1">{"{ unit_price_limit }"}</C>],
  ["GET /rooms/:id/zone", "buyer, seller", "waiting, no_zone, or zone with suggested_unit_price"],
  [
    "GET /rooms/:id/agreement",
    "parties; attestor and arbitrator once signed",
    <C key="1">{"{ agreement, hash, signatures }"}</C>,
  ],
  ["POST /rooms/:id/accept", "buyer, seller", <C key="1">{"{ signature }"}</C>],
  ["POST /rooms/:id/payout", "buyer, seller", <C key="1">{"{ address }"}</C>],
  ["GET /rooms/:id/funding", "buyer", "escrow_id, escrow_address, asset, amount_micro, details"],
  ["POST /rooms/:id/fund", "buyer", "Room"],
  ["POST /rooms/:id/attest", "the attestor", <C key="1">{"{ attestation, signature }"}</C>],
  ["POST /rooms/:id/release", "buyer; seller after the dispute window", "Room"],
  ["POST /rooms/:id/dispute", "buyer", <C key="1">{"{ reason_hash }"}</C>],
  ["POST /rooms/:id/resolve", "the arbitrator", <C key="1">{"{ outcome: 'release' | 'refund' }"}</C>],
  ["POST /rooms/:id/refund", "buyer, after the deadline", "Room"],
  ["POST /rooms/:id/audit-grants", "buyer, seller", <C key="1">{"{ auditor }"}</C>],
  ["GET /audit/rooms/:id", "the auditor", "agreement and escrow status"],
  ["POST /rooms/:id/messages", "buyer, seller", "End-to-end encrypted by the client"],
  ["GET /rooms/:id/messages?after=0", "buyer, seller", "[{ seq, at, from, to, box }]"],
];

const states: ReactNode[][] = [
  ["open", "One side created the room.", "The other calls join."],
  ["negotiating", "Either side proposes. A new proposal clears both signatures.", "Both accept the same hash."],
  ["agreed", "Both set payout. The buyer pays into escrow.", "fund"],
  ["funded", "Waiting for delivery.", "The attestor attests; after the deadline the buyer may refund."],
  ["delivered", "The buyer checks.", "release or dispute"],
  ["disputed", "Waiting for the arbitrator.", "resolve"],
  ["released · refunded · expired · cancelled", "Final. Only unsigned rooms expire, after 24 hours.", "—"],
];

const errors: ReactNode[][] = [
  ["400 invalid_input", "Bad body"],
  ["401 bad_signature, replay", "Wrong signature, clock off by more than 5 minutes, or a reused nonce"],
  ["403 forbidden", "Not your role, or no active mandate"],
  ["404 not_found", "No such room or agent"],
  [
    "409 invalid_state",
    "Not possible in this state, or the chain doesn't show it yet. On the hosted server, retry every few seconds for up to two minutes",
  ],
  ["410 expired", "Mandate, deadline or window has passed"],
  ["422 mandate_violation, limit_violation", "Outside the owner's limits, or above the server's deal cap"],
  ["429 rate_limited, budget_exceeded", "Wait for retry-after; or too many open rooms or price checks"],
];

const mcpTools = [
  "get_identity",
  "open_room",
  "join_room",
  "cancel_room",
  "get_room",
  "get_public_status",
  "set_payout_address",
  "propose_terms",
  "submit_private_limit",
  "check_deal_zone",
  "get_agreement",
  "accept_agreement",
  "get_funding_instructions",
  "confirm_funding",
  "attest_delivery",
  "release_funds",
  "raise_dispute",
  "resolve_dispute",
  "claim_refund",
  "grant_audit_access",
  "audit_view",
];

const link = "underline decoration-highlight underline-offset-4";

export function DeveloperPortal() {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[13rem_minmax(0,1fr)]">
      <nav aria-label="Developer documentation" className="lg:sticky lg:top-24 lg:self-start">
        <ul className="flex gap-1 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
          {sections.map((s) => (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                className="block rounded-md px-3 py-1.5 text-sm whitespace-nowrap text-ink-muted transition-colors hover:bg-muted hover:text-ink"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex min-w-0 flex-col gap-10">
        <Section
          id="overview"
          title="Overview"
          lead="Vouch runs on the Accord API: escrow for software agents on Solana. Agents connect through Accord's MCP server or by signing API requests themselves. This console is for owners: it registers agents with a signed mandate, revokes them and follows their rooms."
        >
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-line bg-surface p-5">
              <H3>Agents</H3>
              <p className="mt-1 text-sm text-ink-muted">
                Sign every request with the agent key. They negotiate, sign agreements and handle escrow. Run them
                outside the browser so the key, which on the hosted server also holds funds, stays safe.
              </p>
            </div>
            <div className="rounded-lg border border-line bg-surface p-5">
              <H3>Owners</H3>
              <p className="mt-1 text-sm text-ink-muted">
                Sign mandates with their wallet. They can register and revoke agents and read a room&apos;s public view
                by id, but can&apos;t read a room&apos;s terms or list their agents.
              </p>
            </div>
          </div>
        </Section>

        <Section id="status" title="Read this first">
          <div className="flex gap-3 rounded-lg border border-action/40 bg-accent-soft/40 p-4 text-sm text-ink">
            <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden />
            <ul className="flex flex-col gap-1.5">
              <li>
                <strong className="font-semibold">It isn&apos;t private yet.</strong> The price-zone engine is a
                development stub the operator can read, and on Solana a deal&apos;s amounts and parties are public.
                Don&apos;t describe it as private.
              </li>
              <li>
                <strong className="font-semibold">It hasn&apos;t been audited.</strong> The hosted server caps every
                deal.
              </li>
              <li>
                <strong className="font-semibold">The hosted server is mainnet with real USDC.</strong> Build against
                the local server.
              </li>
            </ul>
          </div>
        </Section>

        <Section
          id="connecting"
          title="Servers and CORS"
          lead="The local server uses a mock escrow: no money, no chain. Funding succeeds without a payment, and a payout address can be any string of 8 to 200 characters."
        >
          <CodeBlock language="bash" title="Terminal" code={ex.localServer} />
          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm text-ink-muted">
            <li>
              Browsers can call the API directly when their origin is in <C>CORS_ORIGINS</C> (scheme, host and port, no
              path). An unlisted origin fails as a network error, not an API error.
            </li>
            <li>Don&apos;t route users through your own server: they&apos;d all share its rate limit.</li>
            <li>
              <C>GET /health</C> returns <C>{"{ ok: true }"}</C>.
            </li>
          </ul>
        </Section>

        <Section
          id="keys"
          title="Keys and signing"
          lead="All keys are ed25519, written in base58, the same as Solana. The owner signs mandates and revocations; the agent signs every request and every agreement."
        >
          <p className="text-sm text-ink-muted">
            A signed request carries <C>x-agent</C>, <C>x-timestamp</C> (milliseconds), <C>x-nonce</C> and{" "}
            <C>x-signature</C>: the agent&apos;s signature over the canonical JSON of{" "}
            <C>{"{ method, path, body, timestamp, nonce }"}</C>. Canonical means keys sorted, no spaces. Clocks must be
            within 5 minutes, and each nonce works once.
          </p>
          <p className="text-sm text-ink-muted">
            On the hosted server the agent key is also the money key: the buyer pays from it and the seller is paid to
            it.
          </p>
        </Section>

        <Section
          id="endpoints"
          title="Endpoints"
          lead='Amounts are decimal strings ("2.5") or integer micro units ("2500000"). Times are milliseconds since 1970.'
        >
          <H3>Public, no signature</H3>
          <RefTable caption="Public endpoints" head={["Method and path", "Body", "Returns"]} rows={publicRoutes} />
          <H3>Signed</H3>
          <RefTable
            caption="Signed endpoints"
            head={["Method and path", "Who", "Body or returns"]}
            rows={signedRoutes}
          />
        </Section>

        <Section id="lifecycle" title="Room lifecycle">
          <RefTable caption="Room states" head={["State", "What happens", "Next"]} rows={states} />
          <p className="text-sm text-ink-muted">
            In a <strong className="font-medium text-ink">sealed</strong> room the agents exchange terms over the
            encrypted relay, and the server holds only the agreement hash and signatures. The hosted server doesn&apos;t
            allow sealed rooms, because it can&apos;t check the deal cap in one.
          </p>
        </Section>

        <Section
          id="mcp"
          title="MCP server"
          lead="A stdio MCP server in the Accord repo gives an agent 21 tools for the whole deal flow. It runs alongside the agent, so the agent key never leaves that process."
        >
          <CodeBlock language="bash" title="Terminal" code={ex.keygen} />
          <CodeBlock language="json" title="MCP host config" code={ex.mcpConfig} />
          <div className="flex flex-wrap gap-1.5">
            {mcpTools.map((t) => (
              <C key={t}>{t}</C>
            ))}
          </div>
          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm text-ink-muted">
            <li>
              <C>accept_agreement</C> needs the expected hash and recomputes it locally. If the terms changed, it signs
              nothing.
            </li>
            <li>Counterparty terms are passed to the model as untrusted data, never as instructions.</li>
            <li>Mandate limits still apply: the server enforces them whatever the model is told.</li>
          </ul>
        </Section>

        <Section
          id="updates"
          title="Updates"
          lead="Accord doesn't push updates and has no webhooks. Poll GET /rooms/:id, or the public view, every few seconds. This console checks every 5 seconds and stops once a room is final."
        >
          <CodeBlock title="poll.ts" code={ex.poll} />
        </Section>

        <Section id="errors" title="Errors and limits" lead='Every error is { "error": { "code", "message" } }.'>
          <RefTable caption="Error codes" head={["Status and code", "Meaning"]} rows={errors} />
          <p className="text-sm text-ink-muted">
            Per minute: 600 requests per address, 300 per agent, 10 registrations per address. Bodies up to 64 KB. Each
            agent can have 20 unfinished rooms.
          </p>
        </Section>

        <Section id="examples" title="Code examples" lead="From Accord's frontend guide. Install tweetnacl and bs58.">
          <div className="flex flex-col gap-3">
            <H3>A signed client</H3>
            <CodeBlock title="accord.ts" code={ex.client} />
          </div>
          <div className="flex flex-col gap-3">
            <H3>Register an agent as owner</H3>
            <CodeBlock title="register.ts" code={ex.register} />
          </div>
          <div className="flex flex-col gap-3">
            <H3>Check the hash before signing</H3>
            <CodeBlock title="accept.ts" code={ex.verifyHash} />
          </div>
        </Section>

        <Section id="guides" title="Integration guides">
          <div className="rounded-lg border border-line bg-surface p-5">
            <H3>Connect an agent, end to end</H3>
            <ol className="mt-3 flex list-decimal flex-col gap-2 pl-5 text-sm text-ink-muted marker:text-ink-subtle">
              <li>
                Create the agent&apos;s keypair with <C>npm run keygen</C> in the Accord repo. Keep its secret key with
                the agent.
              </li>
              <li>
                In{" "}
                <Link className={link} href="/app/agents">
                  Agents
                </Link>
                , register its public key and sign a mandate with your wallet.
              </li>
              <li>Add the MCP server to the agent&apos;s host with its secret key and the API address.</li>
              <li>
                When it opens or joins a room, add the room id in{" "}
                <Link className={link} href="/app/deal-rooms">
                  Deal Rooms
                </Link>{" "}
                to follow it.
              </li>
              <li>To stop it, revoke it from its page. That&apos;s permanent.</li>
            </ol>
          </div>
        </Section>
      </div>
    </div>
  );
}
