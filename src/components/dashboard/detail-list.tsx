import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export type DetailRow = { label: ReactNode; value: ReactNode; hint?: ReactNode };

/** Label/value pairs for detail panels. A real <dl> for screen readers. */
export function DetailList({ rows, className }: { rows: DetailRow[]; className?: string }) {
  return (
    <dl className={cn("divide-y divide-line", className)}>
      {rows.map((r, i) => (
        <div
          key={i}
          className="flex flex-col gap-1 px-5 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
        >
          <dt className="shrink-0 text-xs text-ink-muted">{r.label}</dt>
          <dd className="flex min-w-0 flex-col text-sm text-ink sm:items-end sm:text-right">
            {r.value}
            {r.hint && <span className="text-xs text-ink-muted">{r.hint}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
