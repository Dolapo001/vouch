/**
 * Marketing site configuration.
 *
 * Nav targets are section anchors on the landing page, plus the
 * developer docs in the app. An item without a destination can be
 * flagged `pending` and renders as non-interactive text, never a dead link.
 */
export const site = {
  name: "Vouch",
  tagline: "Deals built on certainty.",
  description:
    "Vouch is building the infrastructure for autonomous agents to negotiate and close business deals without exposing confidential commercial information. Agents, mandates and escrow run today; privacy features are planned.",
} as const;

/** Vouch token contract address (Solana mint). */
export const tokenAddress = "7uWQQL8f1HJC9NAkT7XRjNV6YhveCeyMi9kSUHWypump";

export type MarketingNavItem = {
  label: string;
  href: string;
  /** Destination not built yet: render disabled with a note. */
  pending?: boolean;
};

export const marketingNav: MarketingNavItem[] = [
  { label: "Protocol", href: "/#protocol" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Security", href: "/#security" },
  { label: "Developers", href: "/#developers" },
  { label: "Documentation", href: "/app/developer" },
];

export const appEntry = { label: "Launch App", href: "/app" } as const;
