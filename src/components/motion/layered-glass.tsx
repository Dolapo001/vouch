"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

import { cn } from "@/lib/utils";

export type GlassPlane = {
  /** 0 = back, 1 = front. Drives blur, offset and parallax strength. */
  depth: number;
  className?: string;
  children?: ReactNode;
};

type LayeredGlassProps = {
  planes: GlassPlane[];
  className?: string;
  /** Max parallax travel in px for the front-most plane. */
  intensity?: number;
  /** Accessible description of what the composition shows. */
  label?: string;
};

/**
 * Layered glass (docs/DESIGN-SPEC.md §3): independent translucent planes
 * at different blur depths, with depth-based pointer parallax.
 * Parallax is disabled for reduced motion and on touch (no hover).
 */
export function LayeredGlass({ planes, className, intensity = 14, label }: LayeredGlassProps) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 120, damping: 20, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 120, damping: 20, mass: 0.6 });

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  }

  function onPointerLeave() {
    px.set(0);
    py.set(0);
  }

  return (
    <div
      className={cn("relative isolate", className)}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      role={label ? "img" : undefined}
      aria-label={label}
    >
      {planes.map((plane, i) => (
        <Plane key={i} plane={plane} sx={sx} sy={sy} intensity={intensity} />
      ))}
    </div>
  );
}

function Plane({
  plane,
  sx,
  sy,
  intensity,
}: {
  plane: GlassPlane;
  sx: ReturnType<typeof useSpring>;
  sy: ReturnType<typeof useSpring>;
  intensity: number;
}) {
  const travel = intensity * (0.25 + plane.depth);
  const x = useTransform(sx, (v) => v * travel);
  const y = useTransform(sy, (v) => v * travel);
  const blur = Math.round(6 + (1 - plane.depth) * 18);

  return (
    <motion.div
      aria-hidden
      style={{
        x,
        y,
        zIndex: Math.round(plane.depth * 10),
        backdropFilter: `blur(${blur}px) saturate(1.15)`,
        WebkitBackdropFilter: `blur(${blur}px) saturate(1.15)`,
        boxShadow: `0 ${8 + plane.depth * 30}px ${20 + plane.depth * 40}px -${12 + plane.depth * 10}px rgb(41 44 48 / ${0.12 + plane.depth * 0.18})`,
      }}
      className={cn(
        "absolute rounded-md border border-warm-white/60 bg-warm-white/30",
        "shadow-[inset_0_1px_0_rgb(250_247_242/0.8)]",
        plane.className,
      )}
    >
      {plane.children}
    </motion.div>
  );
}
