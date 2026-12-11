import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentPropsWithRef } from "react";

import { cn } from "@/lib/utils";

import { Spinner } from "./spinner";

export const buttonVariants = cva(
  [
    "relative inline-flex shrink-0 items-center justify-center gap-2 font-sans font-medium whitespace-nowrap",
    "transition-[background-color,color,border-color,box-shadow] duration-(--duration-fast) ease-out",
    "disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        /** Primary action. One per view where possible. */
        primary: "bg-action text-action-fg hover:bg-action-hover",
        /** Strong neutral — graphite surface. */
        secondary: "bg-inverse text-ink-inverse hover:bg-ink-muted",
        /** Bordered, quiet. */
        outline: "border border-line-strong bg-transparent text-ink hover:border-ink hover:bg-subtle",
        /** No chrome until hover. */
        ghost: "bg-transparent text-ink hover:bg-muted",
        /** Inline text action with terracotta underline. */
        link: "h-auto px-0 text-ink underline decoration-highlight decoration-1 underline-offset-[6px] hover:decoration-2",
        /** Destructive / irreversible. Uses the deep terracotta with a warning icon in context. */
        danger: "border border-action bg-transparent text-action hover:bg-action hover:text-action-fg",
      },
      size: {
        sm: "h-8 rounded-sm px-3 text-sm [&_svg]:size-3.5",
        md: "h-10 rounded-md px-4 text-sm [&_svg]:size-4",
        lg: "h-12 rounded-md px-6 text-base [&_svg]:size-4.5",
        icon: "size-10 rounded-md [&_svg]:size-4",
        "icon-sm": "size-8 rounded-sm [&_svg]:size-3.5",
      },
    },
    compoundVariants: [{ variant: "link", className: "h-auto px-0" }],
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonProps = ComponentPropsWithRef<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** Render the child element (e.g. next/link) with button styles. */
    asChild?: boolean;
    /** Shows a spinner, sets aria-busy and blocks interaction. */
    loading?: boolean;
  };

export function Button({
  className,
  variant,
  size,
  asChild = false,
  loading = false,
  disabled,
  children,
  type,
  ...props
}: ButtonProps) {
  if (asChild) {
    return (
      <Slot.Root className={cn(buttonVariants({ variant, size }), className)} {...props}>
        {children}
      </Slot.Root>
    );
  }

  return (
    <button
      type={type ?? "button"}
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <Spinner label={null} className="absolute" />}
      <span className={cn("inline-flex items-center gap-2", loading && "invisible")}>{children}</span>
    </button>
  );
}
