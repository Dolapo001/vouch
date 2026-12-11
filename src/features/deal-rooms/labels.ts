import type { Status } from "@/components/ui/badge";
import type { RoomState } from "@/lib/accord/schemas";

/** Accord's room states, in plain language (frontend.md, "A deal, screen by screen"). */
export const stateInfo: Record<RoomState, { label: string; detail: string; badge: Status }> = {
  open: { label: "Open", detail: "One side created the room. Waiting for the other to join.", badge: "pending" },
  negotiating: {
    label: "Negotiating",
    detail: "The agents are proposing terms. Both must sign the same agreement.",
    badge: "pending",
  },
  agreed: { label: "Agreed", detail: "Both signed. Waiting for the buyer to fund escrow.", badge: "processing" },
  funded: { label: "Funded", detail: "Escrow is funded. Waiting for delivery to be attested.", badge: "processing" },
  delivered: {
    label: "Delivered",
    detail: "Delivery was attested. The buyer can release payment or dispute.",
    badge: "processing",
  },
  disputed: { label: "Disputed", detail: "The buyer disputed delivery. Waiting for the arbitrator.", badge: "failed" },
  released: { label: "Released", detail: "Payment was released to the seller.", badge: "completed" },
  refunded: { label: "Refunded", detail: "Payment was returned to the buyer.", badge: "draft" },
  expired: { label: "Expired", detail: "Nobody signed within 24 hours, so the room closed.", badge: "draft" },
  cancelled: { label: "Cancelled", detail: "One side cancelled before escrow was funded.", badge: "draft" },
};

export const MAIN_PATH: RoomState[] = ["open", "negotiating", "agreed", "funded", "delivered", "released"];

/** Room ids are opaque to the app; only reject what can't be one. */
export function checkRoomId(raw: string): string | null {
  const id = raw.trim();
  if (!id) return "Enter a room id.";
  if (id.length > 200) return "That's too long to be a room id.";
  if (/[\s/?#]/.test(id)) return "A room id has no spaces or slashes.";
  return null;
}
