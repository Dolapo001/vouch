import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef, ElementType } from "react";

import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Display — editorial serif for marketing headlines                    */
/* ------------------------------------------------------------------ */

const displayVariants = cva("font-display font-normal text-ink [font-optical-sizing:auto]", {
  variants: {
    size: {
      "2xl": "text-display-2xl",
      xl: "text-display-xl",
      lg: "text-display-lg",
      md: "text-display-md",
    },
  },
  defaultVariants: { size: "xl" },
});

type DisplayProps<T extends ElementType> = {
  as?: T;
} & VariantProps<typeof displayVariants> &
  Omit<ComponentPropsWithoutRef<T>, "as">;

export function Display<T extends ElementType = "h1">({ as, size, className, ...props }: DisplayProps<T>) {
  const Comp: ElementType = as ?? "h1";
  return <Comp className={cn(displayVariants({ size }), className)} {...props} />;
}

/* ------------------------------------------------------------------ */
/* Heading — interface sans for application and section headings        */
/* ------------------------------------------------------------------ */

const headingVariants = cva("font-sans tracking-[-0.01em] text-ink", {
  variants: {
    size: {
      xl: "text-2xl font-semibold",
      lg: "text-xl font-semibold",
      md: "text-lg font-semibold",
      sm: "text-base font-semibold",
    },
  },
  defaultVariants: { size: "lg" },
});

type HeadingProps<T extends ElementType> = {
  as?: T;
} & VariantProps<typeof headingVariants> &
  Omit<ComponentPropsWithoutRef<T>, "as">;

export function Heading<T extends ElementType = "h2">({ as, size, className, ...props }: HeadingProps<T>) {
  const Comp: ElementType = as ?? "h2";
  return <Comp className={cn(headingVariants({ size }), className)} {...props} />;
}

/* ------------------------------------------------------------------ */
/* Text                                                                 */
/* ------------------------------------------------------------------ */

const textVariants = cva("font-sans", {
  variants: {
    size: {
      lede: "text-lede",
      lg: "text-lg",
      base: "text-base",
      sm: "text-sm",
      xs: "text-xs",
    },
    tone: {
      default: "text-ink",
      muted: "text-ink-muted",
      subtle: "text-ink-subtle",
      inverse: "text-ink-inverse",
    },
  },
  defaultVariants: { size: "base", tone: "default" },
});

type TextProps<T extends ElementType> = {
  as?: T;
} & VariantProps<typeof textVariants> &
  Omit<ComponentPropsWithoutRef<T>, "as">;

export function Text<T extends ElementType = "p">({ as, size, tone, className, ...props }: TextProps<T>) {
  const Comp: ElementType = as ?? "p";
  return <Comp className={cn(textVariants({ size, tone }), className)} {...props} />;
}

/* ------------------------------------------------------------------ */
/* Eyebrow — small uppercase label above headings                       */
/* ------------------------------------------------------------------ */

export function Eyebrow({
  className,
  withRule = false,
  children,
  ...props
}: ComponentPropsWithoutRef<"p"> & { withRule?: boolean }) {
  return (
    <p className={cn("flex items-center gap-3 eyebrow text-ink-muted", className)} {...props}>
      {withRule && <span aria-hidden className="h-px w-8 bg-highlight" />}
      {children}
    </p>
  );
}

/** Inline monospace value: hashes, IDs, addresses. */
export function Mono({ className, ...props }: ComponentPropsWithoutRef<"code">) {
  return <code className={cn("font-mono text-[0.92em] tracking-tight text-ink", className)} {...props} />;
}
