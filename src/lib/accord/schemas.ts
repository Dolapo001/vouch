import { z } from "zod";

/** Types from Accord's frontend.md and src/domain (repo @ 886ceb5). */

export const ROOM_STATES = [
  "open",
  "negotiating",
  "agreed",
  "funded",
  "delivered",
  "released",
  "disputed",
  "refunded",
  "expired",
  "cancelled",
] as const;
export type RoomState = (typeof ROOM_STATES)[number];
export const TERMINAL_STATES: readonly RoomState[] = ["released", "refunded", "expired", "cancelled"];

export const ITEM_TYPES = ["api_credits", "compute"] as const;
export type ItemType = (typeof ITEM_TYPES)[number];

export type MandateRole = "buyer" | "seller" | "both";

/** What the owner signs. Field names are Accord's. */
export type Mandate = {
  owner: string;
  agent: string;
  role: MandateRole;
  asset: string;
  max_total_micro?: string;
  min_total_micro?: string;
  allowed_items: ItemType[];
  allowed_counterparties: string[];
  expires_at: number;
  nonce: string;
};

export const publicRoomSchema = z.object({
  id: z.string(),
  buyer: z.string(),
  seller: z.string(),
  state: z.enum(ROOM_STATES),
  agreement_hash: z.string().nullable(),
  funded: z.boolean(),
  created_at: z.number(),
  sealed: z.boolean(),
  signatures: z.object({ buyer: z.string().optional(), seller: z.string().optional() }),
});
export type PublicRoom = z.infer<typeof publicRoomSchema>;

export const registerResponseSchema = z.object({ agent: z.string() });
export const revokeResponseSchema = z.object({ revoked: z.literal(true) });
export const healthSchema = z.object({ ok: z.literal(true) });

export const errorBodySchema = z.object({ error: z.object({ code: z.string(), message: z.string() }) });
