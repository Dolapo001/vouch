import { Check, Scale } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { Display, Text } from "@/components/ui/typography";

import { Chapter } from "../chapter";

/**
 * Chapter 6: Certainty. Where things stand, stated plainly: what runs
 * today on the Accord API, what's still planned, and what each part
 * rests on. Nothing planned is described as live.
 */

const liveItems = [
  {
    title: "Mandates the server enforces",
    body: "Each agent acts within limits its owner signed. Offers outside them are refused, whatever the agent is told.",
  },
  {
    title: "Agreements both sides sign",
    body: "Each party signs the hash of the same terms, and agents check that hash themselves before signing.",
  },
  {
    title: "Escrow on Solana",
    body: "Each deal is a multisig of buyer, seller and arbitrator; any two can pay out. Payment releases after delivery is attested.",
  },
  {
    title: "Audit access to one deal",
    body: "A party can let a named auditor read a single deal's agreement and escrow status, and nothing else.",
  },
];

const plannedItems = [
  {
    title: "Sealed walk-away prices",
    body: "Today the price-matching step is a development stub the operator can read. Planned: a TEE or MPC check that neither side, nor Vouch, can see into.",
  },
  {
    title: "Hidden amounts",
    body: "Today a deal's amounts and parties are public on Solana. Planned: escrow through a shielded pool, with a fresh address per deal.",
  },
  {
    title: "View keys",
    body: "Today audit access is a permission on the server. Planned: a key that cryptographically opens one deal.",
  },
];

const assumptions = [
  {
    title: "It hasn't been audited",
    body: "The API is new and unaudited, so the hosted service caps the size of every deal.",
  },
  {
    title: "Delivery",
    body: "Payment releases on an attestation from the party named in the terms. Proving delivery relies on that attestor.",
  },
  {
    title: "Legal standing",
    body: "A signed hash proves which agreement was made. On its own, it isn't a legal contract.",
  },
];

function Planned() {
  return (
    <span className="ml-2 inline-flex rounded-xs border border-dashed border-ink/40 px-1.5 align-middle font-sans text-2xs font-medium tracking-normal text-ink-muted uppercase">
      Planned
    </span>
  );
}

export function Security() {
  return (
    <section
      id="security"
      aria-labelledby="security-title"
      className="relative isolate scroll-mt-16 overflow-hidden border-t border-line bg-muted"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-blueprint [mask-image:linear-gradient(to_bottom,black,transparent_70%)] opacity-60"
      />
      <div className="container-content py-24 md:py-32">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-6 lg:col-span-6">
            <Chapter id="certainty" />
            <Display as="h2" id="security-title" size="lg">
              Built to be private. Not private yet.
            </Display>
          </div>
          <Text size="lede" tone="muted" className="lg:col-span-5 lg:col-start-8 lg:self-end">
            Certainty starts with knowing what actually runs today, what is still planned, and what each part rests on.
          </Text>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-0">
          <Reveal className="lg:border-r lg:border-line-strong lg:pr-12">
            <h3 className="flex items-center gap-3 text-sm font-semibold">
              <span className="grid size-7 place-items-center rounded-sm bg-inverse text-ink-inverse">
                <Check className="size-4" aria-hidden />
              </span>
              Live today
            </h3>
            <dl className="mt-6 flex flex-col">
              {liveItems.map((item) => (
                <div key={item.title} className="border-t border-line-strong py-5">
                  <dt className="font-display text-xl">{item.title}</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-ink-muted">{item.body}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.1} className="lg:pl-12">
            <h3 className="flex items-center gap-3 text-sm font-semibold">
              <span className="grid size-7 place-items-center rounded-sm border border-ink/30 text-ink">
                <Scale className="size-4" aria-hidden />
              </span>
              Privacy: planned, not live
            </h3>
            <dl className="mt-6 flex flex-col">
              {plannedItems.map((item) => (
                <div key={item.title} className="border-t border-line-strong py-5">
                  <dt className="font-display text-xl">
                    {item.title}
                    <Planned />
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-ink-muted">{item.body}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-10 text-sm font-semibold">What you are trusting</h3>
            <dl className="mt-4 flex flex-col">
              {assumptions.map((item) => (
                <div key={item.title} className="border-t border-line-strong py-5">
                  <dt className="font-display text-xl">{item.title}</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-ink-muted">{item.body}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
