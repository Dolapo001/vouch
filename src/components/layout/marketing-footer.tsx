import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { TokenAddress } from "@/components/ui/token-address";
import { appEntry, marketingNav, site } from "@/config/site";

/** Graphite footer: the one strong dark surface on marketing pages. */
export function MarketingFooter() {
  return (
    <footer className="bg-inverse text-ink-inverse">
      <div className="container-content grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:py-20">
        <div className="flex flex-col gap-4">
          <Logo tone="inverse" className="self-start" />
          <p className="max-w-xs font-display text-xl text-ink-inverse/80 italic">{site.tagline}</p>
          <TokenAddress tone="inverse" className="self-start" />
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-3 text-sm">
          <p className="eyebrow text-ink-inverse/50">Explore</p>
          {marketingNav.map((item) =>
            item.pending ? (
              <span key={item.label} aria-disabled className="text-ink-inverse/40">
                {item.label}
              </span>
            ) : (
              <Link key={item.label} href={item.href} className="text-ink-inverse/80 hover:text-ink-inverse">
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex flex-col gap-3 text-sm">
          <p className="eyebrow text-ink-inverse/50">Product</p>
          <Link href="/simulator" className="text-ink-inverse/80 hover:text-ink-inverse">
            Deal Simulator
          </Link>
          <Link href="/agent-athon" className="text-ink-inverse/80 hover:text-ink-inverse">
            Agent-athon
          </Link>
          <Link href={appEntry.href} className="text-ink-inverse/80 hover:text-ink-inverse">
            {appEntry.label}
          </Link>
          <Link href="/design-system" className="text-ink-inverse/80 hover:text-ink-inverse">
            Design system
          </Link>
        </div>
      </div>
      <div className="border-t border-ink-inverse/10">
        <div className="container-content flex flex-col gap-2 py-6 text-xs text-ink-inverse/50 sm:flex-row sm:justify-between">
          <p>Vouch is in development and unaudited. The Agent-athon uses real USDC on Solana mainnet.</p>
          <p>{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
