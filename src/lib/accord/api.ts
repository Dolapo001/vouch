import bs58 from "bs58";

import { canonicalize, randomNonce, utf8 } from "./canonical";
import { accordCall, throwawaySigner } from "./client";
import { healthSchema, publicRoomSchema, registerResponseSchema, revokeResponseSchema, type Mandate } from "./schemas";

/** Signs bytes with the owner's key (their wallet). Returns a 64-byte signature. */
export type OwnerSigner = (message: Uint8Array) => Promise<Uint8Array>;

export type MandateInput = Omit<Mandate, "owner" | "agent" | "nonce" | "asset">;

/** Only the endpoints an owner can use. Agents use the rest, outside the browser. */
export const accord = {
  health: () => accordCall("GET", "/health", healthSchema),

  /** POST /agents with an owner-signed mandate. Registering again replaces the agent's mandate. */
  registerAgent: async (owner: string, agent: string, limits: MandateInput, signAsOwner: OwnerSigner) => {
    const mandate: Mandate = { owner, agent, asset: "USDC", ...limits, nonce: randomNonce() };
    const signature = bs58.encode(await signAsOwner(utf8(canonicalize(mandate))));
    const res = await accordCall("POST", "/agents", registerResponseSchema, { body: { mandate, signature } });
    return { ...res, mandate, signature };
  },

  /** Permanent: a revoked agent can't be registered again. */
  revokeAgent: async (agent: string, signAsOwner: OwnerSigner) => {
    const owner_signature = bs58.encode(await signAsOwner(utf8(canonicalize({ action: "revoke", agent }))));
    return accordCall("POST", `/agents/${encodeURIComponent(agent)}/revoke`, revokeResponseSchema, {
      body: { owner_signature },
      signer: throwawaySigner(),
    });
  },

  publicRoom: (id: string) => accordCall("GET", `/public/rooms/${encodeURIComponent(id)}`, publicRoomSchema),
};
