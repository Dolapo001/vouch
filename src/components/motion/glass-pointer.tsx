"use client";

import { useEffect } from "react";

/**
 * Makes `glass-sheen` surfaces catch the light: while a fine pointer is
 * over one, its rim highlight and inner glow follow the pointer
 * (VISUAL-EXPERIENCE-SPEC §5, "Glass panels: border highlights shift
 * with pointer"). One delegated listener for the whole page; writes CSS
 * variables only on the panel under the pointer, once per frame.
 * Skipped for touch and reduced motion; the static top light remains.
 */
export function GlassPointer() {
  useEffect(() => {
    const ok = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!ok.matches) return;

    let active: HTMLElement | null = null;
    let frame = 0;
    let last: PointerEvent | null = null;

    const release = (el: HTMLElement) => {
      el.style.removeProperty("--gx");
      el.style.removeProperty("--gy");
      el.style.removeProperty("--gl");
    };

    const apply = () => {
      frame = 0;
      const e = last;
      if (!e) return;
      const target = (e.target as Element | null)?.closest<HTMLElement>(".glass-sheen") ?? null;
      if (active && active !== target) release(active);
      active = target;
      if (!target) return;
      const r = target.getBoundingClientRect();
      target.style.setProperty("--gx", `${e.clientX - r.left}px`);
      target.style.setProperty("--gy", `${e.clientY - r.top}px`);
      target.style.setProperty("--gl", "1");
    };

    const onMove = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      if (active) release(active);
      active = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      onLeave();
    };
  }, []);

  return null;
}
