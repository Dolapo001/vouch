"use client";

import { Eye, Lock } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type ReactNode } from "react";

import { Display, Text } from "@/components/ui/typography";
import { FULL_MOTION, ScrollTrigger, gsap, useGSAP } from "@/lib/gsap";
import { motion as tokens } from "@/lib/tokens";
import { cn } from "@/lib/utils";

import { Glow } from "../glow";
import { Chapter } from "../chapter";

/**
 * Chapter 2 (Tension) → 3 (Privacy).
 *
 * The same negotiation shown twice: first the conventional way, where
 * each side's limits end up on the table; then with Vouch, where those
 * limits stay sealed and only offers and the outcome move between them.
 *
 * Desktop: scrolling through the section flips from exposed to sealed
 * (a sticky stage, no pinning or scroll-jacking). Everyone can also
 * switch views with the toggle.
 */

type Row = { label: string; value: string };

const buyer: Row[] = [
  { label: "Confidential budget", value: "$480,000" },
  { label: "Deadline", value: "Must close by Q3" },
  { label: "Alternatives", value: "One other supplier" },
  { label: "Negotiating position", value: "Opens at $350,000" },
];

const seller: Row[] = [
  { label: "Minimum acceptable price", value: "$410,000" },
  { label: "Capacity", value: "34% of GPUs idle" },
  { label: "Commercial constraint", value: "Needs a 12-month term" },
  { label: "Negotiating position", value: "Opens at $520,000" },
];

const crossesExposed = [
  "Budgets and walk-away prices",
  "Deadlines and pressure points",
  "Alternatives and leverage",
  "Once shared, none of it can be taken back",
];

const crossesSealed = [
  "Offers and counteroffers, each inside its owner's mandate",
  "Whether a deal both sides allow exists",
  "The final terms, once both parties sign",
];

