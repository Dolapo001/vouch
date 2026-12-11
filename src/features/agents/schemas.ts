import bs58 from "bs58";
import { z } from "zod";

import type { MandateInput } from "@/lib/accord/api";
import { isPublicKey } from "@/lib/accord/canonical";
import type { Mandate } from "@/lib/accord/schemas";
import { usdcToMicro } from "@/lib/format";

export const durationOptions = ["7", "30", "90", "365"] as const;

const looksLikeSecretKey = (v: string) => {
  try {
    return bs58.decode(v).length === 64;
  } catch {
    return false;
  }
};

export const keyList = (v: string) =>
  v
    .split(/[\s,]+/)
    .map((s) => s.trim())
    .filter(Boolean);

/**
 * The mandate form. Rules are Accord's (src/domain/mandate.ts): a buyer
 * needs a maximum, at least one item type, keys are base58 public keys,
 * and an empty counterparty list means anyone.
 */
export const mandateFormSchema = z
  .object({
    agent: z.string().trim(),
    role: z.enum(["buyer", "seller", "both"]),
    maxTotal: z.string().trim(),
    minTotal: z.string().trim(),
    apiCredits: z.boolean(),
    compute: z.boolean(),
    counterparties: z.string(),
    days: z.enum(durationOptions),
  })
  .superRefine((v, ctx) => {
    if (!v.agent) ctx.addIssue({ code: "custom", path: ["agent"], message: "Enter the agent's public key." });
    else if (looksLikeSecretKey(v.agent))
      ctx.addIssue({
        code: "custom",
        path: ["agent"],
        message: "That's a private key. Paste only the agent's public key, and keep the private key secret.",
      });
    else if (!isPublicKey(v.agent))
      ctx.addIssue({ code: "custom", path: ["agent"], message: "That isn't a valid public key (base58, 32 bytes)." });

    if (v.role !== "seller") {
      const m = usdcToMicro(v.maxTotal);
      if (!v.maxTotal)
        ctx.addIssue({ code: "custom", path: ["maxTotal"], message: "A buying agent needs a maximum per deal." });
      else if (m === null || m === "0")
        ctx.addIssue({ code: "custom", path: ["maxTotal"], message: "Enter an amount above 0, up to 6 decimals." });
    }
    if (v.role !== "buyer" && v.minTotal && usdcToMicro(v.minTotal) === null)
      ctx.addIssue({ code: "custom", path: ["minTotal"], message: "Enter an amount, up to 6 decimals." });
    if (!v.apiCredits && !v.compute)
      ctx.addIssue({ code: "custom", path: ["compute"], message: "Allow at least one kind of item." });

    const keys = keyList(v.counterparties);
    const bad = keys.find((k) => !isPublicKey(k));
    if (bad)
      ctx.addIssue({
        code: "custom",
        path: ["counterparties"],
        message: `"${bad.slice(0, 12)}${bad.length > 12 ? "…" : ""}" isn't a valid public key.`,
      });
    else if (v.agent && keys.includes(v.agent))
      ctx.addIssue({ code: "custom", path: ["counterparties"], message: "An agent can't trade with itself." });
  });

export type MandateFormValues = z.infer<typeof mandateFormSchema>;

export const emptyMandateForm: MandateFormValues = {
  agent: "",
  role: "buyer",
  maxTotal: "",
  minTotal: "",
  apiCredits: true,
  compute: true,
  counterparties: "",
  days: "30",
};

const microToDecimal = (micro?: string) => {
  if (!micro) return "";
  const v = micro.padStart(7, "0");
  const frac = v.slice(-6).replace(/0+$/, "");
  return `${BigInt(v.slice(0, -6))}${frac ? `.${frac}` : ""}`;
};

export function toFormValues(m: Mandate): MandateFormValues {
  return {
    agent: m.agent,
    role: m.role,
    maxTotal: microToDecimal(m.max_total_micro),
    minTotal: microToDecimal(m.min_total_micro),
    apiCredits: m.allowed_items.includes("api_credits"),
    compute: m.allowed_items.includes("compute"),
    counterparties: m.allowed_counterparties.join("\n"),
    days: "30",
  };
}

/** `now` is passed in so the expiry is fixed at the moment of signing. */
export function toMandateInput(v: MandateFormValues, now: number): MandateInput {
  return {
    role: v.role,
    ...(v.role !== "seller" ? { max_total_micro: usdcToMicro(v.maxTotal)! } : {}),
    ...(v.role !== "buyer" && v.minTotal ? { min_total_micro: usdcToMicro(v.minTotal)! } : {}),
    allowed_items: [...(v.apiCredits ? (["api_credits"] as const) : []), ...(v.compute ? (["compute"] as const) : [])],
    allowed_counterparties: keyList(v.counterparties),
    expires_at: now + Number(v.days) * 86_400_000,
  };
}
