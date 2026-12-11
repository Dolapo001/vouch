"use client";

import { ArrowLeft, ArrowRight, Cpu, EyeOff, Globe, Lock, PackageCheck, RotateCcw, Wallet } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState, type ReactNode } from "react";

import { SimulatedBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs } from "@/components/ui/tabs";
import { motion as tokens } from "@/lib/tokens";

import { DealLog, PartyPanel, PerspectiveSwitch, StageRail, perspectives } from "./components";
import type { DealScenario, InspectKey, Perspective } from "./types";
import { useSimulator } from "./use-simulator";

const inspectTabs: { key: InspectKey; label: string; icon: ReactNode }[] = [
  { key: "buyer", label: "Buyer sees", icon: <Wallet aria-hidden /> },
  { key: "seller", label: "Seller sees", icon: <PackageCheck aria-hidden /> },
  { key: "compute", label: "Compute evaluates", icon: <Cpu aria-hidden /> },
  { key: "confidential", label: "Stays confidential", icon: <Lock aria-hidden /> },
  { key: "onchain", label: "Recorded on-chain", icon: <Globe aria-hidden /> },
];

/**
 * The Vouch Deal Simulator: a scripted two-party deal, stage by stage,
 * viewable from each side. Renders any `DealScenario`, so a real deal
 * room feed can replace the script later.
 */
export function DealSimulator({ scenario }: { scenario: DealScenario }) {
  const sim = useSimulator(scenario);
  const [perspective, setPerspective] = useState<Perspective>("buyer");
  const persp = perspectives.find((p) => p.id === perspective)!;
  const total = scenario.stages.length;

  return (
    <div className="flex flex-col gap-6">
      {/* Simulation notice: always visible, never dismissible */}
      <div className="flex flex-col gap-3 rounded-md border border-dashed border-ink/30 bg-warm-white/60 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <SimulatedBadge label="Simulation" />
          <p className="text-xs text-ink-muted">
            Scripted example. No real deal, encryption, confidential computation, signature, chain record or payment
            takes place.
          </p>
        </div>
        <p className="shrink-0 text-xs text-ink-subtle">{scenario.subject}</p>
      </div>

      <StageRail stages={scenario.stages} viewing={sim.viewing} reached={sim.reached} onSelect={sim.goTo} />

      <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
        <div className="order-2 lg:order-1 lg:col-span-3">
          <PartyPanel party={scenario.parties.buyer} perspective={perspective} />
        </div>

        {/* Centre: the deal room */}
        <section aria-labelledby="stage-title" className="order-1 flex min-w-0 flex-col gap-4 lg:order-2 lg:col-span-6">
          <div className="flex flex-col gap-2">
            <PerspectiveSwitch value={perspective} onChange={setPerspective} />
            <p className="flex items-start gap-2 text-xs text-ink-muted">
              <EyeOff className="mt-0.5 size-3.5 shrink-0" aria-hidden />
              <span>
                <span className="font-medium text-ink">Viewing as {persp.label.toLowerCase()}.</span> {persp.blurb}
              </span>
            </p>
          </div>

          <div className="glass-sheen rounded-lg glass-frosted p-5 sm:p-6">
            <div aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={sim.stage.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: tokens.duration.base }}
                >
                  <p className="flex items-center gap-3">
                    <span className="font-mono text-xs text-highlight-ink">
                      Stage {sim.viewing + 1} of {total}
                    </span>
                    <span aria-hidden className="h-px w-6 bg-highlight" />
                    <span className="eyebrow text-ink-muted">{sim.stage.status}</span>
                  </p>
                  <h2 id="stage-title" className="mt-3 font-display text-display-md">
                    {sim.stage.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{sim.stage.narrative}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-5 border-t border-line pt-4">
              <p className="mb-3 eyebrow text-ink-muted">Deal room</p>
              <DealLog events={sim.events} perspective={perspective} currentStage={sim.viewing} />
            </div>
          </div>

          {/* Controls */}
          <div className="sticky bottom-3 z-10 flex items-center justify-between gap-3 rounded-md glass-frosted p-2 lg:static">
            <Button variant="ghost" onClick={sim.back} disabled={sim.isFirst}>
              <ArrowLeft aria-hidden />
              Back
            </Button>
            {sim.isLast ? (
              <Button variant="outline" onClick={sim.restart}>
                <RotateCcw aria-hidden />
                Run it again
              </Button>
            ) : (
              <Button onClick={sim.next}>
                {sim.viewing < sim.reached ? "Next stage" : "Run next stage"}
                <ArrowRight aria-hidden />
              </Button>
            )}
          </div>
        </section>

        <div className="order-3 lg:col-span-3">
          <PartyPanel party={scenario.parties.seller} perspective={perspective} />
        </div>
      </div>

      {/* Inspector */}
      <section aria-labelledby="inspect-title" className="rounded-lg border border-line bg-canvas/70 p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="inspect-title" className="eyebrow text-ink-muted">
            Inspect stage {sim.viewing + 1}: {sim.stage.short}
          </h2>
          <p className="text-2xs text-ink-subtle">Who can see what at this point in the deal</p>
        </div>
        <Tabs
          className="mt-3"
          label="Inspect this stage"
          items={inspectTabs.map((t) => ({
            value: t.key,
            label: (
              <span className="inline-flex items-center gap-1.5 [&_svg]:size-3.5">
                {t.icon}
                {t.label}
              </span>
            ),
            content: (
              <ul className="flex flex-col gap-2 pt-2">
                {sim.stage.inspect[t.key].map((line) => (
                  <li key={line} className="flex items-start gap-2.5 text-sm">
                    <span aria-hidden className="mt-2 h-px w-3 shrink-0 bg-highlight" />
                    <span className={line.startsWith("Not") || line === "Nothing" ? "text-ink-muted" : "text-ink"}>
                      {line}
                    </span>
                  </li>
                ))}
              </ul>
            ),
          }))}
        />
      </section>
    </div>
  );
}
