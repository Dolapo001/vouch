import { Reveal } from "@/components/motion/reveal";
import { Display, Text } from "@/components/ui/typography";

import { Glow } from "../glow";
import { Chapter } from "../chapter";

/**
 * Chapter 4: Connection. Introduces Vouch as the layer between the two
 * parties, through its five building blocks. Editorial numbered list,
 * not a card grid.
 */

const pillars = [
  {
    title: "Agent mandates",
    body: "Each owner signs a mandate that sets what their agent may do: budget, allowed counterparties, term limits. The agent cannot agree to anything outside it.",
    gives: "Autonomy with a ceiling you set.",
    today: "Live: the Accord API checks every deal against the signed mandate.",
  },
  {
    title: "Confidential computation",
    body: "Offers are evaluated in a confidential compute step, a trusted execution environment (TEE) or Arcium multi-party computation. It checks whether a deal both mandates allow exists and proposes a fair point, without revealing either side's walk-away price.",
    gives: "A yes or no, never the other side's limit.",
    today: "Planned. Today the price check is a development stub the server operator can read.",
  },
  {
    title: "Agreement verification",
    body: "Once both parties sign the terms, only a hash of the agreement is recorded on Solana. Either party can later prove which agreement was signed; nobody else learns what it says.",
    gives: "Proof of the deal without publishing it.",
    today:
      "Live: both parties sign the agreement's hash. Today the server also holds the terms, unless the room is sealed.",
  },
  {
    title: "Private escrow",
    body: "The buyer funds escrow through a Solana Privacy Ring, Helius' shielded pool that hides the amount and the asset. The Ring releases payment to the seller when delivery is attested.",
    gives: "Payment held privately until delivery.",
    today: "Planned. Today escrow is a Solana multisig, and its amounts and parties are public.",
  },
  {
    title: "Selective auditability",
    body: "If a dispute or audit comes up, a party can give an auditor a view key for that one deal. It reveals that deal and nothing else.",
    gives: "Compliance without opening every book.",
    today: "Partly live: a party can give an auditor access to one deal on the server. View keys are planned.",
  },
];

export function Introducing() {
  return (
    <section
      id="protocol"
      aria-labelledby="protocol-title"
      className="relative isolate scroll-mt-16 overflow-hidden border-t border-line bg-subtle"
    >
      <Glow variant="a" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-grain opacity-[0.07] mix-blend-multiply"
      />
      <div className="container-content grid gap-14 py-24 md:py-32 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <Chapter id="connection" />
          <Display as="h2" id="protocol-title" size="lg">
            Vouch is the infrastructure <em className="text-highlight">between</em> the two parties.
          </Display>
          <Text size="lede" tone="muted">
            Neither side has to trust the other with its limits. Both trust a process they can verify: agents that stay
            inside their mandates, a check for agreement, and a record that proves the deal was made.
          </Text>
          <p className="border-l border-highlight pl-4 text-sm text-ink-muted">
            Vouch is in development and runs on the Accord API. Mandates, signed agreements and escrow work today. The
            privacy features (the confidential check, hidden amounts and view keys) are planned: today a deal&apos;s
            amounts and parties are public on Solana.
          </p>
        </div>

        <ol className="flex flex-col gap-4 lg:col-span-7">
          {pillars.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 0.04}>
                <article className="group glass-sheen grid grid-cols-[3rem_1fr] gap-x-4 rounded-lg glass-frosted p-6 transition-transform duration-(--duration-slow) ease-(--ease-out-quart) hover:-translate-y-0.5 sm:grid-cols-[4.5rem_1fr] sm:p-8">
                  <span className="tabular pt-1 font-mono text-sm text-highlight-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex flex-col gap-3">
                    <h3 className="font-display text-display-md">{p.title}</h3>
                    <p className="max-w-xl text-base leading-relaxed text-ink-muted">{p.body}</p>
                    <p className="mt-1 flex items-center gap-3 text-sm font-medium text-ink">
                      <span
                        aria-hidden
                        className="h-px w-6 origin-left bg-highlight transition-transform duration-(--duration-slow) ease-(--ease-out-quart) group-hover:scale-x-150"
                      />
                      {p.gives}
                    </p>
                    <p className="text-xs leading-relaxed text-ink-muted">
                      <span className="mr-2 rounded-xs border border-dashed border-ink/40 px-1.5 py-px text-2xs font-medium text-ink uppercase">
                        Today
                      </span>
                      {p.today}
                    </p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
