import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * A single headline figure with one line of context. No sparkline: a
 * number and what it means beats a decorative chart.
 */
export function MetricCard({
  label,
  value,
  context,
  icon,
  href,
}: {
  label: string;
  value: string;
  context: string;
  icon?: ReactNode;
  href?: string;
}) {
  const body = (
    <>
      <div className="flex items-center justify-between gap-2">
        <p className="eyebrow text-ink-muted">{label}</p>
        <span aria-hidden className="text-ink-subtle [&_svg]:size-4">
          {href ? (
            <ArrowUpRight className="transition-transform duration-(--duration-base) group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          ) : (
            icon
          )}
        </span>
      </div>
      <p className="tabular mt-3 font-mono text-3xl tracking-tight text-ink">{value}</p>
      <p className="mt-1.5 text-xs text-ink-muted">{context}</p>
    </>
  );

  const cls = "group flex flex-col rounded-lg border border-line bg-surface p-5";

  return href ? (
    <Link
      href={href}
      className={cn(
        cls,
        "transition-[box-shadow,transform] duration-(--duration-base) hover:-translate-y-0.5 hover:shadow-raised motion-reduce:hover:translate-y-0",
      )}
    >
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}