export function Problem() {
  const root = useRef<HTMLElement>(null);
  const [sealed, setSealed] = useState(false);
  const userChose = useRef(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${FULL_MOTION} and (min-width: 1024px)`, () => {
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            if (!userChose.current) setSealed(self.progress > 0.45);
          },
        });
        return () => st.kill();
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const choose = (value: boolean) => {
    userChose.current = true;
    setSealed(value);
  };

  return (
    <section
      ref={root}
      id="problem"
      aria-labelledby="problem-title"
      className="relative isolate scroll-mt-16 bg-canvas lg:h-[220vh]"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="sticky top-0 h-svh">
          <Glow variant="b" />
        </div>
      </div>
      <div className="container-content py-24 lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:py-0 lg:pt-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Copy */}
          <div className="flex flex-col gap-6 lg:col-span-4">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={sealed ? "privacy" : "tension"}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: tokens.duration.base }}
              >
                <Chapter id={sealed ? "privacy" : "tension"} />
              </motion.div>
            </AnimatePresence>
            <Display as="h2" id="problem-title" size="lg">
              You shouldn&apos;t have to reveal your hand to make a deal.
            </Display>
            <Text tone="muted">
              Today, closing a deal means telling the other side far more than the deal needs: what you can afford, how
              soon you need it, what else you could do instead. Whoever learns more negotiates better.
            </Text>
            <Text tone="muted">
              With Vouch, each side&apos;s limits stay with its owner. The agents still negotiate. They just never see
              each other&apos;s hand.
            </Text>

            <div
              role="group"
              aria-label="Compare negotiation styles"
              className="mt-2 inline-flex self-start rounded-md border border-line-strong p-1"
            >
              <ToggleButton active={!sealed} onClick={() => choose(false)} icon={<Eye aria-hidden />}>
                Conventional
              </ToggleButton>
              <ToggleButton active={sealed} onClick={() => choose(true)} icon={<Lock aria-hidden />}>
                With Vouch
              </ToggleButton>
            </div>
          </div>

          {/* The table */}
          <div className="lg:col-span-8">
            <p className="sr-only" aria-live="polite">
              {sealed
                ? "Showing the negotiation with Vouch: both sides' limits are sealed."
                : "Showing a conventional negotiation: both sides' limits are exposed."}
            </p>
            <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr] md:gap-0">
              <PartyCard party="Buyer" company="A data-labelling company" rows={buyer} sealed={sealed} />
              <Crossing sealed={sealed} />
              <PartyCard party="Seller" company="A GPU compute provider" rows={seller} sealed={sealed} align="right" />
            </div>
            <p className="mt-4 text-xs text-ink-subtle">
              Illustrative figures for a compute purchase. The sealed view is the planned design; it isn&apos;t live
              yet.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ToggleButton({
  active,
  onClick,
  icon,
  children,
}: {
  active: boolean;
  onClick: () => void;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "relative inline-flex h-9 items-center gap-2 rounded-sm px-3.5 text-sm font-medium transition-colors duration-(--duration-fast) [&_svg]:size-3.5",
        active ? "text-ink-inverse" : "text-ink-muted hover:text-ink",
      )}
    >
      {active && (
        <motion.span
          layoutId="problem-toggle"
          className="absolute inset-0 rounded-sm bg-inverse"
          transition={{ type: "spring", stiffness: 500, damping: 40 }}
        />
      )}
      <span className="relative inline-flex items-center gap-2">
        {icon}
        {children}
      </span>
    </button>
  );
}

function PartyCard({
  party,
  company,
  rows,
  sealed,
  align = "left",
}: {
  party: string;
  company: string;
  rows: Row[];
  sealed: boolean;
  align?: "left" | "right";
}) {
  return (
    <div
      className={cn(
        "glass-sheen flex flex-col rounded-lg glass-frosted p-5 transition-shadow duration-(--duration-slow) sm:p-6",
        sealed && "shadow-overlay",
      )}
    >
      <div className={cn("flex items-baseline justify-between gap-3", align === "right" && "md:flex-row-reverse")}>
        <p className="font-display text-2xl">{party}</p>
        <p className="text-xs text-ink-muted">{company}</p>
      </div>
      <dl className="mt-5 flex flex-col divide-y divide-line">
        {rows.map((row, i) => (
          <div key={row.label} className="flex items-center justify-between gap-3 py-3">
            <dt className="text-xs text-ink-muted">{row.label}</dt>
            <dd className="relative min-h-6 text-right">
              <AnimatePresence mode="popLayout" initial={false}>
                {sealed ? (
                  <motion.span
                    key="sealed"
                    initial={{ opacity: 0, filter: "blur(6px)" }}
                    animate={{ opacity: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: i * 0.06, duration: tokens.duration.slow }}
                    className="inline-flex items-center gap-1.5 rounded-xs bg-accent-soft px-2 py-0.5 text-xs font-medium text-ink"
                  >
                    <Lock className="size-3" aria-hidden />
                    Sealed
                    <span className="sr-only"> — known only to the {party.toLowerCase()}</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="exposed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, filter: "blur(8px)" }}
                    transition={{ delay: i * 0.04, duration: tokens.duration.base }}
                    className={cn("text-sm text-ink", row.value.startsWith("$") && "font-mono")}
                  >
                    {row.value}
                  </motion.span>
                )}
              </AnimatePresence>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** What actually moves between the two parties. */
function Crossing({ sealed }: { sealed: boolean }) {
  const items = sealed ? crossesSealed : crossesExposed;
  return (
    <div className="relative flex flex-col items-center justify-center md:w-52 md:px-5">
      {/* the table line */}
      <div
        aria-hidden
        className={cn(
          "absolute top-1/2 hidden h-px w-full transition-colors duration-(--duration-slow) md:block",
          sealed ? "bg-highlight" : "bg-line-strong",
        )}
      />
      <div className="glass-sheen w-full rounded-md p-4 glass-clear">
        <p className="eyebrow text-ink-muted">{sealed ? "What crosses the table" : "What ends up on the table"}</p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul
            key={sealed ? "s" : "e"}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: tokens.duration.base }}
            className="mt-3 flex flex-col gap-2 text-xs leading-snug text-ink"
          >
            {items.map((t) => (
              <li key={t} className="flex gap-2">
                <span
                  aria-hidden
                  className={cn("mt-1.5 size-1 shrink-0 rounded-full", sealed ? "bg-highlight" : "bg-ink-subtle")}
                />
                {t}
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}
