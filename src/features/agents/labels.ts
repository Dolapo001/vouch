import type { SavedAgent } from "@/features/owner/saved";
import type { ItemType, MandateRole } from "@/lib/accord/schemas";

export type AgentStatus = "active" | "expired" | "revoked";

export function agentStatus(a: SavedAgent, now: number): AgentStatus {
  if (a.revokedAt) return "revoked";
  if (now && now >= a.mandate.expires_at) return "expired";
  return "active";
}

export const statusInfo: Record<AgentStatus, { label: string; badge: "completed" | "draft" | "failed" }> = {
  active: { label: "Active", badge: "completed" },
  expired: { label: "Expired", badge: "draft" },
  revoked: { label: "Revoked", badge: "failed" },
};

export const roleLabel: Record<MandateRole, string> = { buyer: "Buys", seller: "Sells", both: "Buys and sells" };

export const itemLabel: Record<ItemType, string> = { api_credits: "API credits", compute: "Compute" };
