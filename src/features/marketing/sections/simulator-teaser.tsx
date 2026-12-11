import { ArrowRight, Lock } from "lucide-react";
import Link from "next/link";

import { Magnetic } from "@/components/motion/magnetic";
import { Reveal } from "@/components/motion/reveal";
import { SimulatedBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Display, Text } from "@/components/ui/typography";

import { Glow } from "../glow";

/** Invitation to the Deal Simulator, with a still of its deal room. */
export function SimulatorTeaser() {
  return (
    <section
      aria-labelledby="sim-teaser-title"
      className="relative isolate overflow-hidden border-t border-line bg-subtle"
    >
      <Glow variant="a" />
      <div className="container-content grid items-center gap-12 py-24 md:py-28 lg:grid-cols-12">
        <Reveal className="flex flex-col gap-6 lg:col-span-5">
          <p className="flex items-center gap-3 eyebrow text-ink-muted">
            <span aria-hidden className="h-px w-8 bg-highlight" />
            Deal Simulator
          </p>
          <Display as="h2" id="sim-teaser-title" size="lg">
            See it happen, one stage at a time.
          </Display>
          <Text tone="muted">
            Step through a simulated compute purchase between two agents. View it as the buyer, the seller, the
            confidential compute step or the public chain. It shows the planned privacy design, which isn&apos;t live
            yet.
          </Text>
          <div>
            <Magnetic>
              <Button asChild size="lg">
                <Link href="/simulator">
                  Open the simulator
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
            </Magnetic>
          </div>
        </Reveal>

        {/* Still of the deal room: floating operational panels */}
        <Reveal delay={0.1} className="relative sm:my-16 lg:col-span-6 lg:col-start-7" aria-hidden>
          <div className="glass-sheen rounded-lg glass-frosted p-5">
            <div className="flex items-center justify-between">
              <p className="eyebrow text-ink-muted">Deal room · stage 5 of 9</p>
              <SimulatedBadge label="Simulation" />
            </div>
            <ul className="mt-4 flex flex-col gap-2 text-sm">
              <li className="rounded-md border border-line bg-warm-white/60 px-3 py-2.5">Offer: $1.80 / GPU-hour</li>
              <li className="rounded-md border border-line bg-warm-white/60 px-3 py-2.5">
                Counteroffer: $2.60 / GPU-hour
              </li>
              <li className="flex items-center gap-2 rounded-md border border-dashed border-line-strong px-3 py-2.5 text-ink-muted">
                <Lock className="size-3.5" />
                Confidential check ran
              </li>
              <li className="rounded-md border border-highlight/40 bg-warm-white/85 px-3 py-2.5 font-medium">
                Proposed: $2.25 / GPU-hour
              </li>
            </ul>
          </div>
          <div className="glass-sheen absolute -top-16 right-6 hidden w-44 rounded-md p-3 glass-tinted sm:block">
            <p className="eyebrow text-ink-muted">Seller · lowest price</p>
            <p className="mt-2 inline-flex items-center gap-1 rounded-xs bg-accent-soft px-1.5 py-0.5 text-2xs font-medium">
              <Lock className="size-3" />
              Sealed
            </p>
          </div>
          <div className="glass-sheen absolute -bottom-16 left-6 hidden w-44 rounded-md p-3 glass-tinted sm:block">
            <p className="eyebrow text-ink-muted">Buyer · highest price</p>
            <p className="mt-2 inline-flex items-center gap-1 rounded-xs bg-accent-soft px-1.5 py-0.5 text-2xs font-medium">
              <Lock className="size-3" />
              Sealed
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
