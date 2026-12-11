import { cn } from "@/lib/utils";

/** The story's chapters: Opportunity → Tension → Privacy → Connection → Negotiation → Certainty. */
export const chapters = {
  opportunity: { n: "01", name: "Opportunity" },
  tension: { n: "02", name: "Tension" },
  privacy: { n: "03", name: "Privacy" },
  connection: { n: "04", name: "Connection" },
  negotiation: { n: "05", name: "Negotiation" },
  certainty: { n: "06", name: "Certainty" },
} as const;

export type ChapterKey = keyof typeof chapters;

/** Chapter marker: number in mono, name as eyebrow, joined by a hairline. */
export function Chapter({
  id,
  tone = "ink",
  className,
}: {
  id: ChapterKey;
  tone?: "ink" | "inverse";
  className?: string;
}) {
  const c = chapters[id];
  return (
    <p
      className={cn(
        "flex items-center gap-3 eyebrow",
        tone === "ink" ? "text-ink-muted" : "text-ink-inverse/60",
        className,
      )}
    >
      <span className="font-mono tracking-normal text-highlight-ink">{c.n}</span>
      <span aria-hidden className={cn("h-px w-8", tone === "ink" ? "bg-line-strong" : "bg-ink-inverse/25")} />
      {c.name}
    </p>
  );
}
