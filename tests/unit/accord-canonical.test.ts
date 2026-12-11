import { describe, expect, it } from "vitest";

import { canonicalize, isPublicKey, newKeypair, sha256Hex, signText } from "@/lib/accord/canonical";

import { verify } from "./helpers";

describe("canonicalize", () => {
  it("sorts keys at every level and adds no spaces", () => {
    expect(canonicalize({ b: 1, a: { d: [3, { z: 1, y: 2 }], c: "x" } })).toBe(
      '{"a":{"c":"x","d":[3,{"y":2,"z":1}]},"b":1}',
    );
  });

  it("keeps array order and handles null", () => {
    expect(canonicalize([3, 1, null])).toBe("[3,1,null]");
  });

  it("refuses values JSON can't carry faithfully", () => {
    expect(() => canonicalize(undefined)).toThrow();
    expect(() => canonicalize({ a: Number.NaN })).toThrow();
  });
});

describe("keys and signatures", () => {
  it("signs text so the public key verifies it", () => {
    const k = newKeypair();
    const sig = signText(k, "hello");
    expect(verify("hello", sig, k.publicKey)).toBe(true);
    expect(verify("hellO", sig, k.publicKey)).toBe(false);
  });

  it("accepts only 32-byte base58 public keys", () => {
    const k = newKeypair();
    expect(isPublicKey(k.publicKey)).toBe(true);
    expect(isPublicKey("not-base58-0OIl")).toBe(false);
    expect(isPublicKey("abc")).toBe(false);
  });

  it("hashes with SHA-256 hex", async () => {
    expect(await sha256Hex("abc")).toBe("ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
  });
});
