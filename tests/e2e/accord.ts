import bs58 from "bs58";
import nacl from "tweetnacl";

import { canonicalize } from "../../src/lib/accord/canonical";

/** Talks to the local Accord server as agents and owners, for test setup. */
export const ACCORD_URL = "http://127.0.0.1:8787";

export type Key = { publicKey: string; secretKey: Uint8Array };
export const newKey = (): Key => {
  const k = nacl.sign.keyPair();
  return { publicKey: bs58.encode(k.publicKey), secretKey: k.secretKey };
};
const sign = (k: Key, text: string) => bs58.encode(nacl.sign.detached(new TextEncoder().encode(text), k.secretKey));

export async function call(method: "GET" | "POST", path: string, body?: unknown, agent?: Key) {
  const headers: Record<string, string> = body === undefined ? {} : { "content-type": "application/json" };
  if (agent) {
    const timestamp = Date.now();
    const nonce = bs58.encode(nacl.randomBytes(12));
    headers["x-agent"] = agent.publicKey;
    headers["x-timestamp"] = String(timestamp);
    headers["x-nonce"] = nonce;
    headers["x-signature"] = sign(agent, canonicalize({ method, path, body: body ?? null, timestamp, nonce }));
  }
  const res = await fetch(ACCORD_URL + path, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await res.text();
  return { status: res.status, data: text ? JSON.parse(text) : null };
}

/** Register `agent` under a separate owner key (not the one the UI uses). */
export async function registerAgent(agent: Key, role: "buyer" | "seller" | "both") {
  const owner = newKey();
  const mandate = {
    owner: owner.publicKey,
    agent: agent.publicKey,
    role,
    asset: "USDC",
    ...(role !== "seller" ? { max_total_micro: "10000000" } : {}),
    allowed_items: ["api_credits", "compute"],
    allowed_counterparties: [],
    expires_at: Date.now() + 86_400_000,
    nonce: bs58.encode(nacl.randomBytes(12)),
  };
  const r = await call("POST", "/agents", { mandate, signature: sign(owner, canonicalize(mandate)) });
  if (r.status !== 201 && r.status !== 200) throw new Error(`register failed: ${JSON.stringify(r.data)}`);
}
