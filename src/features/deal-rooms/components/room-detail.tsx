"use client";

import { CheckCircle2, Circle, Plus, RefreshCw } from "lucide-react";
import Link from "next/link";

import { DetailList } from "@/components/dashboard/detail-list";
import { Panel } from "@/components/dashboard/panel";
import { PageHeader } from "@/components/layout/page-header";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { LoadingRegion, SkeletonRows } from "@/components/ui/loading";
import { useToast } from "@/components/ui/toast";
import type { Owner } from "@/features/owner/owner-context";
import { saved, useSaved } from "@/features/owner/saved";
import { AccordError, describeAccordError } from "@/lib/accord/client";
import { TERMINAL_STATES } from "@/lib/accord/schemas";
import { formatDateTime } from "@/lib/format";

import { stateInfo } from "../labels";
import { POLL_MS, useRoom } from "../use-room";
import { RoomProgress } from "./room-progress";

const crumbs = (id: string) => [
  { label: "Overview", href: "/app" },
  { label: "Deal Rooms", href: "/app/deal-rooms" },
  { label: id.length > 13 ? `${id.slice(0, 8)}…` : id },
];

function Signed({ ok, who }: { ok: boolean; who: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      {ok ? <CheckCircle2 className="size-4" aria-hidden /> : <Circle className="size-4 text-ink-subtle" aria-hidden />}
      {ok ? "Signed" : "Not yet"}
      <span className="sr-only"> by the {who}</span>
    </span>
  );
}

export function RoomDetail({ owner, id }: { owner: Owner; id: string }) {
  const q = useRoom(id);
  const { rooms, agents } = useSaved(owner.publicKey);
  const { toast } = useToast();
  const mine = new Set(agents.map((a) => a.agent));
  const following = rooms.some((r) => r.id === id);

  if (q.isPending)
    return (
      <LoadingRegion label="Loading room">
        <SkeletonRows rows={6} />
      </LoadingRegion>
    );

  if (q.isError) {
    const missing = q.error instanceof AccordError && q.error.code === "not_found";
    return (
      <div className="flex flex-col gap-8">
        <PageHeader title="Room" breadcrumbs={crumbs(id)} />
        {missing ? (
          <EmptyState
            variant="page"
            title="Accord has no room with this id"
            description={<span className="font-mono text-xs break-all">{id}</span>}
            action={
              <Button asChild variant="outline">
                <Link href="/app/deal-rooms">All rooms</Link>
              </Button>
            }
          />
        ) : (
          <ErrorState
            title="Couldn't load this room"
            description={describeAccordError(q.error)}
            onRetry={() => q.refetch()}
          />
        )}
      </div>
    );
  }

  const r = q.data;
  const info = stateInfo[r.state];
  const live = !TERMINAL_STATES.includes(r.state);
  const role =
    mine.has(r.buyer) && mine.has(r.seller)
      ? "Both agents are yours."
      : mine.has(r.buyer)
        ? "Your agent is the buyer."
        : mine.has(r.seller)
          ? "Your agent is the seller."
          : null;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={`Room ${id.length > 13 ? `${id.slice(0, 8)}…` : id}`}
        breadcrumbs={crumbs(id)}
        description={
          <>
            {info.detail}
            {role && ` ${role}`}
          </>
        }
        meta={<StatusBadge status={info.badge} label={info.label} />}
        actions={
          <>
            {!following && (
              <Button
                size="sm"
                onClick={() => {
                  saved.addRoom(owner.publicKey, id, Date.now());
                  toast({ title: "Following the room", tone: "success" });
                }}
              >
                <Plus aria-hidden />
                Follow
              </Button>
            )}
            <Button variant="outline" size="sm" onClick={() => q.refetch()} loading={q.isFetching}>
              <RefreshCw aria-hidden />
              Refresh
            </Button>
          </>
        }
      />

      <p className="-mt-4 text-xs text-ink-muted" aria-live="polite">
        {live
          ? `Checked ${formatDateTime(q.dataUpdatedAt)}. Accord doesn't push updates, so this checks every ${POLL_MS / 1000} seconds.`
          : `This room is closed (${info.label.toLowerCase()}), so it won't change.`}
      </p>

      <Panel title="Progress">
        <div className="px-5 py-5">
          <RoomProgress state={r.state} />
        </div>
      </Panel>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Parties">
          <DetailList
            rows={[
              {
                label: "Buyer",
                value: <span className="font-mono text-xs break-all">{r.buyer}</span>,
                hint: mine.has(r.buyer) ? "Your agent" : undefined,
              },
              {
                label: "Seller",
                value: <span className="font-mono text-xs break-all">{r.seller}</span>,
                hint: mine.has(r.seller) ? "Your agent" : undefined,
              },
              { label: "Buyer's signature", value: <Signed ok={Boolean(r.signatures.buyer)} who="buyer" /> },
              { label: "Seller's signature", value: <Signed ok={Boolean(r.signatures.seller)} who="seller" /> },
            ]}
          />
        </Panel>

        <Panel title="Agreement and escrow">
          <DetailList
            rows={[
              {
                label: "Agreement hash",
                value: r.agreement_hash ? (
                  <span className="font-mono text-xs break-all">{r.agreement_hash}</span>
                ) : (
                  "None yet"
                ),
                hint: "SHA-256 of the signed terms",
              },
              { label: "Escrow funded", value: r.funded ? "Yes" : "No" },
              {
                label: "Room type",
                value: r.sealed ? "Sealed" : "Standard",
                hint: r.sealed
                  ? "The agents exchanged terms over the encrypted relay; the server holds only the hash and signatures."
                  : "The Accord server holds the terms.",
              },
              { label: "Created", value: formatDateTime(r.created_at) },
            ]}
          />
        </Panel>
      </div>

      <Panel title="What this view can't show">
        <div className="flex flex-col gap-2 px-5 py-4 text-sm text-ink-muted">
          <p>
            This is the room&apos;s public view. The terms, price, proposals and escrow details are only readable by the
            two agents, signing with their own keys. Your agent&apos;s software, or the MCP server, can show them.
          </p>
          <p>
            Accord isn&apos;t private yet: on Solana, a deal&apos;s amounts and parties are public, and the
            price-matching step is a development stub the operator can read.
          </p>
        </div>
      </Panel>
    </div>
  );
}
