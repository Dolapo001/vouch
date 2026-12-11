import { describe, expect, it } from "vitest";

import { ROOM_STATES } from "@/lib/accord/schemas";
import { MAIN_PATH, checkRoomId, stateInfo } from "@/features/deal-rooms/labels";
import { formatUsdcMicro, shortKey, usdcToMicro } from "@/lib/format";
import { scrub, toReport } from "@/lib/report-error";

import { keypair } from "./helpers";

describe("USDC amounts", () => {
  it("formats micro units exactly", () => {
    expect(formatUsdcMicro("12500000")).toBe("12.5 USDC");
    expect(formatUsdcMicro("1")).toBe("0.000001 USDC");
    expect(formatUsdcMicro("1234567000000")).toBe("1,234,567 USDC");
  });

  it("parses decimals without floating point", () => {
    expect(usdcToMicro("0.1")).toBe("100000");
    expect(usdcToMicro("9007199254740993")).toBe("9007199254740993000000");
    expect(usdcToMicro("1e3")).toBeNull();
  });

  it("shortens keys", () => {
    expect(shortKey("NJt63NUudemqpviGBEWdySHrs35iB8dQmaSg1fHxmP8")).toBe("NJt6…xmP8");
  });
});

describe("room labels", () => {
  it("has a label for every Accord state", () => {
    for (const s of ROOM_STATES) expect(stateInfo[s].label).toBeTruthy();
    expect(MAIN_PATH.every((s) => ROOM_STATES.includes(s))).toBe(true);
  });

  it("only rejects what can't be a room id", () => {
    expect(checkRoomId(" 40b91ea4-ab9a-428c-9b85-03d6cae983fb ")).toBeNull();
    expect(checkRoomId("")).toBeTruthy();
    expect(checkRoomId("a/b")).toBeTruthy();
  });
});

describe("error reports", () => {
  it("removes keys, secret keys, ids, hashes and amounts", () => {
    const k = keypair();
    const text = `agent ${k.publicKey} room 40b91ea4-ab9a-428c-9b85-03d6cae983fb hash ${"ab".repeat(32)} paid 12.5 USDC`;
    const out = scrub(text);
    expect(out).not.toContain(k.publicKey);
    expect(out).not.toContain("40b91ea4");
    expect(out).not.toContain("abab");
    expect(out).not.toContain("12.5");
    expect(out).toBe("agent [key] room [id] hash [hash] paid [amount]");
  });

  it("scrubs a 64-byte secret key too", async () => {
    const bs58 = (await import("bs58")).default;
    const sk = bs58.encode(keypair().secretKey);
    expect(scrub(`leaked ${sk}`)).toBe("leaked [key]");
  });

  it("builds a report without the raw message", () => {
    const k = keypair().publicKey;
    const r = toReport(new Error(`bad agent ${k}`), "test");
    expect(r.message).toBe("bad agent [key]");
    expect(JSON.stringify(r)).not.toContain(k);
  });
});
