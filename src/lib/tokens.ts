/**
 * Design tokens for use in JavaScript (GSAP timelines, canvas/WebGL,
 * inline SVG). CSS is the source of truth: keep these in sync with
 * `src/styles/tokens.css`.
 */
export const brand = {
  warmWhite: "#FAF7F2",
  terracotta: "#C45C43",
  peach: "#E7B6A5",
  sand: "#E9E1D7",
  graphite: "#292C30",
} as const;

export type BrandColor = keyof typeof brand;

export const motion = {
  /** seconds, for Framer Motion / GSAP */
  duration: { fast: 0.12, base: 0.2, slow: 0.42, cinematic: 1.2 },
  ease: {
    outQuart: [0.25, 1, 0.5, 1] as const,
    inOutQuart: [0.76, 0, 0.24, 1] as const,
  },
  /** GSAP equivalents */
  gsapEase: { out: "power3.out", inOut: "power3.inOut" },
} as const;

export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
} as const;
