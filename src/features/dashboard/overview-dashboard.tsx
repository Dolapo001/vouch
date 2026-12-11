"use client";

import { ArrowLeftRight, Bot } from "lucide-react";
import Link from "next/link";

import { MetricCard } from "@/components/dashboard/metric-card";
import { Panel } from "@/components/dashboard/panel";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/loading";
import { agentStatus } from "@/features/agents/labels";
import { stateInfo } from "@/features/deal-rooms/labels";
import { useRooms } from "@/features/deal-rooms/use-room";
import type { Owner } from "@/features/owner/owner-context";
import { RequireOwner } from "@/features/owner/require-owner";
import { useSaved } from "@/features/owner/saved";
import { StatusPanel } from "@/features/owner/status-panel";
import { TERMINAL_STATES } from "@/lib/accord/schemas";
import { formatDateTime, shortKey } from "@/lib/format";
import { useNow } from "@/lib/use-now";

export function OverviewDashboard() {
  return (
    <div className="grid gap-6 xl:grid-cols-3">
      <div className="flex min-w-0 flex-col gap-6 xl:col-span-2">
        <RequireOwner what="your agents and rooms">{(owner) => <OwnerOverview owner={owner} />}</RequireOwner>
      </div>
      <StatusPanel className="self-start" />
    </div>
  );
}

function OwnerOverview({ owner }: { owner: Owner }) {
  const { agents, rooms } = useSaved(owner.publicKey);
  const now = useNow();
  const results = useRooms(rooms.map((r) => r.id));
  const loaded = results.flatMap((q) => (q.data ? [q.data] : []));
  const open = loaded.filter((r) => !TERMINAL_STATES.includes(r.state));
  const active = agents.filter((a) => agentStatus(a, now) === "active");
  const waiting = rooms.length - loaded.length;

  return (
    <>
      <section aria-label="Summary" className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          label="Active agents"
          value={String(active.length)}
          context={`${agents.length} registered from this browser`}
          href="/app/agents"
        />
        <MetricCard
          label="Rooms in progress"
          value={String(open.length)}
          context={`${rooms.length} followed${waiting ? `, ${waiting} loading` : ""}`}
          href="/app/deal-rooms"
        />
        <MetricCard
          label="Escrow funded"
          value={String(open.filter((r) => r.funded).length)}
          context="Open rooms with funds in escrow"
          href="/app/deal-rooms"
        />
      </section>

      <Panel
        title="Rooms you follow"
        description="Public view, checked every few seconds"
        action={
          <Button asChild variant="ghost" size="sm">
            <Link href="/app/deal-rooms">All rooms</Link>
          </Button>
        }
      >
        {rooms.length === 0 ? (
          <div className="flex flex-col items-start gap-3 px-5 py-5 text-sm text-ink-muted">
            <p>No rooms followed yet. Add a room id from one of your agents to follow it.</p>
            <Button asChild variant="outline" size="sm">
              <Link href="/app/deal-rooms">
                <ArrowLeftRight aria-hidden />
                Follow a room
              </Link>
            </Button>
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {rooms.slice(0, 6).map((r, i) => {
              const d = results[i]?.data;
              return (
                <li key={r.id}>
                  <Link
                    href={`/app/deal-rooms/${encodeURIComponent(r.id)}`}
                    className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-subtle focus-visible:bg-subtle"
                  >
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate font-mono text-xs text-ink">{r.id}</span>
                      <span className="text-xs text-ink-muted">
                        {d
                          ? `${shortKey(d.buyer)} buys from ${shortKey(d.seller)} · ${formatDateTime(d.created_at)}`
                          : "Loading…"}
                      </span>
                    </span>
                    {d ? (
                      <StatusBadge status={stateInfo[d.state].badge} label={stateInfo[d.state].label} />
                    ) : (
                      <Skeleton className="h-6 w-20" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </Panel>

      {agents.length === 0 && (
        <Panel title="Get started">
          <div className="flex flex-col items-start gap-3 px-5 py-5 text-sm text-ink-muted">
            <p>
              Register your first agent: paste its public key and sign a mandate with your wallet. The agent then works
              through the Accord API or MCP server, within those limits.
            </p>
            <Button asChild size="sm">
              <Link href="/app/agents">
                <Bot aria-hidden />
                Register an agent
              </Link>
            </Button>
          </div>
        </Panel>
      )}
    </>
  );
}
