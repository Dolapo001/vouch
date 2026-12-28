"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

import { tokenAddress } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * The token contract address as one copy button. `compact` shortens it for
 * the header; otherwise the full address is shown (wrapping on narrow
 * screens) so people can check it before they use it. Both copy all of it.
 */
export function TokenAddress({
  tone = "default",
  compact = false,
  className,
}: {
  tone?: "default" | "inverse";
  compact?: boolean;
  className?: string;
}) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(t);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(tokenAddress);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  const Icon = state === "copied" ? Check : Copy;

  return (
    <>
      <button
        type="button"
        onClick={copy}
        title="Copy contract address"
        className={cn(
          "inline-flex max-w-full items-center gap-2 rounded-md border px-3 py-2 text-left text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight",
          tone === "inverse"
            ? "border-ink-inverse/15 text-ink-inverse/80 hover:bg-ink-inverse/10 hover:text-ink-inverse"
            : "border-line bg-canvas/70 text-ink-muted hover:text-ink",
          className,
        )}
      >
        <span className="font-medium">CA</span>
        <span className="min-w-0 font-mono break-all">
          {compact ? `${tokenAddress.slice(0, 4)}…${tokenAddress.slice(-4)}` : tokenAddress}
        </span>
        <Icon className="size-3.5 shrink-0" aria-hidden />
        <span className="sr-only">Copy contract address</span>
      </button>
      <span aria-live="polite" className="sr-only">
        {state === "copied" ? "Contract address copied" : state === "failed" ? "Couldn't copy the address" : ""}
      </span>
    </>
  );
}
