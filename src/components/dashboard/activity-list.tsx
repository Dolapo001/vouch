import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export type ActivityItem = {
  id: string;
  icon?: ReactNode;
  title: ReactNode;
  detail?: ReactNode;
  /** Right-aligned: usually a status badge. */
  aside?: ReactNode;
  time?: string;
};

/** Compact list of things that happened or need attention. */
export function ActivityList({ items, className }: { items: ActivityItem[]; className?: string }) {
  return (
    <ul className={cn("divide-y divide-line", className)}>
      {items.map((item) => (
        <li key={item.id} className="flex items-start gap-3 px-5 py-3.5">
          {item.icon && (
            <span
              aria-hidden
              className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-sm bg-subtle text-ink-muted [&_svg]:size-4"
            >
              {item.icon}
            </span>
          )}
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <p className="text-sm text-ink">{item.title}</p>
            {item.detail && <p className="text-xs text-ink-muted">{item.detail}</p>}
            {item.time && <p className="text-2xs text-ink-subtle">{item.time}</p>}
          </div>
          {item.aside && <div className="shrink-0">{item.aside}</div>}
        </li>
      ))}
    </ul>
  );
}
