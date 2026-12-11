import bs58 from "bs58";
import { describe, expect, it } from "vitest";

import { emptyMandateForm, mandateFormSchema, toFormValues, toMandateInput } from "@/features/agents/schemas";

import { keypair } from "./helpers";

const agent = keypair();
const valid = { ...emptyMandateForm, agent: agent.publicKey, maxTotal: "12.5" };
const errorsOf = (v: object) =>
  Object.fromEntries((mandateFormSchema.safeParse(v).error?.issues ?? []).map((i) => [String(i.path[0]), i.message]));

describe("mandate form rules", () => {
  it("accepts a complete buyer mandate", () => {
    expect(mandateFormSchema.safeParse(valid).success).toBe(true);
  });

  it("refuses a pasted private key, and says why", () => {
    expect(errorsOf({ ...valid, agent: bs58.encode(agent.secretKey) }).agent).toMatch(/private key/);
  });

  it("needs a maximum for buyers but not for sellers", () => {
    expect(errorsOf({ ...valid, maxTotal: "" }).maxTotal).toMatch(/maximum/);
    expect(errorsOf({ ...valid, role: "seller", maxTotal: "" })).toEqual({});
  });

  it("rejects zero, negatives and more than 6 decimals", () => {
    for (const maxTotal of ["0", "-1", "1.1234567", "abc"])
      expect(errorsOf({ ...valid, maxTotal }).maxTotal).toBeTruthy();
  });

  it("needs at least one item type", () => {
    expect(errorsOf({ ...valid, apiCredits: false, compute: false }).compute).toBeTruthy();
  });

  it("checks counterparty keys and refuses the agent itself", () => {
    expect(errorsOf({ ...valid, counterparties: "nope" }).counterparties).toMatch(/isn't a valid/);
    expect(errorsOf({ ...valid, counterparties: agent.publicKey }).counterparties).toMatch(/itself/);
    expect(errorsOf({ ...valid, counterparties: `${keypair().publicKey}, ${keypair().publicKey}` })).toEqual({});
  });
});

describe("form ↔ mandate", () => {
  it("builds Accord's mandate fields in micro units", () => {
    const now = 1_000;
    const m = toMandateInput({ ...valid, apiCredits: false, days: "7" }, now);
    expect(m).toEqual({
      role: "buyer",
      max_total_micro: "12500000",
      allowed_items: ["compute"],
      allowed_counterparties: [],
      expires_at: now + 7 * 86_400_000,
    });
  });

  it("drops the maximum for sellers and the minimum for buyers", () => {
    expect(toMandateInput({ ...valid, role: "seller", minTotal: "2" }, 0)).not.toHaveProperty("max_total_micro");
    expect(toMandateInput({ ...valid, minTotal: "2" }, 0)).not.toHaveProperty("min_total_micro");
  });

  it("round-trips an existing mandate back into the form", () => {
    const v = toFormValues({
      owner: "o",
      agent: agent.publicKey,
      role: "both",
      asset: "USDC",
      max_total_micro: "2500000",
      min_total_micro: "1000000",
      allowed_items: ["api_credits"],
      allowed_counterparties: ["k1", "k2"],
      expires_at: 0,
      nonce: "12345678",
    });
    expect(v).toMatchObject({
      maxTotal: "2.5",
      minTotal: "1",
      apiCredits: true,
      compute: false,
      counterparties: "k1\nk2",
    });
  });
});
