"use client";

import { ArrowRight, Eye, Link2, Lock } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { SimulatedBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

/**
 * What opening a sealed deal reveals: who sees what. Every value here is
 * illustrative (a compute purchase); limits are never shown, only that
 * they stayed sealed.
 */
export function SealedDealDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      material="glass"
      size="xl"
      title={
        <span className="flex flex-wrap items-center gap-3">
          <span className="font-display text-2xl font-normal">Inside a sealed deal</span>
          <SimulatedBadge label="Illustration · planned design" />
        </span>
      }
      description="How a closed deal is designed to look once Vouch's privacy features ship. Today, a deal's amounts and parties are public on Solana."
      footer={
        <Button asChild variant="outline" onClick={() => onOpenChange(false)}>
          <Link href="#how-it-works">
            See how a deal is made
            <ArrowRight aria-hidden />
          </Link>
        </Button>
      }
    >
      <div className="grid gap-3 md:grid-cols-3">
        <Column
          icon={<Eye aria-hidden />}
          title="Buyer sees"
          rows={[
            ["Agreed terms", "500 GPU-hours, 30 days"],
            ["Agreed price", "Shared with seller"],
            ["Seller's floor price", null],
          ]}
        />
        <Column
          icon={<Eye aria-hidden />}
          title="Seller sees"
          rows={[
            ["Agreed terms", "500 GPU-hours, 30 days"],
            ["Agreed price", "Shared with buyer"],
            ["Buyer's budget", null],
          ]}
        />
        <Column
          tinted
          icon={<Link2 aria-hidden />}
          title="Recorded on Solana"
          rows={[
            ["Agreement", "Hash only, not the terms"],
            ["Escrow", "Amount hidden (planned)"],
            ["Addresses", "Visible; fresh per deal"],
          ]}
        />
      </div>

      <p className="mt-5 flex items-start gap-2 border-l border-highlight pl-3 text-xs leading-relaxed text-ink-muted">
        Planned design: neither walk-away price leaves its owner. A confidential compute step checks that a deal is
        possible without revealing either limit, and an auditor can be given a view key that opens this one deal and
        nothing else.
      </p>
    </Modal>
  );
}

function Column({
  icon,
  title,
  rows,
  tinted = false,
}: {
  icon: ReactNode;
  title: string;
  /** null value = stayed sealed */
  rows: [string, string | null][];
  tinted?: boolean;
}) {
  return (
    <section className={tinted ? "rounded-md p-4 glass-tinted" : "rounded-md p-4 glass-clear"}>
      <h3 className="flex items-center gap-2 eyebrow text-ink-muted [&_svg]:size-3.5">
        {icon}
        {title}
      </h3>
      <dl className="mt-3 flex flex-col divide-y divide-line">
        {rows.map(([label, value]) => (
          <div key={label} className="flex flex-col gap-1 py-2.5">
            <dt className="text-xs text-ink-muted">{label}</dt>
            <dd className="text-sm text-ink">
              {value ?? (
                <span className="inline-flex items-center gap-1 rounded-xs bg-accent-soft px-1.5 py-0.5 text-2xs font-medium">
                  <Lock className="size-3" aria-hidden />
                  Sealed, never shared
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
