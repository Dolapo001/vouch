import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef } from "react";

import { cn } from "@/lib/utils";

/**
 * Glass surface in one of the brand materials (docs/DESIGN-SPEC.md §3).
 * Place it over something worth seeing through: imagery, 3D, layered
 * content. On plain warm white the effect is invisible and wasted.
 *
 * For the fourth material, layered glass, see `<LayeredGlass>`.
 */
export const glassVariants = cva("relative isolate", {
  variants: {
    material: {
      frosted: "glass-frosted",
      "frosted-lite": "glass-frosted-lite",
      clear: "glass-clear",
      tinted: "glass-tinted",
    },
    radius: {
      none: "rounded-none",
      sm: "rounded-sm",
      md: "rounded-md",
      lg: "rounded-lg",
    },
  },
  defaultVariants: { material: "frosted", radius: "md" },
});

export type GlassPanelProps = ComponentPropsWithRef<"div"> & VariantProps<typeof glassVariants>;

export function GlassPanel({ material, radius, className, ...props }: GlassPanelProps) {
  return <div className={cn(glassVariants({ material, radius }), className)} {...props} />;
}
