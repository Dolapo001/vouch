import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Titled dashboard section. Headings are real h2s so the page has a
 * navigable outline; `action` sits top-right (usually a "View all" link).
 */
export function Panel({
  id,
  title,
  description,
  action,
  children,
  className,
}: {
  id?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const headingId = id ? `${id}-title` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("flex min-w-0 scroll-mt-24 flex-col rounded-lg border border-line bg-surface", className)}
    >
      <header className="flex items-start justify-between gap-3 border-b border-line px-5 py-4">
        <div className="flex flex-col gap-0.5">
          <h2 id={headingId} className="text-sm font-semibold text-ink">
            {title}
          </h2>
          {description && <p className="text-xs text-ink-muted">{description}</p>}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </header>
      <div className="flex-1">{children}</div>
    </section>
  );
}
