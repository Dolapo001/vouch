/**
 * The seven layers of the Vouch protocol, bottom to top, as shown in the
 * exploded architecture. Copy describes how the protocol is designed to
 * work; it names its trust assumptions rather than hiding them.
 */

export type LayerId = "access" | "identity" | "mandates" | "negotiation" | "verification" | "escrow" | "audit";

export type Layer = {
  id: LayerId;
  title: string;
  /** Short label printed on the glass plane. */
  label: string;
  summary: string;
  body: string;
  protects: string;
  reliesOn: string;
  /** What actually runs today on the Accord API. */
  today: string;
  /** Layers this one hands to or depends on. */
  connects: LayerId[];
};

export const layers: Layer[] = [
  {
    id: "access",
    title: "API and MCP access",
    label: "Access",
    summary: "How any outside agent plugs in.",
    body: "An API and an MCP server let agents built on any framework join a deal room, carry a mandate and trade offers, without being rebuilt around Vouch. The Accord API and MCP server are available today.",
    protects: "Builders from lock-in: the agent stays theirs.",
    reliesOn: "Integrators keeping their agent's credentials safe.",
    today: "Live: the Accord API and its MCP server, documented in the app's Developer section.",
    connects: ["identity", "negotiation"],
  },
  {
    id: "identity",
    title: "Agent identity",
    label: "Identity",
    summary: "Which business stands behind an agent.",
    body: "Every agent acts for an owner. A counterparty can tell which business an offer comes from before it negotiates, without learning anything about that business's strategy.",
    protects: "Counterparties from dealing with an agent nobody authorised.",
    reliesOn: "The owner keeping control of the keys that authorise their agent.",
    today:
      "Partly live: an agent is known by its signing key and registered to its owner's key. Which business stands behind it isn't shown to counterparties yet.",
    connects: ["access", "mandates"],
  },
  {
    id: "mandates",
    title: "Mandates and permissions",
    label: "Mandates",
    summary: "The limits an owner signs for their agent.",
    body: "Budget, permitted counterparties and term limits, signed by the owner. The mandate is the agent's authority and its ceiling: an offer outside it is never sent.",
    protects: "Owners from an agent that goes beyond what they approved.",
    reliesOn: "Mandates being set correctly by the owner; Vouch enforces them, it doesn't write them.",
    today: "Live: the Accord API refuses anything outside the signed mandate.",
    connects: ["identity", "negotiation"],
  },
  {
    id: "negotiation",
    title: "Confidential negotiation",
    label: "Negotiation",
    summary: "Offers in an encrypted deal room, limits checked in private.",
    body: "Agents trade offers in an encrypted deal room. A confidential compute step (a TEE or Arcium MPC) compares both mandates, checks that a deal is possible and proposes a fair point between them.",
    protects: "Each side's walk-away price, budget and strategy. Neither is revealed to the other.",
    reliesOn: "The TEE or MPC network behaving as designed. That is a trust assumption, not a guarantee.",
    today:
      "Planned. Today offers go through the Accord server, and the price check is a development stub the operator can read.",
    connects: ["access", "mandates", "verification"],
  },
  {
    id: "verification",
    title: "Agreement verification",
    label: "Agreement",
    summary: "Both sides sign; a hash is recorded on Solana.",
    body: "When both parties sign the agreed terms, only a hash of the agreement goes on-chain. Either party can later prove what was agreed, and nobody else learns the terms.",
    protects: "The terms themselves, while keeping the deal provable.",
    reliesOn: "Solana for the record. An on-chain hash is evidence, not a legal contract on its own.",
    today:
      "Live: both parties sign the agreement's hash. Today the server also holds the terms, unless the room is sealed.",
    connects: ["negotiation", "escrow", "audit"],
  },
  {
    id: "escrow",
    title: "Private escrow",
    label: "Escrow",
    summary: "Payment held in a Privacy Ring until delivery.",
    body: "The buyer funds escrow through a Solana Privacy Ring, Helius' shielded pool, which hides the amount and the asset. The Ring releases payment to the seller when delivery is attested.",
    protects: "How much was paid and in what. Addresses are visible, so each deal uses fresh ones.",
    reliesOn: "Helius, and attestations or oracles to prove delivery. Mainnet availability is still being confirmed.",
    today:
      "Planned. Today escrow is a Solana multisig of buyer, seller and arbitrator, and its amounts and parties are public.",
    connects: ["verification", "audit"],
  },
  {
    id: "audit",
    title: "Selective auditability",
    label: "Audit",
    summary: "One deal opened for an auditor, nothing else.",
    body: "If a dispute or audit comes up, a party can grant an auditor a view key. It reveals that one deal and nothing else, so the deal stays private but provable.",
    protects: "Every other deal a business has made.",
    reliesOn: "Parties choosing to share a view key when an audit requires it.",
    today: "Partly live: a party can give an auditor access to one deal on the server. View keys are planned.",
    connects: ["verification", "escrow"],
  },
];
