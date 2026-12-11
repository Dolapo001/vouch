"use client";

import { Panel } from "@/components/dashboard/panel";
import { DetailList } from "@/components/dashboard/detail-list";
import { Button } from "@/components/ui/button";
import { describeAccordError } from "@/lib/accord/client";
import { ACCORD_URL, isLocalAccord } from "@/lib/accord/config";

import { useHealth } from "./use-health";

/** Which Accord server the console uses, whether it answers, and what's actually live there. */
export function StatusPanel({ className }: { className?: string }) {
  const health = useHealth();
  return (
    <Panel
      title="Accord API"
      description="The server this console talks to"
      className={className}
      action={
        <Button variant="ghost" size="sm" onClick={() => health.refetch()} loading={health.isFetching}>
          Check
        </Button>
      }
    >
      <DetailList
        rows={[
          { label: "Address", value: <span className="font-mono text-xs break-all">{ACCORD_URL || "Not set"}</span> },
          {
            label: "Status",
            value: health.isPending ? "Checking…" : health.isSuccess ? "Reachable" : "Not reachable",
            hint: health.isError ? describeAccordError(health.error) : undefined,
          },
          {
            label: "Money",
            value: isLocalAccord ? "None: mock escrow, no chain" : "Real USDC on Solana mainnet",
          },
        ]}
      />
      <ul className="flex list-disc flex-col gap-1 border-t border-line py-3 pr-5 pl-9 text-xs text-ink-muted">
        <li>Not private yet: on Solana, each deal&apos;s amounts and parties are public.</li>
        <li>The price-matching step is a development stub the server operator can read.</li>
        <li>The API hasn&apos;t been audited.{!isLocalAccord && " The hosted server caps every deal."}</li>
      </ul>
    </Panel>
  );
}
