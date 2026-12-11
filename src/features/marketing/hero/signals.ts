/**
 * Mutable values shared between the hero's DOM layer and its WebGL
 * scene. Written by event listeners / ScrollTrigger, read every frame
 * in `useFrame`. Kept in a ref (not React state) so pointer movement
 * and scrolling never cause React re-renders.
 */
export type HeroSignals = {
  /** Normalised pointer position, -1..1 on each axis. */
  pointer: { x: number; y: number };
  /** 0 at the top of the page, 1 when the hero has scrolled out. */
  progress: number;
  /** DOM panels the scene positions over 3D anchor points. */
  anchors: {
    left: HTMLElement | null;
    right: HTMLElement | null;
    center: HTMLElement | null;
    /** Click target over the sealed node. */
    seal: HTMLElement | null;
  };
};

export function createHeroSignals(): HeroSignals {
  return {
    pointer: { x: 0, y: 0 },
    progress: 0,
    anchors: { left: null, right: null, center: null, seal: null },
  };
}
