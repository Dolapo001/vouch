import { cva, type VariantProps } from "class-variance-authority";
import { AlertTriangle, CheckCircle2, Circle, Clock, FlaskConical, Lock } from "lucide-react";
import type { ComponentPropsWithRef, ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Spinner } from "./spinner";

export const badgeVariants = cva(
  "inline-flex h-6 items-center gap-1.5 rounded-sm px-2 text-xs font-medium whitespace-nowrap [&_svg]:size-3.5 [&_svg]:shrink-0",
  {
    variants: {
      tone: {
        neutral: "bg-muted text-ink",
        outline: "border border-line-strong text-ink-muted",
        accent: "bg-accent-soft text-ink",
        strong: "bg-inverse text-ink-inverse",
        action: "bg-action text-action-fg",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
);

export type BadgeProps = ComponentPropsWithRef<"span"> & VariantProps<typeof badgeVariants>;

export function Badge({ tone, className, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}

/* ------------------------------------------------------------------ */
/* StatusBadge                                                          */
/* With only five brand colours, state is never conveyed by colour      */
/* alone: every status pairs a distinct icon with its text label.       */
/* ------------------------------------------------------------------ */

export type Status = "pending" | "processing" | "completed" | "failed" | "draft";

const statusConfig: Record<Status, { label: string; tone: NonNullable<BadgeProps["tone"]>; icon: ReactNode }> = {
  draft: { label: "Draft", tone: "outline", icon: <Circle aria-hidden /> },
  pending: { label: "Pending", tone: "neutral", icon: <Clock aria-hidden /> },
  processing: { label: "Processing", tone: "accent", icon: <Spinner label={null} className="size-3.5" /> },
  completed: { label: "Completed", tone: "strong", icon: <CheckCircle2 aria-hidden /> },
  failed: { label: "Failed", tone: "action", icon: <AlertTriangle aria-hidden /> },
};

export function StatusBadge({ status, label, className }: { status: Status; label?: string; className?: string }) {
  const cfg = statusConfig[status];
  return (
    <Badge tone={cfg.tone} className={className}>
      {cfg.icon}
      {label ?? cfg.label}
    </Badge>
  );
}

/** Marks illustrative content. Required on any simulated or sample data. */
export function SimulatedBadge({ label = "Simulated", className }: { label?: string; className?: string }) {
  return (
    <Badge tone="outline" className={cn("border-dashed", className)}>
      <FlaskConical aria-hidden />
      {label}
    </Badge>
  );
}

/** Marks information that stays confidential to its owner. */
export function ConfidentialBadge({ label = "Confidential", className }: { label?: string; className?: string }) {
  return (
    <Badge tone="accent" className={className}>
      <Lock aria-hidden />
      {label}
    </Badge>
  );
}
