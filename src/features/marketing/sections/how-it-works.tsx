"use client";

import { useRef } from "react";

import { Display, Text } from "@/components/ui/typography";
import { FULL_MOTION, REDUCED_MOTION, gsap, useGSAP } from "@/lib/gsap";

import { ArchitectureExplorer } from "../architecture/architecture-explorer";
import { Chapter } from "../chapter";

/**
 * Chapter 5: Negotiation. The deal lifecycle as a vertical timeline.
 * A terracotta line draws down the spine as you scroll (scrubbed, not
 * pinned) and each step lights up as the line reaches it. Every step
 * says who can see what at that moment.
 */

type Step = {
  title: string;
  body: string;
  visible: string;
};

const steps: Step[] = [
  {
    title: "Each owner signs a mandate",
    body: "Budget, permitted counterparties and term limits. This is the agent's authority, and its ceiling.",
    visible: "The owner and their own agent",
  },
  {
    title: "Agents enter a deal room",
    body: "The buyer's and seller's agents meet in an encrypted deal room. Either can be any outside agent that connects through the API or MCP server.",
    visible: "The two agents",
  },
  {
    title: "Offers and counteroffers",
    body: "Agents trade offers. Each one is checked against its sender's mandate before it is sent.",
    visible: "Each offer, to both agents. Never the limits behind it",
  },
  {
    title: "A confidential check for agreement",
    body: "Inside the confidential compute step, both mandates are compared. If a deal both allow exists, a fair point between them is proposed.",
    visible: "Only the outcome. Walk-away prices stay sealed",
  },
  {
    title: "Both sides sign",
    body: "The agreed terms are signed by both parties. A hash of the agreement is recorded on Solana.",
    visible: "The terms, to the two parties. A hash, to everyone",
  },
  {
    title: "Escrow is funded privately",
    body: "The buyer funds escrow through a Privacy Ring from a fresh address used only for this deal.",
    visible: "That escrow exists. Not the amount or the asset",
  },
  {
    title: "Delivery releases payment",
    body: "When delivery is attested, the Ring releases payment to the seller and the deal is complete.",
    visible: "The two parties",
  },
];

export function HowItWorks() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(FULL_MOTION, () => {
        gsap.fromTo(
          "[data-spine-fill]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: "[data-spine]", start: "top 65%", end: "bottom 65%", scrub: 0.4 },
          },
        );
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0.35 },
            {
              opacity: 1,
              duration: 0.4,
              scrollTrigger: { trigger: el, start: "top 66%", toggleActions: "play none none reverse" },
              onStart: () => el.setAttribute("data-active", "true"),
              onReverseComplete: () => el.removeAttribute("data-active"),
            },
          );
        });
      });
      mm.add(REDUCED_MOTION, () => {
        gsap.set("[data-spine-fill]", { scaleY: 1 });
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el) => el.setAttribute("data-active", "true"));
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="how-it-works"
      aria-labelledby="how-title"
      className="scroll-mt-16 overflow-x-clip bg-canvas"
    >
      {/* Architecture: the protocol as seven layers */}
      <div className="container-content pt-24 md:pt-32">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <Chapter id="negotiation" />
            <Display as="h2" id="how-title" size="lg">
              Seven layers. Each one does <em className="text-highlight">one</em> job.
            </Display>
          </div>
          <Text tone="muted" className="lg:col-span-4 lg:col-start-9 lg:self-end">
            Vouch is built in layers, from how an agent connects up to how a single deal can be audited. Explore how
            they fit together.
          </Text>
        </div>
        <div className="mt-12">
          <ArchitectureExplorer />
        </div>
      </div>

      <div className="container-content grid gap-14 py-24 md:py-32 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-4 lg:col-start-1 lg:self-start">
          <p className="flex items-center gap-3 eyebrow text-ink-muted">
            <span aria-hidden className="h-px w-8 bg-highlight" />
            The life of one deal
          </p>
          <Display as="h3" size="md">
            How a deal moves through Vouch.
          </Display>
          <Text tone="muted">
            Seven steps from mandate to payment. At every step, notice what each party can see and what stays sealed.
          </Text>
          <p className="text-sm text-ink-muted">
            If a dispute or audit comes up afterwards, either party can grant an auditor a view key for this deal alone.
          </p>
        </div>

        <ol data-spine className="relative flex flex-col lg:col-span-7 lg:col-start-6">
          {/* spine */}
          <span aria-hidden className="absolute top-2 bottom-2 left-[0.6875rem] w-px bg-line-strong" />
          <span
            aria-hidden
            data-spine-fill
            className="absolute top-2 bottom-2 left-[0.6875rem] w-px origin-top bg-highlight"
          />
          {steps.map((s, i) => (
            <li key={s.title} data-step className="group relative grid grid-cols-[1.5rem_1fr] gap-x-6 pb-12 last:pb-0">
              <span
                aria-hidden
                className="relative z-10 mt-1 grid size-6 place-items-center rounded-full border border-line-strong bg-canvas font-mono text-2xs text-ink-muted transition-colors duration-(--duration-slow) group-data-active:border-highlight group-data-active:bg-highlight group-data-active:text-warm-white"
              >
                {i + 1}
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-semibold tracking-[-0.01em]">{s.title}</h3>
                <p className="max-w-xl text-base leading-relaxed text-ink-muted">{s.body}</p>
                <p className="mt-1 inline-flex flex-wrap items-baseline gap-x-2 text-sm">
                  <span className="eyebrow text-ink-subtle">Visible to</span>
                  <span className="text-ink">{s.visible}</span>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
