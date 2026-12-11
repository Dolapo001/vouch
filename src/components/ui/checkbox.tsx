import type { ComponentPropsWithRef, ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Native checkbox with a label and optional description. Native input
 * keeps keyboard, form and React Hook Form `register` behaviour for free.
 */
export function Checkbox({
  label,
  description,
  className,
  id,
  ...props
}: Omit<ComponentPropsWithRef<"input">, "type"> & { label: ReactNode; description?: ReactNode }) {
  const descId = description && id ? `${id}-desc` : undefined;
  return (
    <label
      htmlFor={id}
      className={cn(
        "flex cursor-pointer items-start gap-3 rounded-md border border-line px-3.5 py-3 transition-colors",
        "hover:bg-subtle has-checked:border-ink-subtle has-disabled:cursor-not-allowed has-disabled:opacity-60",
        "has-focus-visible:shadow-[0_0_0_3px_color-mix(in_oklab,var(--color-peach)_55%,transparent)]",
        className,
      )}
    >
      <input
        type="checkbox"
        id={id}
        aria-describedby={descId}
        className="mt-0.5 size-4 shrink-0 accent-(--color-terracotta) focus-visible:outline-none"
        {...props}
      />
      <span className="flex flex-col gap-0.5">
        <span className="text-sm font-medium text-ink">{label}</span>
        {description && (
          <span id={descId} className="text-xs text-ink-muted">
            {description}
          </span>
        )}
      </span>
    </label>
  );
}
