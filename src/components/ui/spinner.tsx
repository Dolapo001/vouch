import { cn } from "@/lib/utils";

type SpinnerProps = {
  className?: string;
  /** Accessible label. Pass `null` when a parent already announces the busy state. */
  label?: string | null;
};

/** Thin rotating arc. Inherits colour from `currentColor`. */
export function Spinner({ className, label = "Loading" }: SpinnerProps) {
  return (
    <span
      role={label ? "status" : undefined}
      aria-label={label ?? undefined}
      aria-hidden={label ? undefined : true}
      className={cn("inline-block size-4 shrink-0", className)}
    >
      <svg
        viewBox="0 0 16 16"
        fill="none"
        className="size-full animate-spin motion-reduce:animate-[spin_1.6s_linear_infinite]"
      >
        <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.5" />
        <path d="M14.5 8A6.5 6.5 0 0 0 8 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </span>
  );
}
