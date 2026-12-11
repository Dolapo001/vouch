"use client";

/**
 * Single place GSAP plugins are registered. Import `gsap`, `ScrollTrigger`
 * and `useGSAP` from here, never from "gsap" directly, so registration
 * always happens once and only on the client.
 *
 * Reduced motion: build timelines inside `gsap.matchMedia()` using the
 * `REDUCED_MOTION` / `FULL_MOTION` queries below, e.g.
 *
 *   useGSAP(() => {
 *     const mm = gsap.matchMedia();
 *     mm.add(FULL_MOTION, () => { ...scroll-driven timeline... });
 *     mm.add(REDUCED_MOTION, () => { ...static end state... });
 *   }, { scope: ref });
 */
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export const FULL_MOTION = "(prefers-reduced-motion: no-preference)";
export const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

export { gsap, ScrollTrigger, useGSAP };
