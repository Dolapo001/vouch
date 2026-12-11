import type { ReactNode } from "react";

import { Breadcrumbs, type Crumb } from "@/components/ui/navigation";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  title: ReactNode;
  description?: ReactNode;
  breadcrumbs?: Crumb[];
  /** Right-aligned actions. */
  actions?: ReactNode;
  /** Small inline badges after the title (status, "Sample data", …). */
  meta?: ReactNode;
  className?: string;
};

/** Consistent heading block for every application page. */
export function PageHeader({ title, description, breadcrumbs, actions, meta, className }: PageHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-4 border-b border-line pb-6", className)}>
      {breadcrumbs && breadcrumbs.length > 1 && <Breadcrumbs items={breadcrumbs} />}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-semibold tracking-[-0.015em] text-ink">{title}</h1>
            {meta}
          </div>
          {description && <p className="max-w-2xl text-sm text-ink-muted">{description}</p>}
        </div>
        {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
      </div>
    </div>
  );
}
