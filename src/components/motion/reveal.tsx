"use client";

import { motion, type HTMLMotionProps } from "motion/react";

import { motion as tokens } from "@/lib/tokens";

type RevealProps = HTMLMotionProps<"div"> & {
  /** seconds */
  delay?: number;
  /** vertical travel in px */
  y?: number;
};

/**
 * Fades and lifts content into view once, when it enters the viewport.
 * Under reduced motion the lift is dropped and only the fade remains
 * (handled by MotionProvider).
 */
export function Reveal({ delay = 0, y = 16, children, ...props }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: tokens.duration.slow * 1.5, ease: tokens.ease.outQuart, delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
