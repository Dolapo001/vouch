import bs58 from "bs58";
import nacl from "tweetnacl";

/**
 * Accord's canonical JSON: keys sorted, no spaces. Everything signed or
 * hashed goes through this (from Accord's frontend.md).
 */
export function canonicalize(v: unknown): string {
  if (v === null || typeof v !== "object") {
    if (v === undefined || (typeof v === "number" && !Number.isFinite(v)))
      throw new TypeError("cannot sign this value");
    return JSON.stringify(v);
  }
  if (Array.isArray(v)) return `[${v.map(canonicalize).join(",")}]`;
  const o = v as Record<string, unknown>;
  return `{${Object.keys(o)
    .sort()
    .map((k) => `${JSON.stringify(k)}:${canonicalize(o[k])}`)
    .join(",")}}`;
}

export const utf8 = (text: string) => new TextEncoder().encode(text);

export const randomNonce = () => bs58.encode(crypto.getRandomValues(new Uint8Array(12)));

/** An ed25519 key held in memory. Only ever used for throwaway or local test keys. */
export type Keypair = { publicKey: string; secretKey: Uint8Array };

export function newKeypair(): Keypair {
  const kp = nacl.sign.keyPair();
  return { publicKey: bs58.encode(kp.publicKey), secretKey: kp.secretKey };
}

export const signText = (key: Keypair, text: string) => bs58.encode(nacl.sign.detached(utf8(text), key.secretKey));

/** A Solana / Accord public key: base58, 32 bytes. */
export function isPublicKey(value: string): boolean {
  try {
    return bs58.decode(value).length === 32;
  } catch {
    return false;
  }
}

export async function sha256Hex(text: string): Promise<string> {
  const d = await crypto.subtle.digest("SHA-256", utf8(text));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
