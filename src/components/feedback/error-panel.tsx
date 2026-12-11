"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { reportError } from "@/lib/report-error";

/** Shared fallback for route error boundaries. Shows no error details. */
export function ErrorPanel({
  error,
  retry,
  where,
  home,
}: {
  error: unknown;
  retry: () => void;
  where: string;
  home: { href: string; label: string };
}) {
  useEffect(() => {
    reportError(error, where);
  }, [error, where]);
  // Next.js digest: matches the server log entry, reveals nothing itself.
  const digest = (error as { digest?: unknown } | null)?.digest;
  const ref = typeof digest === "string" ? digest : undefined;

  return (
    <EmptyState
      variant="page"
      icon={<AlertTriangle />}
      title="Something went wrong on this page"
      description={
        <>
          Nothing was sent or signed because of this error. Try again, or go back and retry what you were doing.
          {ref && <span className="mt-2 block font-mono text-xs">Reference {ref}</span>}
        </>
      }
      action={
        <div className="flex flex-wrap justify-center gap-2">
          <Button onClick={retry}>
            <RotateCcw aria-hidden />
            Try again
          </Button>
          <Button asChild variant="outline">
            <Link href={home.href}>{home.label}</Link>
          </Button>
        </div>
      }
    />
  );
}
