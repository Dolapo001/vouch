"use client";

import {
  ArrowLeftRight,
  BadgeCheck,
  Check,
  Cpu,
  EyeOff,
  FileSignature,
  Globe,
  Link2,
  Lock,
  MessageSquare,
  PackageCheck,
  Shield,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { motion } from "motion/react";

import { motion as tokens } from "@/lib/tokens";
import { cn } from "@/lib/utils";

import type { DealEvent, EventKind, Party, Perspective, Stage } from "./types";

/* ------------------------------------------------------------------ */
/* Perspective                                                          */
/* ------------------------------------------------------------------ */

export const perspectives: { id: Perspective; label: string; short: string; icon: LucideIcon; blurb: string }[] = [
  {
    id: "buyer",
    label: "Buyer",
    short: "Buyer",
    icon: Wallet,
    blurb: "What the buyer's side can see: its own limits, the offers and the outcome.",
  },
  {
    id: "seller",
    label: "Seller",
    short: "Seller",
    icon: PackageCheck,
    blurb: "What the seller's side can see: its own limits, the offers and the outcome.",
  },
  {
    id: "compute",
    label: "Confidential compute",
    short: "Compute",
    icon: Cpu,
    blurb: "What the confidential compute step handles: sealed limits in, a proposed price out.",
  },
  {
    id: "public",
    label: "Public chain",
    short: "Public",
    icon: Globe,
    blurb: "What anyone looking at Solana can see.",
  },
];

export function PerspectiveSwitch({ value, onChange }: { value: Perspective; onChange: (p: Perspective) => void }) {
  return (
    <div
      role="radiogroup"
      aria-label="View the deal as"
      className="grid grid-cols-2 gap-1 rounded-md border border-line-strong bg-canvas/70 p-1 sm:grid-cols-4"
    >
      {perspectives.map((p) => {
        const active = value === p.id;
        return (
          <button
            key={p.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(p.id)}
            onKeyDown={(e) => {
              const i = perspectives.findIndex((x) => x.id === value);
              if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                e.preventDefault();
                onChange(perspectives[(i + 1) % perspectives.length].id);
              }
              if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                e.preventDefault();
                onChange(perspectives[(i - 1 + perspectives.length) % perspectives.length].id);
              }
            }}
            tabIndex={active ? 0 : -1}
            className={cn(
              "relative flex items-center justify-center gap-1.5 rounded-sm px-2 py-2 text-xs font-medium transition-colors duration-(--duration-base)",
              active ? "text-ink-inverse" : "text-ink-muted hover:text-ink",
            )}
          >
            {active && (
              <motion.span
                layoutId="perspective-pill"
                className="absolute inset-0 rounded-sm bg-inverse"
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
              />
            )}
            <p.icon className="relative size-3.5" aria-hidden />
            <span className="relative">{p.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Stage rail                                                           */
/* ------------------------------------------------------------------ */

export function StageRail({
  stages,
  viewing,
  reached,
  onSelect,
}: {
  stages: Stage[];
  viewing: number;
  reached: number;
  onSelect: (i: number) => void;
}) {
  return (
    <nav aria-label="Deal stages">
      <ol className="grid grid-cols-9 gap-1">
        {stages.map((s, i) => {
          const done = i < reached || (i === reached && i === stages.length - 1);
          const current = i === viewing;
          const locked = i > reached;
          return (
            <li key={s.id} className="min-w-0">
              <button
                type="button"
                disabled={locked}
                onClick={() => onSelect(i)}
                aria-current={current ? "step" : undefined}
                aria-label={`Stage ${i + 1}: ${s.title}${locked ? " (not reached yet)" : done ? " (completed)" : ""}`}
                className="group flex w-full flex-col gap-2 text-left disabled:cursor-not-allowed"
              >
                <span
                  className={cn(
                    "h-1 w-full rounded-full transition-colors duration-(--duration-slow)",
                    current ? "bg-highlight" : i <= reached ? "bg-ink/70" : "bg-line-strong",
                  )}
                />
                <span className="hidden items-center gap-1.5 lg:flex">
                  <span
                    className={cn(
                      "font-mono text-2xs",
                      current ? "text-highlight-ink" : locked ? "text-ink-subtle" : "text-ink-muted",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "truncate text-2xs",
                      current
                        ? "font-medium text-ink"
                        : locked
                          ? "text-ink-subtle"
                          : "text-ink-muted group-hover:text-ink",
                    )}
                  >
                    {s.short}
                  </span>
                  {done && !current && <Check className="size-3 shrink-0 text-ink-muted" aria-hidden />}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Party panel                                                          */
/* ------------------------------------------------------------------ */

export function PartyPanel({ party, perspective }: { party: Party; perspective: Perspective }) {
  const own = perspective === party.id;
  const Icon = party.id === "buyer" ? Wallet : PackageCheck;
  return (
    <section
      aria-label={`${party.role} agent`}
      className={cn(
        "relative flex flex-col rounded-lg p-5 transition-shadow duration-(--duration-slow)",
        own ? "glass-sheen glass-frosted shadow-overlay ring-1 ring-highlight/50" : "glass-sheen glass-frosted",
      )}
    >
      <header className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-sm bg-inverse text-ink-inverse">
            <Icon className="size-4" aria-hidden />
          </span>
          <div>
            <p className="font-display text-xl leading-tight">{party.agent}</p>
            <p className="text-xs text-ink-muted">{party.descriptor}</p>
          </div>
        </div>
        {own && <span className="rounded-xs bg-action px-1.5 py-0.5 text-2xs font-medium text-action-fg">You</span>}
      </header>

      <div className="mt-5 flex items-center justify-between">
        <p className="eyebrow text-ink-muted">Mandate</p>
        <span className="inline-flex items-center gap-1 text-2xs text-ink-muted">
          <BadgeCheck className="size-3.5" aria-hidden />
          Signed by owner
        </span>
      </div>
      <dl className="mt-2 flex flex-col divide-y divide-line">
        {party.mandate.map((f) => (
          <div key={f.label} className="flex items-center justify-between gap-3 py-2.5">
            <dt className="text-xs text-ink-muted">{f.label}</dt>
            <dd className="text-right text-sm">
              {own ? (
                <span className="inline-flex flex-col items-end gap-0.5">
                  <span className={cn("text-ink", f.value.startsWith("$") && "tabular font-mono")}>{f.value}</span>
                  {f.private && (
                    <span className="inline-flex items-center gap-1 text-2xs text-highlight-ink">
                      <Lock className="size-3" aria-hidden />
                      Only you
                    </span>
                  )}
                </span>
              ) : (
                <Sealed label={perspective === "compute" && f.private ? "Sealed input" : "Sealed"} />
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Sealed({ label = "Sealed" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-xs bg-accent-soft px-1.5 py-0.5 text-2xs font-medium text-ink">
      <Lock className="size-3" aria-hidden />
      {label}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Deal room log                                                        */
/* ------------------------------------------------------------------ */

const kindIcon: Record<EventKind, LucideIcon> = {
  system: Shield,
  offer: MessageSquare,
  counter: ArrowLeftRight,
  compute: Cpu,
  signature: FileSignature,
  chain: Link2,
  escrow: Wallet,
  attestation: PackageCheck,
};

const fromLabel: Record<DealEvent["from"], string> = {
  buyer: "Buyer agent",
  seller: "Seller agent",
  vouch: "Vouch",
  compute: "Confidential compute",
  chain: "Solana",
  oracle: "Delivery oracle",
};

export function DealLog({
  events,
  perspective,
  currentStage,
}: {
  events: (DealEvent & { stage: number })[];
  perspective: Perspective;
  currentStage: number;
}) {
  // The public chain doesn't know the deal room exists: it only sees on-chain traces.
  const shown = events.filter((e) => perspective !== "public" || e.visibleTo.includes("public") || e.publicTrace);

  return (
    <ol aria-label="Deal room activity" className="flex flex-col gap-2">
      {shown.length === 0 && (
        <motion.li
          key="empty"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-2 rounded-md border border-dashed border-line-strong px-4 py-6 text-sm text-ink-muted"
        >
          <EyeOff className="size-4" aria-hidden />
          Nothing is visible from this view yet.
        </motion.li>
      )}
      {shown.map((e) => {
        const readable = e.visibleTo.includes(perspective);
        const Icon = kindIcon[e.kind];
        const isNew = e.stage === currentStage;
        return (
          <motion.li
            key={e.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: tokens.duration.slow, ease: tokens.ease.outQuart }}
            className={cn(
              "flex gap-3 rounded-md border px-3.5 py-3",
              readable
                ? isNew
                  ? "border-highlight/40 bg-warm-white/80"
                  : "border-line bg-warm-white/55"
                : "border-dashed border-line-strong bg-transparent",
            )}
          >
            <span
              className={cn(
                "mt-0.5 grid size-7 shrink-0 place-items-center rounded-sm",
                readable
                  ? isNew
                    ? "bg-highlight text-warm-white"
                    : "bg-sand text-ink"
                  : "bg-accent-soft/60 text-ink-muted",
              )}
            >
              {readable ? <Icon className="size-3.5" aria-hidden /> : <Lock className="size-3.5" aria-hidden />}
            </span>
            <div className="min-w-0 flex-1">
              <p className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                <span className={cn("text-sm font-medium", readable ? "text-ink" : "text-ink-muted")}>
                  {readable
                    ? e.title
                    : perspective === "public"
                      ? e.publicTrace
                      : (e.sealedAs ?? "Not visible to this party")}
                </span>
                <span className="text-2xs text-ink-subtle">
                  {readable
                    ? fromLabel[e.from]
                    : perspective === "public"
                      ? "On-chain trace"
                      : "Not visible from this view"}
                </span>
              </p>
              {readable && <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">{e.detail}</p>}
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}
