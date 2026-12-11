import { AlertTriangle, RotateCcw } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Button } from "./button";

/**
 * Something failed to load. Says what, and offers the one useful action:
 * try again. Announced to screen readers when it appears.
 */
export function ErrorState({
  title = "Couldn't load this",
  description = "Something went wrong while loading. Your data hasn't changed.",
  onRetry,
  className,
  children,
}: {
  title?: ReactNode;
  description?: ReactNode;
  onRetry?: () => void;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center gap-3 rounded-md border border-dashed border-action/40 px-6 py-10 text-center",
        className,
      )}
    >
      <div aria-hidden className="grid size-10 place-items-center rounded-md bg-accent-soft text-action [&_svg]:size-5">
        <AlertTriangle />
      </div>
      <div className="flex max-w-sm flex-col gap-1">
        <p className="font-semibold text-ink">{title}</p>
        <p className="text-sm text-ink-muted">{description}</p>
      </div>
      {children}
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry} className="mt-1">
          <RotateCcw aria-hidden />
          Try again
        </Button>
      )}
    </div>
  );
}
