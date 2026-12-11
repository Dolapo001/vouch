/**
 * Where the Accord API lives. Public setting only: never put secrets in
 * NEXT_PUBLIC_* variables. Build against the local server (no money,
 * mock escrow); the hosted server is Solana mainnet with real USDC.
 */
export const ACCORD_URL = (process.env.NEXT_PUBLIC_ACCORD_API_URL ?? "").replace(/\/+$/, "");

function hostOf(url: string) {
  try {
    return new URL(url).hostname;
  } catch {
    return "";
  }
}

export const accordHost = hostOf(ACCORD_URL);

/** Local development server: mock escrow, no chain, no money. */
export const isLocalAccord = ["127.0.0.1", "localhost", "[::1]", "::1"].includes(accordHost);
