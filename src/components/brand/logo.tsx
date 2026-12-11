import Link from "next/link";

import { cn } from "@/lib/utils";

/**
 * Vouch logo.
 *
 * ⚠️ PLACEHOLDER. The approved Vouch convergence symbol and lowercase
 * wordmark have not been added to the repo yet. Until they are, this
 * renders the plain lowercase name in the display face, with no symbol:
 * we must not draw or approximate the approved mark.
 *
 * To install the real logo:
 *   1. Add the approved files to /public/brand/ (e.g. vouch-symbol.svg,
 *      vouch-wordmark.svg, vouch-lockup.svg).
 *   2. Replace the <span> below with <Image src="/brand/…" … /> or an
 *      inline SVG component, keeping the `variant`/`tone` props.
 */
type LogoProps = {
  /** `lockup` = symbol + wordmark, `wordmark`, or `symbol` only. */
  variant?: "lockup" | "wordmark" | "symbol";
  tone?: "ink" | "inverse";
  className?: string;
  /** Wrap in a link to this href (usually "/"). */
  href?: string;
};

export function Logo({ variant = "lockup", tone = "ink", className, href }: LogoProps) {
  const mark = (
    <span
      data-logo-placeholder
      data-variant={variant}
      className={cn(
        "font-display text-[1.6rem] leading-none tracking-[-0.03em] lowercase",
        tone === "ink" ? "text-ink" : "text-ink-inverse",
        className,
      )}
    >
      {variant === "symbol" ? "v" : "vouch"}
    </span>
  );

  if (!href) return mark;
  return (
    <Link href={href} aria-label="Vouch home" className="inline-flex items-center rounded-xs">
      {mark}
    </Link>
  );
}
