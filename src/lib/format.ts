/**
 * Formatting for app data. Fixed locale and time zone so server and
 * client render identical strings (no hydration mismatch) and figures
 * read the same for every viewer.
 */

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
const moneyWhole = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function formatMoney(cents: number) {
  return cents % 100 === 0 ? moneyWhole.format(cents / 100) : money.format(cents / 100);
}

const dateTime = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "UTC",
});

const date = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** "11 Dec, 10:31 UTC" */
export function formatDateTime(iso: string | number) {
  return `${dateTime.format(new Date(iso))} UTC`;
}

/** "11 Dec 2026" */
export function formatDate(iso: string | number) {
  return date.format(new Date(iso));
}

/** "HSFY…1N9u": a base58 key, shortened for display. Show the full key nearby. */
export function shortKey(key: string) {
  return key.length > 12 ? `${key.slice(0, 4)}…${key.slice(-4)}` : key;
}

/** USDC has 6 decimals. "12500000" → "12.5 USDC" (exact, no floating point). */
export function formatUsdcMicro(micro: string) {
  const v = micro.replace(/^0+(?=\d)/, "").padStart(7, "0");
  const whole = BigInt(v.slice(0, -6)).toLocaleString("en-US");
  const frac = v.slice(-6).replace(/0+$/, "");
  return `${whole}${frac ? `.${frac}` : ""} USDC`;
}

/** "12.5" → "12500000". Returns null for anything that isn't a plain decimal with up to 6 places. */
export function usdcToMicro(decimal: string): string | null {
  const m = /^(\d+)(?:\.(\d{1,6}))?$/.exec(decimal.trim());
  if (!m) return null;
  return (BigInt(m[1]) * BigInt(1_000_000) + BigInt((m[2] ?? "").padEnd(6, "0") || "0")).toString();
}
