import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef } from "react";

import { cn } from "@/lib/utils";

export const cardVariants = cva("relative flex flex-col", {
  variants: {
    surface: {
      /** Sand: default card on warm white. */
      muted: "bg-muted",
      /** Warm white with a hairline, for cards placed on sand sections. */
      plain: "border border-line bg-surface",
      /** Graphite: strong emphasis, inverse text. */
      inverse: "bg-inverse text-ink-inverse",
      /** Dusty peach tint: secondary highlight. */
      accent: "bg-accent-soft",
    },
    padding: {
      none: "",
      sm: "p-4",
      md: "p-6",
      lg: "p-8",
    },
    /** Subtle lift on hover for clickable cards. */
    interactive: {
      true: "transition-[box-shadow,transform] duration-(--duration-base) ease-(--ease-out-quart) focus-within:shadow-raised hover:-translate-y-0.5 hover:shadow-raised motion-reduce:hover:translate-y-0",
      false: "",
    },
  },
  defaultVariants: { surface: "plain", padding: "md", interactive: false },
});

export type CardProps = ComponentPropsWithRef<"div"> & VariantProps<typeof cardVariants>;

/** Restrained radius by design: the brand is architectural, not bubbly. */
export function Card({ surface, padding, interactive, className, ...props }: CardProps) {
  return <div className={cn(cardVariants({ surface, padding, interactive }), "rounded-md", className)} {...props} />;
}

export function CardHeader({ className, ...props }: ComponentPropsWithRef<"div">) {
  return <div className={cn("flex items-start justify-between gap-4", className)} {...props} />;
}

export function CardTitle({ className, ...props }: ComponentPropsWithRef<"h3">) {
  return <h3 className={cn("text-base font-semibold tracking-[-0.01em]", className)} {...props} />;
}

export function CardDescription({ className, ...props }: ComponentPropsWithRef<"p">) {
  return <p className={cn("text-sm text-ink-muted", className)} {...props} />;
}

export function CardBody({ className, ...props }: ComponentPropsWithRef<"div">) {
  return <div className={cn("mt-4 flex-1", className)} {...props} />;
}

export function CardFooter({ className, ...props }: ComponentPropsWithRef<"div">) {
  return <div className={cn("mt-6 flex items-center gap-3 border-t border-line pt-4", className)} {...props} />;
}
