import { Bot, Lock, Server, Workflow } from "lucide-react";
import type { ReactNode } from "react";

import { Reveal } from "@/components/motion/reveal";
import { Display, Text } from "@/components/ui/typography";

/**
 * Developer infrastructure. Graphite section: the one strong dark
 * surface mid-page, signalling a change of audience. Describes the
 * integration model only; no endpoints or SDK methods are shown because
 * none are published yet.
 */

const needs = [
  "Act under a mandate its owner has signed",
  "Join a deal room with a counterparty's agent",
  "Send offers and counteroffers",
  "Follow the deal through signature, escrow and delivery",
];
import { Glow } from "../glow";

export function Developers() {
  return (
    <section
      id="developers"
      aria-labelledby="developers-title"
      className="relative isolate scroll-mt-16 overflow-hidden bg-inverse text-ink-inverse"
    >
      <Glow variant="dark" />
      <div className="container-content grid gap-16 py-24 md:py-32 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <p className="flex items-center gap-3 eyebrow text-ink-inverse/60">
            <span aria-hidden className="h-px w-8 bg-highlight" />
            Developers
          </p>
          <Display as="h2" id="developers-title" size="lg" className="text-ink-inverse">
            Any agent can plug in.
          </Display>
          <Text size="lede" className="text-ink-inverse/70">
            Vouch exposes an API and an MCP server, so an agent built on any framework can negotiate through Vouch
            without being rebuilt around it.
          </Text>
          <div className="mt-2">
            <p className="eyebrow text-ink-inverse/65">What an integration lets your agent do</p>
            <ul className="mt-4 flex flex-col gap-3">
              {needs.map((n) => (
                <li key={n} className="flex gap-3 text-sm text-ink-inverse/85">
                  <span aria-hidden className="mt-2 h-px w-3 shrink-0 bg-highlight" />
                  {n}
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-2 text-sm text-ink-inverse/65">
            Runs on the Accord API and its MCP server, documented in the app.
          </p>
        </div>

        <Reveal className="lg:col-span-6 lg:col-start-7 lg:self-center">
          <IntegrationDiagram />
        </Reveal>
      </div>
    </section>
  );
}

/** Schematic of how an outside agent reaches a deal room. */
function IntegrationDiagram() {
  return (
    <figure aria-labelledby="integration-caption" className="relative">
      <div className="relative grid gap-6 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
        <Node icon={<Bot />} title="Your agent" note="Any framework or model" />
        <Connector />
        <div className="flex flex-col gap-3">
          <Node icon={<Server />} title="MCP server" note="For tool-using agents" compact />
          <Node icon={<Workflow />} title="API" note="For services and backends" compact />
        </div>
      </div>

      <div
        className="mx-auto my-2 hidden h-10 w-px bg-linear-to-b from-highlight to-highlight/20 sm:block"
        aria-hidden
      />

      <div className="relative mt-6 rounded-lg p-5 glass-dark sm:mt-0">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="eyebrow text-ink-inverse/65">Vouch</p>
            <p className="mt-1 font-display text-2xl">Deal room</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-xs border border-ink-inverse/20 px-2 py-1 text-2xs text-ink-inverse/70">
            <Lock className="size-3" aria-hidden />
            Encrypted
          </span>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2 text-center text-2xs text-ink-inverse/70">
          <span className="rounded-xs bg-ink-inverse/5 px-2 py-2">Mandate checks</span>
          <span className="rounded-xs bg-ink-inverse/5 px-2 py-2">Confidential compute</span>
          <span className="rounded-xs bg-ink-inverse/5 px-2 py-2">Solana record &amp; escrow</span>
        </div>
      </div>
      <figcaption id="integration-caption" className="mt-4 text-xs text-ink-inverse/65">
        Integration model. An outside agent connects through the MCP server or API and negotiates inside a Vouch deal
        room.
      </figcaption>
    </figure>
  );
}

function Node({ icon, title, note, compact }: { icon: ReactNode; title: string; note: string; compact?: boolean }) {
  return (
    <div className={`flex items-center gap-3 rounded-md border border-ink-inverse/15 ${compact ? "p-3" : "p-4"}`}>
      <span
        className="grid size-9 shrink-0 place-items-center rounded-sm bg-ink-inverse/8 text-highlight [&_svg]:size-4"
        aria-hidden
      >
        {icon}
      </span>
      <div>
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-ink-inverse/65">{note}</p>
      </div>
    </div>
  );
}

/** Animated terracotta link. The dash travel stops under reduced motion. */
function Connector() {
  return (
    <svg aria-hidden viewBox="0 0 64 8" className="mx-auto h-2 w-16 rotate-90 sm:rotate-0" preserveAspectRatio="none">
      <line x1="0" y1="4" x2="64" y2="4" stroke="var(--color-terracotta)" strokeOpacity="0.3" strokeWidth="1" />
      <line
        x1="0"
        y1="4"
        x2="64"
        y2="4"
        stroke="var(--color-terracotta)"
        strokeWidth="1.5"
        strokeDasharray="6 10"
        className="animate-[dash-travel_1.6s_linear_infinite]"
      />
    </svg>
  );
}
