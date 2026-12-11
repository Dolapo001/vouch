import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type EmptyStateProps = {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** One primary action, optionally one secondary. */
  action?: ReactNode;
  className?: string;
  /** `inline` for inside cards/tables, `page` for whole-page states. */
  variant?: "inline" | "page";
};

/**
 * Says why something is empty and what to do next. Avoid cute
 * illustrations: an icon in a quiet frame is enough.
 */
export function EmptyState({ icon, title, description, action, className, variant = "inline" }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center",
        variant === "page"
          ? "min-h-[50vh] gap-4 px-6 py-16"
          : "gap-3 rounded-md border border-dashed border-line-strong px-6 py-12",
        className,
      )}
    >
      {icon && (
        <div
          aria-hidden
          className="grid size-11 place-items-center rounded-md border border-line bg-subtle text-ink-muted [&_svg]:size-5"
        >
          {icon}
        </div>
      )}
      <div className="flex max-w-sm flex-col gap-1.5">
        <p className={cn("font-semibold text-ink", variant === "page" ? "text-lg" : "text-base")}>{title}</p>
        {description && <p className="text-sm text-ink-muted">{description}</p>}
      </div>
      {action && <div className="mt-2 flex flex-wrap items-center justify-center gap-2">{action}</div>}
    </div>
  );
}
