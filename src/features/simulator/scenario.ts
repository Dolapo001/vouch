import type { DealScenario } from "./types";

/**
 * Scripted scenario for the Deal Simulator. SIMULATED DATA: no deal,
 * encryption, confidential computation, signature, chain record or
 * settlement takes place. Parties are generic, not real companies.
 *
 * The private limits exist in this file because the simulation needs
 * them to be consistent. The UI only ever shows a limit to its owner's
 * own perspective.
 */
export const computeScenario: DealScenario = {
  id: "gpu-hours",
  title: "A compute purchase",
  subject: "500 GPU-hours of compute",
  parties: {
    buyer: {
      id: "buyer",
      role: "Buyer",
      agent: "Buyer agent",
      descriptor: "An AI research lab",
      mandate: [
        { label: "Quantity", value: "500 GPU-hours" },
        { label: "Delivery", value: "Within 30 days" },
        { label: "Counterparties", value: "Verified compute providers" },
        { label: "Highest price", value: "$2.40 / GPU-hour", private: true },
      ],
    },
    seller: {
      id: "seller",
      role: "Seller",
      agent: "Seller agent",
      descriptor: "A GPU cloud provider",
      mandate: [
        { label: "Capacity", value: "Up to 800 GPU-hours" },
        { label: "Earliest start", value: "In 7 days" },
        { label: "Counterparties", value: "Any verified buyer" },
        { label: "Lowest price", value: "$2.00 / GPU-hour", private: true },
      ],
    },
  },
  stages: [
    {
      id: "room",
      title: "Agents enter a deal room",
      short: "Deal room",
      status: "Deal room open",
      narrative:
        "The buyer's agent and the seller's agent meet in an encrypted deal room. Only the two of them can read what is said inside it.",
      events: [
        {
          id: "room-open",
          kind: "system",
          from: "vouch",
          title: "Deal room opened",
          detail: "An encrypted room for these two agents only.",
          visibleTo: ["buyer", "seller"],
        },
        {
          id: "room-join",
          kind: "system",
          from: "vouch",
          title: "Both agents joined",
          detail: "Each agent is tied to the business that authorised it.",
          visibleTo: ["buyer", "seller"],
        },
      ],
      inspect: {
        buyer: ["That it is dealing with a verified seller agent", "Its own mandate"],
        seller: ["That it is dealing with a verified buyer agent", "Its own mandate"],
        compute: ["Nothing yet. No terms have been submitted."],
        confidential: ["Everything said inside the room", "Both mandates"],
        onchain: ["Nothing"],
      },
    },
    {
      id: "mandates",
      title: "Each agent carries a mandate",
      short: "Mandates",
      status: "Mandates checked",
      narrative:
        "Each owner has signed a mandate: what to buy or sell, with whom, and the limits. The other side can see that a signed mandate exists, never what its limits are.",
      events: [
        {
          id: "mandates-checked",
          kind: "system",
          from: "vouch",
          title: "Mandates checked",
          detail: "Both mandates are signed by their owners and in force.",
          visibleTo: ["buyer", "seller"],
        },
        {
          id: "limits-sealed",
          kind: "compute",
          from: "vouch",
          title: "Limits sealed for the confidential check",
          detail: "Each side's price limit goes into the confidential compute step. It does not go to the other side.",
          visibleTo: ["compute"],
          sealedAs: "Sealed inputs submitted",
        },
      ],
      inspect: {
        buyer: ["Its own limits", "That the seller has a valid mandate, not its contents"],
        seller: ["Its own limits", "That the buyer has a valid mandate, not its contents"],
        compute: ["Two sealed price limits, held inside the enclave"],
        confidential: ["The buyer's highest price", "The seller's lowest price"],
        onchain: ["Nothing"],
      },
    },
    {
      id: "offer",
      title: "The buyer makes an offer",
      short: "Offer",
      status: "Negotiating",
      narrative:
        "The buyer's agent opens low. Before it is sent, the offer is checked against the buyer's own mandate, so the agent can't offer something its owner didn't allow.",
      events: [
        {
          id: "offer-1",
          kind: "offer",
          from: "buyer",
          title: "Offer: $1.80 / GPU-hour",
          detail: "500 GPU-hours, delivered within 30 days. Within the buyer's mandate.",
          visibleTo: ["buyer", "seller"],
        },
      ],
      inspect: {
        buyer: ["The offer it sent"],
        seller: ["The offer it received", "Not how far the buyer could go"],
        compute: ["Nothing new"],
        confidential: ["Both price limits", "Each agent's strategy"],
        onchain: ["Nothing"],
      },
    },
    {
      id: "counter",
      title: "The seller counters",
      short: "Counteroffer",
      status: "Negotiating",
      narrative:
        "The seller's agent answers high. Again, the counteroffer is checked against the seller's own mandate first.",
      events: [
        {
          id: "counter-1",
          kind: "counter",
          from: "seller",
          title: "Counteroffer: $2.60 / GPU-hour",
          detail: "500 GPU-hours, starting in 7 days. Within the seller's mandate.",
          visibleTo: ["buyer", "seller"],
        },
      ],
      inspect: {
        buyer: ["The counteroffer it received", "Not how low the seller could go"],
        seller: ["The counteroffer it sent"],
        compute: ["Nothing new"],
        confidential: ["Both price limits", "Each agent's strategy"],
        onchain: ["Nothing"],
      },
    },
    {
      id: "compute",
      title: "A confidential check for a deal",
      short: "Confidential check",
      status: "Deal possible",
      narrative:
        "Rather than haggle round after round, the agents ask the confidential compute step whether a deal is possible. It compares both sealed limits and proposes a price inside the range both allow. Only that result comes out.",
      events: [
        {
          id: "compute-run",
          kind: "compute",
          from: "compute",
          title: "Both limits compared",
          detail: "The two sealed limits overlap, so a deal is possible.",
          visibleTo: ["compute"],
          sealedAs: "Confidential check ran",
        },
        {
          id: "compute-result",
          kind: "compute",
          from: "compute",
          title: "Proposed: $2.25 / GPU-hour",
          detail: "500 GPU-hours, start in 7 days, total $1,125. Each side learns only that this fits its own limit.",
          visibleTo: ["buyer", "seller", "compute"],
        },
      ],
      inspect: {
        buyer: ["The proposed terms", "That they fit its own limit", "Not the seller's lowest price"],
        seller: ["The proposed terms", "That they fit its own limit", "Not the buyer's highest price"],
        compute: ["Both sealed limits, to compare them", "The proposed price it returns"],
        confidential: ["Both price limits, which never leave the enclave"],
        onchain: ["Nothing"],
      },
    },
    {
      id: "approve",
      title: "Both sides approve",
      short: "Approval",
      status: "Agreed",
      narrative: "Each agent accepts the proposed terms and both parties sign the agreement.",
      events: [
        {
          id: "sign-buyer",
          kind: "signature",
          from: "buyer",
          title: "Buyer signed",
          detail: "Agreement: 500 GPU-hours at $2.25, start in 7 days.",
          visibleTo: ["buyer", "seller"],
        },
        {
          id: "sign-seller",
          kind: "signature",
          from: "seller",
          title: "Seller signed",
          detail: "Same agreement, countersigned.",
          visibleTo: ["buyer", "seller"],
        },
      ],
      inspect: {
        buyer: ["The full agreed terms", "Both signatures"],
        seller: ["The full agreed terms", "Both signatures"],
        compute: ["Nothing further. Its job is done."],
        confidential: ["Both price limits", "The terms, from everyone but the two parties"],
        onchain: ["Nothing yet"],
      },
    },
    {
      id: "verify",
      title: "The agreement is recorded",
      short: "Verification",
      status: "Recorded",
      narrative:
        "A hash of the signed agreement is recorded on Solana. Anyone can see that an agreement exists; only the two parties can prove what it says. A hash is evidence, not a legal contract on its own.",
      events: [
        {
          id: "hash",
          kind: "chain",
          from: "chain",
          title: "Agreement hash recorded",
          detail: "Simulated hash 9f2c…41ab. Matches the agreement both parties signed.",
          visibleTo: ["buyer", "seller", "public"],
        },
      ],
      inspect: {
        buyer: ["The hash, and that it matches its copy of the agreement"],
        seller: ["The hash, and that it matches its copy of the agreement"],
        compute: ["Nothing"],
        confidential: ["The agreed terms behind the hash", "Both price limits"],
        onchain: ["A hash of the agreement", "Not the terms, price or parties' limits"],
      },
    },
    {
      id: "escrow",
      title: "Escrow, then delivery",
      short: "Escrow & delivery",
      status: "Funded · delivered",
      narrative:
        "The buyer funds escrow through a Privacy Ring from a fresh address used only for this deal. The amount and asset are hidden; the addresses are not, which is why they are fresh. The seller provisions the compute and delivery is attested.",
      events: [
        {
          id: "escrow-funded",
          kind: "escrow",
          from: "buyer",
          title: "Escrow funded: $1,125",
          detail: "Deposited through the Privacy Ring from a fresh, single-use address.",
          visibleTo: ["buyer", "seller"],
          publicTrace: "Shielded deposit into a Privacy Ring · amount and asset hidden",
        },
        {
          id: "delivered",
          kind: "attestation",
          from: "oracle",
          title: "Delivery attested",
          detail: "500 GPU-hours provisioned. Attested by the delivery oracle.",
          visibleTo: ["buyer", "seller"],
        },
      ],
      inspect: {
        buyer: ["Its deposit", "The delivery attestation"],
        seller: ["That escrow is funded", "The delivery attestation"],
        compute: ["Nothing"],
        confidential: ["The amount and asset in escrow", "The terms", "Both price limits"],
        onchain: ["That a shielded deposit happened", "The fresh addresses involved", "Not the amount or asset"],
      },
    },
    {
      id: "settle",
      title: "Settlement",
      short: "Settlement",
      status: "Settled",
      narrative:
        "With delivery attested, the Ring releases payment to the seller. The deal is complete. If an audit is ever needed, either party can grant a view key for this deal alone.",
      events: [
        {
          id: "released",
          kind: "escrow",
          from: "chain",
          title: "Payment released to seller",
          detail: "$1,125 released from the Privacy Ring.",
          visibleTo: ["buyer", "seller"],
          publicTrace: "Shielded withdrawal from a Privacy Ring · amount hidden",
        },
        {
          id: "closed",
          kind: "system",
          from: "vouch",
          title: "Deal complete",
          detail: "Neither walk-away price was ever revealed.",
          visibleTo: ["buyer", "seller"],
        },
      ],
      inspect: {
        buyer: ["The completed deal", "Its full record, which it can share by view key"],
        seller: ["The completed deal and its payment", "Its full record, which it can share by view key"],
        compute: ["Nothing further"],
        confidential: ["Both price limits, permanently", "Terms and amount, unless a party grants a view key"],
        onchain: ["An agreement hash", "A shielded deposit and withdrawal", "Nothing about price, amount or limits"],
      },
    },
  ],
};
