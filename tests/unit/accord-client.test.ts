import { describe, expect, it } from "vitest";
import { z } from "zod";

import { accord } from "@/lib/accord/api";
import { canonicalize, newKeypair } from "@/lib/accord/canonical";
import { AccordContractError, AccordError, accordCall, describeAccordError } from "@/lib/accord/client";

import { keypair, mockFetch, verify } from "./helpers";

const ok = z.object({ ok: z.literal(true) });

describe("accordCall", () => {
  it("calls the configured API address", async () => {
    const { calls } = mockFetch({ body: { ok: true } });
    await expect(accordCall("GET", "/health", ok)).resolves.toEqual({ ok: true });
    expect(calls[0].url).toBe("http://127.0.0.1:8787/health");
    expect(calls[0].init.method).toBe("GET");
  });

  it("signs { method, path, body, timestamp, nonce } in canonical form", async () => {
    const { calls } = mockFetch({ body: { ok: true } });
    const signer = newKeypair();
    await accordCall("POST", "/rooms", ok, { body: { role: "buyer", counterparty: "x" }, signer });
    const h = calls[0].init.headers as Record<string, string>;
    expect(h["x-agent"]).toBe(signer.publicKey);
    const signed = canonicalize({
      method: "POST",
      path: "/rooms",
      body: { role: "buyer", counterparty: "x" },
      timestamp: Number(h["x-timestamp"]),
      nonce: h["x-nonce"],
    });
    expect(verify(signed, h["x-signature"], signer.publicKey)).toBe(true);
    expect(calls[0].init.body).toBe(JSON.stringify({ role: "buyer", counterparty: "x" }));
  });

  it("uses a fresh nonce on every request", async () => {
    const { calls } = mockFetch({ body: { ok: true } });
    const signer = newKeypair();
    await accordCall("GET", "/rooms", ok, { signer });
    await accordCall("GET", "/rooms", ok, { signer });
    const nonce = (i: number) => (calls[i].init.headers as Record<string, string>)["x-nonce"];
    expect(nonce(0)).not.toBe(nonce(1));
  });

  it("turns Accord's error body into an AccordError", async () => {
    mockFetch({ status: 403, body: { error: { code: "forbidden", message: "agent has no active mandate" } } });
    const err = await accordCall("GET", "/health", ok).catch((e) => e);
    expect(err).toBeInstanceOf(AccordError);
    expect(err).toMatchObject({ code: "forbidden", status: 403 });
    expect(describeAccordError(err)).toBe("Agent has no active mandate.");
  });

  it("reads retry-after on rate limits", async () => {
    mockFetch({
      status: 429,
      body: { error: { code: "rate_limited", message: "slow down" } },
      headers: { "retry-after": "12" },
    });
    const err = await accordCall("GET", "/health", ok).catch((e) => e);
    expect(describeAccordError(err)).toBe("Too many requests. Try again in 12 seconds.");
  });

  it("reports a network failure as unreachable, with the CORS hint", async () => {
    const { spy } = mockFetch({});
    spy.mockRejectedValueOnce(new TypeError("Failed to fetch"));
    const err = await accordCall("GET", "/health", ok).catch((e) => e);
    expect(err).toMatchObject({ code: "unreachable" });
    expect(describeAccordError(err)).toMatch(/CORS_ORIGINS/);
  });

  it("rejects a reply that doesn't match the contract", async () => {
    mockFetch({ body: { ok: "yes" } });
    await expect(accordCall("GET", "/health", ok)).rejects.toBeInstanceOf(AccordContractError);
  });
});

describe("owner endpoints", () => {
  const owner = keypair();
  const agent = keypair().publicKey;
  const sign = async (m: Uint8Array) => (await import("tweetnacl")).default.sign.detached(m, owner.secretKey);

  it("registers an agent with a mandate the owner signed", async () => {
    const { calls } = mockFetch({ status: 201, body: { agent } });
    const res = await accord.registerAgent(
      owner.publicKey,
      agent,
      {
        role: "buyer",
        max_total_micro: "12500000",
        allowed_items: ["compute"],
        allowed_counterparties: [],
        expires_at: 1_900_000_000_000,
      },
      sign,
    );
    const sent = JSON.parse(String(calls[0].init.body));
    expect(calls[0].url).toMatch(/\/agents$/);
    expect(sent.mandate).toMatchObject({ owner: owner.publicKey, agent, asset: "USDC", max_total_micro: "12500000" });
    expect(sent.mandate.nonce.length).toBeGreaterThanOrEqual(8);
    expect(verify(canonicalize(sent.mandate), sent.signature, owner.publicKey)).toBe(true);
    expect(res.agent).toBe(agent);
  });

  it("revokes with the owner's signature over { action, agent }", async () => {
    const { calls } = mockFetch({ body: { agent, revoked: true } });
    await accord.revokeAgent(agent, sign);
    const sent = JSON.parse(String(calls[0].init.body));
    expect(calls[0].url).toBe(`http://127.0.0.1:8787/agents/${agent}/revoke`);
    expect(verify(canonicalize({ action: "revoke", agent }), sent.owner_signature, owner.publicKey)).toBe(true);
    // Signed headers come from a throwaway key, never the owner's.
    expect((calls[0].init.headers as Record<string, string>)["x-agent"]).not.toBe(owner.publicKey);
  });

  it("escapes room ids in the path", async () => {
    const { calls } = mockFetch({ status: 404, body: { error: { code: "not_found", message: "room not found" } } });
    await accord.publicRoom("a/b?c").catch(() => {});
    expect(calls[0].url).toBe("http://127.0.0.1:8787/public/rooms/a%2Fb%3Fc");
  });
});
