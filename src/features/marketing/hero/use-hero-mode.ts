"use client";

import { useSyncExternalStore } from "react";

/**
 * Decides whether the hero renders the WebGL scene or the static
 * illustration. 3D only when all are true:
 *  - viewport ≥ 768px and a fine pointer (desktop / laptop)
 *  - the user has not asked for reduced motion
 *  - WebGL2 is available
 *
 * Server render and first client render return "static", so the
 * lightweight illustration is the LCP-safe default and 3D is a
 * progressive enhancement.
 */
export type HeroMode = "static" | "3d";

const QUERY = "(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

let webglSupport: boolean | null = null;
function hasWebGL2() {
  if (webglSupport !== null) return webglSupport;
  try {
    const canvas = document.createElement("canvas");
    webglSupport = Boolean(canvas.getContext("webgl2"));
  } catch {
    webglSupport = false;
  }
  return webglSupport;
}

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

function getSnapshot(): HeroMode {
  return window.matchMedia(QUERY).matches && hasWebGL2() ? "3d" : "static";
}

function getServerSnapshot(): HeroMode {
  return "static";
}

export function useHeroMode(): HeroMode {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
