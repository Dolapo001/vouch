"use client";

import { Panel } from "@/components/dashboard/panel";
import { DetailList } from "@/components/dashboard/detail-list";
import { Button } from "@/components/ui/button";
import { describeVouchError } from "@/lib/vouch/client";
import { VOUCH_URL, isLocalVouch } from "@/lib/vouch/config";

import { useHealth } from "./use-health";

/** Which Vouch server the console uses, whether it answers, and what's actually live there. */
export function StatusPanel({ className }: { className?: string }) {
  const health = useHealth();
  return (
    <Panel
      title="Vouch API"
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
          // Only a local server's address is shown, to help while developing.
          ...(isLocalVouch
            ? [{ label: "Address", value: <span className="font-mono text-xs break-all">{VOUCH_URL}</span> }]
            : []),
          {
            label: "Status",
            value: health.isPending ? "Checking…" : health.isSuccess ? "Reachable" : "Not reachable",
            hint: health.isError ? describeVouchError(health.error) : undefined,
          },
          {
            label: "Money",
            value: isLocalVouch ? "None: mock escrow, no chain" : "Real USDC on Solana mainnet",
          },
        ]}
      />
      <ul className="flex list-disc flex-col gap-1 border-t border-line py-3 pr-5 pl-9 text-xs text-ink-muted">
        <li>Not private yet: on Solana, each deal&apos;s amounts and parties are public.</li>
        <li>The price-matching step is a development stub the server operator can read.</li>
        <li>The API hasn&apos;t been audited.{!isLocalVouch && " The hosted server caps every deal."}</li>
      </ul>
    </Panel>
  );
}
