import bs58 from "bs58";
import nacl from "tweetnacl";
import { vi } from "vitest";

export const keypair = () => {
  const kp = nacl.sign.keyPair();
  return { publicKey: bs58.encode(kp.publicKey), secretKey: kp.secretKey };
};

export const verify = (text: string, signature: string, publicKey: string) =>
  nacl.sign.detached.verify(new TextEncoder().encode(text), bs58.decode(signature), bs58.decode(publicKey));

type Reply = { status?: number; body?: unknown; headers?: Record<string, string> };

/** Replace fetch with a recorder that answers from `reply`. */
export function mockFetch(reply: Reply | ((url: string, init: RequestInit) => Reply)) {
  const calls: { url: string; init: RequestInit }[] = [];
  const spy = vi.spyOn(globalThis, "fetch").mockImplementation(async (input, init = {}) => {
    const url = String(input);
    calls.push({ url, init });
    const r = typeof reply === "function" ? reply(url, init) : reply;
    return new Response(r.body === undefined ? "" : JSON.stringify(r.body), {
      status: r.status ?? 200,
      headers: r.headers,
    });
  });
  return { calls, spy };
}
