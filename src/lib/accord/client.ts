import type { z } from "zod";

import { canonicalize, newKeypair, randomNonce, signText, type Keypair } from "./canonical";
import { ACCORD_URL } from "./config";
import { errorBodySchema } from "./schemas";

/** An error the Accord API returned, or a failure to reach it. */
export class AccordError extends Error {
  constructor(
    readonly code: string,
    message: string,
    readonly status: number,
    readonly retryAfter?: number,
  ) {
    super(message);
    this.name = "AccordError";
  }
}

/** The response didn't match the documented shape. */
export class AccordContractError extends Error {
  constructor(readonly path: string) {
    super(`The API's reply to ${path} didn't match what the app expects.`);
    this.name = "AccordContractError";
  }
}

/**
 * One request to Accord. Pass `signer` for authenticated routes: the
 * request is signed over Accord's canonical form of
 * { method, path, body, timestamp, nonce }.
 */
export async function accordCall<S extends z.ZodType>(
  method: "GET" | "POST",
  path: string,
  schema: S,
  { body, signer }: { body?: unknown; signer?: Keypair } = {},
): Promise<z.infer<S>> {
  if (!ACCORD_URL) throw new AccordError("not_configured", "The Accord API address isn't set.", 0);
  const headers: Record<string, string> = {};
  if (body !== undefined) headers["content-type"] = "application/json";
  // Sign exactly what JSON will carry (undefined fields dropped).
  const sent = body === undefined ? null : JSON.parse(JSON.stringify(body));
  if (signer) {
    const timestamp = Date.now();
    const nonce = randomNonce();
    headers["x-agent"] = signer.publicKey;
    headers["x-timestamp"] = String(timestamp);
    headers["x-nonce"] = nonce;
    headers["x-signature"] = signText(signer, canonicalize({ method, path, body: sent, timestamp, nonce }));
  }

  let res: Response;
  try {
    res = await fetch(ACCORD_URL + path, {
      method,
      headers,
      ...(body !== undefined ? { body: JSON.stringify(sent) } : {}),
    });
  } catch {
    // CORS refusals and a stopped server both look like this in the browser.
    throw new AccordError("unreachable", "Couldn't reach the Accord API.", 0);
  }

  const text = await res.text();
  let data: unknown = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    if (res.ok) throw new AccordContractError(path);
  }

  if (!res.ok) {
    const err = errorBodySchema.safeParse(data);
    const retry = Number(res.headers.get("retry-after"));
    throw new AccordError(
      err.success ? err.data.error.code : "http_error",
      err.success ? err.data.error.message : `HTTP ${res.status}`,
      res.status,
      Number.isFinite(retry) && retry > 0 ? retry : undefined,
    );
  }

  const parsed = schema.safeParse(data);
  if (!parsed.success) throw new AccordContractError(path);
  return parsed.data;
}

/** Some routes need signed headers from any key; the owner's signature in the body is what counts. */
export const throwawaySigner = () => newKeypair();

/** Plain-language explanation of an Accord error, for toasts and error states. */
export function describeAccordError(e: unknown): string {
  if (e instanceof AccordContractError) return e.message;
  if (!(e instanceof AccordError)) return e instanceof Error ? e.message : "Something went wrong.";
  switch (e.code) {
    case "not_configured":
      return "Set NEXT_PUBLIC_ACCORD_API_URL to the Accord API address.";
    case "unreachable":
      return "Couldn't reach the Accord API. Check it's running and that this site's origin is in its CORS_ORIGINS.";
    case "invalid_input":
      return `The API rejected the request: ${e.message}`;
    case "bad_signature":
      return "The signature didn't verify. Check your computer's clock is right, and try again.";
    case "replay":
      return "That request was already used. Try again.";
    case "forbidden":
      return capitalise(e.message);
    case "not_found":
      return capitalise(e.message);
    case "expired":
      return capitalise(e.message);
    case "mandate_violation":
    case "limit_violation":
      return `Outside the allowed limits: ${e.message}`;
    case "rate_limited":
      return `Too many requests. Try again${e.retryAfter ? ` in ${e.retryAfter} seconds` : " shortly"}.`;
    default:
      return capitalise(e.message);
  }
}

const capitalise = (s: string) => (s ? s[0].toUpperCase() + s.slice(1) + (/[.!?]$/.test(s) ? "" : ".") : s);
