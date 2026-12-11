/**
 * Error reporting, scrubbed and off by default.
 *
 * Nothing leaves the browser unless NEXT_PUBLIC_ERROR_REPORT_URL is set;
 * then a small JSON report is sent with `navigator.sendBeacon`. Keys
 * (public or secret), signatures, hashes, room ids and amounts are
 * removed before anything is sent or logged. No usage analytics.
 */

const patterns: [RegExp, string][] = [
  [/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, "[id]"],
  [/\b[0-9a-f]{40,}\b/gi, "[hash]"],
  [/\b[1-9A-HJ-NP-Za-km-z]{32,90}\b/g, "[key]"],
  [/\b\d+(?:[.,]\d+)?\s*(?:USDC|micro)\b/gi, "[amount]"],
  [/\b\d{5,}\b/g, "[number]"],
];

export function scrub(text: string): string {
  return patterns.reduce((t, [re, to]) => t.replace(re, to), text);
}

export type ErrorReport = {
  where: string;
  name: string;
  message: string;
  stack?: string;
  digest?: string;
  path: string;
  at: number;
};

export function toReport(error: unknown, where: string): ErrorReport {
  const e = error instanceof Error ? error : new Error(typeof error === "string" ? error : "Non-error thrown");
  const digest = (error as { digest?: unknown } | null)?.digest;
  return {
    where,
    name: e.name,
    message: scrub(e.message).slice(0, 500),
    stack: e.stack ? scrub(e.stack).split("\n").slice(0, 8).join("\n") : undefined,
    digest: typeof digest === "string" ? digest : undefined,
    path: typeof location === "undefined" ? "" : scrub(location.pathname),
    at: Date.now(),
  };
}

const endpoint = process.env.NEXT_PUBLIC_ERROR_REPORT_URL;

export function reportError(error: unknown, where: string) {
  const report = toReport(error, where);
  if (endpoint && typeof navigator !== "undefined" && "sendBeacon" in navigator) {
    navigator.sendBeacon(endpoint, new Blob([JSON.stringify(report)], { type: "application/json" }));
  } else if (process.env.NODE_ENV !== "production") {
    console.error("[vouch]", report);
  }
  return report;
}
