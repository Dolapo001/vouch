import { cn } from "@/lib/utils";

/**
 * Static version of the hero scene for mobile, reduced motion and
 * browsers without WebGL. Same story in flat geometry: two glass
 * towers, each with a confidential core, and a terracotta line that
 * meets in the middle without touching either core.
 *
 * The only motion is a CSS line-draw, which the global reduced-motion
 * rule neutralises.
 */
export function HeroFallback({ className }: { className?: string }) {
  return (
    <svg
      data-hero-fallback
      viewBox="0 0 360 220"
      className={cn("h-auto w-full", className)}
      role="img"
      aria-label="Illustration: two glass towers, each holding a sealed core, joined by a single terracotta line that meets in the middle."
    >
      <defs>
        <linearGradient id="hf-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--color-warm-white)" stopOpacity="0.95" />
          <stop offset="1" stopColor="var(--color-sand)" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id="hf-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="var(--color-sand)" stopOpacity="0.9" />
          <stop offset="1" stopColor="var(--color-peach)" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      {/* ground shadow */}
      <ellipse cx="180" cy="196" rx="160" ry="8" fill="var(--color-graphite)" opacity="0.06" />

      {[
        { x: 34, mirror: false },
        { x: 254, mirror: true },
      ].map(({ x, mirror }) => (
        <g key={x} data-fallback-tower={mirror ? "right" : "left"}>
          <g transform={mirror ? `translate(${x + 72} 0) scale(-1 1)` : `translate(${x} 0)`}>
            {/* side face */}
            <path
              data-fallback-depth
              d="M56 36 L72 28 L72 184 L56 192 Z"
              fill="url(#hf-side)"
              stroke="var(--color-graphite)"
              strokeOpacity="0.18"
            />
            {/* top face */}
            <path
              data-fallback-depth
              d="M0 36 L16 28 L72 28 L56 36 Z"
              fill="var(--color-warm-white)"
              stroke="var(--color-graphite)"
              strokeOpacity="0.18"
            />
            {/* front face */}
            <rect
              x="0"
              y="36"
              width="56"
              height="156"
              fill="url(#hf-glass)"
              stroke="var(--color-graphite)"
              strokeOpacity="0.22"
            />
            {/* floors */}
            {[68, 100, 132, 164].map((y) => (
              <line key={y} x1="0" y1={y} x2="56" y2={y} stroke="var(--color-graphite)" strokeOpacity="0.08" />
            ))}
            {/* confidential core */}
            <rect x="20" y="88" width="16" height="40" fill="var(--color-terracotta)" opacity="0.9" />
            {/* edge highlight */}
            <line x1="1.5" y1="38" x2="1.5" y2="190" stroke="var(--color-warm-white)" strokeWidth="1.5" />
          </g>
        </g>
      ))}

      {/* connection: grows from each tower, meets at the centre */}
      <g data-fallback-line>
        <line
          x1="94"
          y1="172"
          x2="180"
          y2="172"
          stroke="var(--color-terracotta)"
          strokeWidth="1.5"
          className="hero-line-draw"
        />
        <line
          x1="266"
          y1="172"
          x2="180"
          y2="172"
          stroke="var(--color-terracotta)"
          strokeWidth="1.5"
          className="hero-line-draw"
        />
      </g>
      {/* seam: appears once the towers have closed */}
      <line
        data-fallback-seam
        x1="180"
        y1="30"
        x2="180"
        y2="190"
        stroke="var(--color-terracotta)"
        strokeWidth="1"
        opacity="0"
      />
      <g data-fallback-node>
        <g className="hero-node-in">
          <circle cx="180" cy="172" r="9" fill="none" stroke="var(--color-terracotta)" strokeOpacity="0.45" />
          <rect
            x="176.5"
            y="168.5"
            width="7"
            height="7"
            transform="rotate(45 180 172)"
            fill="var(--color-terracotta)"
          />
        </g>
      </g>
    </svg>
  );
}
