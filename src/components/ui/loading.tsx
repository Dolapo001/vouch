import type { ComponentPropsWithRef, ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Spinner } from "./spinner";

/**
 * Placeholder block that mirrors the shape of content still loading.
 * Hidden from assistive tech: wrap a group in <LoadingRegion> so the
 * busy state is announced once.
 */
export function Skeleton({ className, ...props }: ComponentPropsWithRef<"div">) {
  return (
    <div
      aria-hidden
      className={cn(
        "animate-shimmer rounded-sm bg-[linear-gradient(90deg,var(--color-sand)_0%,var(--color-subtle)_50%,var(--color-sand)_100%)] bg-size-[200%_100%]",
        className,
      )}
      {...props}
    />
  );
}

/** Announces a loading region to screen readers. */
export function LoadingRegion({
  label = "Loading",
  className,
  children,
}: {
  label?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div role="status" aria-live="polite" aria-busy="true" className={className}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}

/** Centered spinner with a short label, for panels and whole pages. */
export function LoadingState({ label = "Loading", className }: { label?: string; className?: string }) {
  return (
    <div role="status" className={cn("flex items-center justify-center gap-3 py-12 text-sm text-ink-muted", className)}>
      <Spinner label={null} />
      <span>{label}…</span>
    </div>
  );
}

/** Ready-made skeleton for a list or table body. */
export function SkeletonRows({ rows = 4, className }: { rows?: number; className?: string }) {
  return (
    <LoadingRegion className={cn("flex flex-col gap-3", className)}>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="flex items-center gap-4">
          <Skeleton className="size-8 shrink-0 rounded-md" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-3 w-2/5" />
            <Skeleton className="h-3 w-3/5" />
          </div>
          <Skeleton className="h-6 w-20" />
        </div>
      ))}
    </LoadingRegion>
  );
}
