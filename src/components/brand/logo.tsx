import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

/**
 * Vouch logo: the approved convergence symbol, lowercase wordmark and
 * terracotta full stop, served as supplied from /public/brand/ (copied
 * from "Vouch Brand Kit/01 Logo/SVG"). Never redraw, recolour or re-space it.
 *
 * Brand rules (Vouch Brand Kit › 03 Brand guidelines):
 * - Full colour on warm white or sand; the reversed version on graphite.
 * - Minimum widths: lockup 120 px, wordmark 80 px, symbol 20 px.
 * - Clear space of half the symbol height on every side.
 *
 * The kit's files were traced from the approved reference image. Swap in
 * the original master vectors (same file names) before public release.
 */
type LogoProps = {
  /** `lockup` = symbol + wordmark, `wordmark`, or `symbol` only. */
  variant?: "lockup" | "wordmark" | "symbol";
  /** `ink` for light surfaces, `inverse` for graphite. */
  tone?: "ink" | "inverse";
  /** Size with a height class (e.g. `h-8`); width follows the aspect ratio. */
  className?: string;
  /** Wrap in a link to this href (usually "/"). */
  href?: string;
};

/** Intrinsic sizes come from each file's viewBox. */
const files = {
  lockup: { ink: "/brand/lockup-color.svg", inverse: "/brand/lockup-white.svg", width: 722, height: 115 },
  wordmark: { ink: "/brand/wordmark-graphite.svg", inverse: "/brand/wordmark-white.svg", width: 490, height: 115 },
  symbol: { ink: "/brand/symbol-color.svg", inverse: "/brand/symbol-color.svg", width: 182, height: 109 },
} as const;

/** Default heights keep each version above its minimum width. */
const defaultHeight = { lockup: "h-6", wordmark: "h-6", symbol: "h-5" } as const;

export function Logo({ variant = "lockup", tone = "ink", className, href }: LogoProps) {
  const file = files[variant];
  const mark = (
    <Image
      src={file[tone]}
      width={file.width}
      height={file.height}
      alt={href ? "" : "Vouch"}
      loading="eager"
      data-variant={variant}
      className={cn("w-auto shrink-0 select-none", defaultHeight[variant], className)}
      draggable={false}
    />
  );

  if (!href) return mark;
  return (
    <Link href={href} aria-label="Vouch home" className="inline-flex items-center rounded-xs">
      {mark}
    </Link>
  );
}
