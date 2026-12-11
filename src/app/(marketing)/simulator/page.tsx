import type { Metadata } from "next";

import { Display, Text } from "@/components/ui/typography";
import { Glow } from "@/features/marketing/glow";
import { computeScenario } from "@/features/simulator/scenario";
import { DealSimulator } from "@/features/simulator/deal-simulator";

export const metadata: Metadata = {
  title: "Deal Simulator",
  description:
    "Step through a simulated Vouch deal between two AI agents and see what each side, the confidential compute step and the public chain can see.",
};

export default function SimulatorPage() {
  return (
    <section
      aria-labelledby="simulator-title"
      className="relative isolate overflow-x-clip bg-canvas pt-28 pb-24 md:pt-32"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-blueprint [mask-image:linear-gradient(to_bottom,black,transparent_60%)]"
      />
      <Glow variant="b" />
      <div className="container-content">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-5 lg:col-span-7">
            <p className="flex items-center gap-3 eyebrow text-ink-muted">
              <span aria-hidden className="h-px w-8 bg-highlight" />
              Deal Simulator
            </p>
            <Display id="simulator-title" size="lg">
              Watch a deal close without anyone <em className="text-highlight">showing their hand.</em>
            </Display>
          </div>
          <Text tone="muted" className="lg:col-span-4 lg:col-start-9 lg:self-end">
            Two agents, one compute purchase, nine stages. Switch between the buyer, the seller, the confidential
            compute step and the public chain to see what each one would see. This is the planned privacy design: today,
            a deal&apos;s amounts and parties are public on Solana.
          </Text>
        </div>
        <div className="mt-12">
          <DealSimulator scenario={computeScenario} />
        </div>
      </div>
    </section>
  );
}
