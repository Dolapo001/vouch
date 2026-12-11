"use client";

import { Bot, Plus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Owner } from "@/features/owner/owner-context";
import { useSaved } from "@/features/owner/saved";
import { formatDateTime, formatUsdcMicro, shortKey } from "@/lib/format";
import { useNow } from "@/lib/use-now";

import { agentStatus, itemLabel, roleLabel, statusInfo } from "../labels";
import { MandateDialog } from "./mandate-dialog";

export function AgentList({ owner }: { owner: Owner }) {
  const { agents } = useSaved(owner.publicKey);
  const now = useNow();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const add = (
    <Button onClick={() => setOpen(true)}>
      <Plus aria-hidden />
      Register an agent
    </Button>
  );

  return (
    <div className="flex flex-col gap-4">
      {agents.length === 0 ? (
        <EmptyState
          variant="page"
          icon={<Bot />}
          title="No agents registered from this browser"
          description="Register an agent by signing a mandate for its public key. Accord can't list an owner's agents, so this list only shows agents registered here."
          action={add}
        />
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-ink-muted">
              Agents registered from this browser. Accord can&apos;t list an owner&apos;s agents.
            </p>
            {add}
          </div>
          <Table caption="Your agents">
            <TableHead>
              <TableRow>
                <TableHeader>Agent</TableHeader>
                <TableHeader>May</TableHeader>
                <TableHeader>Per deal</TableHeader>
                <TableHeader>Counterparties</TableHeader>
                <TableHeader>Mandate expires</TableHeader>
                <TableHeader align="right">Status</TableHeader>
              </TableRow>
            </TableHead>
            <TableBody>
              {agents.map((a) => {
                const s = agentStatus(a, now);
                const m = a.mandate;
                return (
                  <TableRow key={a.agent}>
                    <TableCell>
                      <Link
                        href={`/app/agents/${a.agent}`}
                        className="font-mono text-sm underline decoration-transparent underline-offset-4 hover:decoration-highlight"
                        title={a.agent}
                      >
                        {shortKey(a.agent)}
                      </Link>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      {roleLabel[m.role]}
                      <span className="block text-xs text-ink-muted">
                        {m.allowed_items.map((i) => itemLabel[i]).join(", ")}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm whitespace-nowrap">
                      {m.max_total_micro && <>Up to {formatUsdcMicro(m.max_total_micro)}</>}
                      {m.max_total_micro && m.min_total_micro && <br />}
                      {m.min_total_micro && <>At least {formatUsdcMicro(m.min_total_micro)}</>}
                      {!m.max_total_micro && !m.min_total_micro && "No limit set"}
                    </TableCell>
                    <TableCell className="text-sm">
                      {m.allowed_counterparties.length === 0 ? "Anyone" : `${m.allowed_counterparties.length} allowed`}
                    </TableCell>
                    <TableCell className="text-xs whitespace-nowrap text-ink-muted">
                      {formatDateTime(m.expires_at)}
                    </TableCell>
                    <TableCell align="right">
                      <StatusBadge status={statusInfo[s].badge} label={statusInfo[s].label} />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </>
      )}
      <MandateDialog
        owner={owner}
        open={open}
        onOpenChange={setOpen}
        onDone={(agent) => router.push(`/app/agents/${agent}`)}
      />
    </div>
  );
}
