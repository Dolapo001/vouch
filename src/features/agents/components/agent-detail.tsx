"use client";

import { Ban, FilePen, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { DetailList } from "@/components/dashboard/detail-list";
import { Panel } from "@/components/dashboard/panel";
import { PageHeader } from "@/components/layout/page-header";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState } from "@/components/ui/empty-state";
import type { Owner } from "@/features/owner/owner-context";
import { saved, useSaved } from "@/features/owner/saved";
import { formatDateTime, formatUsdcMicro, shortKey } from "@/lib/format";
import { useNow } from "@/lib/use-now";

import { agentStatus, itemLabel, roleLabel, statusInfo } from "../labels";
import { useAgentActions } from "../use-agent-actions";
import { MandateDialog } from "./mandate-dialog";

const crumbs = (id: string) => [
  { label: "Overview", href: "/app" },
  { label: "Agents", href: "/app/agents" },
  { label: shortKey(id) },
];

export function AgentDetail({ owner, id }: { owner: Owner; id: string }) {
  const { agents } = useSaved(owner.publicKey);
  const a = agents.find((x) => x.agent === id);
  const now = useNow();
  const router = useRouter();
  const { revoke } = useAgentActions(owner);
  const [editing, setEditing] = useState(false);
  const [revoking, setRevoking] = useState(false);
  const [forgetting, setForgetting] = useState(false);

  if (!a)
    return (
      <div className="flex flex-col gap-8">
        <PageHeader title={shortKey(id)} breadcrumbs={crumbs(id)} />
        <EmptyState
          variant="page"
          title="Not registered from this browser"
          description="Accord doesn't let an owner read an agent's mandate back, so the console can only show agents you registered here, with the wallet that's connected now."
          action={
            <Button asChild variant="outline">
              <Link href="/app/agents">All agents</Link>
            </Button>
          }
        />
      </div>
    );

  const m = a.mandate;
  const status = agentStatus(a, now);

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={<span className="font-mono">{shortKey(a.agent)}</span>}
        breadcrumbs={crumbs(a.agent)}
        description={`${roleLabel[m.role]} ${m.allowed_items.map((i) => (i === "compute" ? "compute" : itemLabel[i])).join(" and ")}, within the mandate below.`}
        meta={<StatusBadge status={statusInfo[status].badge} label={statusInfo[status].label} />}
        actions={
          status === "revoked" ? (
            <Button variant="outline" size="sm" onClick={() => setForgetting(true)}>
              <Trash2 aria-hidden />
              Remove from this browser
            </Button>
          ) : (
            <>
              <Button variant="outline" size="sm" onClick={() => setEditing(true)}>
                <FilePen aria-hidden />
                Sign new limits
              </Button>
              <Button variant="danger" size="sm" onClick={() => setRevoking(true)}>
                <Ban aria-hidden />
                Revoke
              </Button>
            </>
          )
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel
          title="Mandate"
          description="What you signed. Accord checks every deal against it."
          className="lg:col-span-2"
        >
          <DetailList
            rows={[
              { label: "Agent key", value: <span className="font-mono text-xs break-all">{a.agent}</span> },
              { label: "May", value: roleLabel[m.role] },
              { label: "Items", value: m.allowed_items.map((i) => itemLabel[i]).join(", ") },
              ...(m.max_total_micro
                ? [{ label: "Maximum per deal", value: formatUsdcMicro(m.max_total_micro), hint: "When buying" }]
                : []),
              ...(m.min_total_micro
                ? [{ label: "Minimum per deal", value: formatUsdcMicro(m.min_total_micro), hint: "When selling" }]
                : []),
              {
                label: "Counterparties",
                value:
                  m.allowed_counterparties.length === 0 ? (
                    "Anyone"
                  ) : (
                    <ul className="flex flex-col gap-1">
                      {m.allowed_counterparties.map((k) => (
                        <li key={k} className="font-mono text-xs break-all">
                          {k}
                        </li>
                      ))}
                    </ul>
                  ),
              },
              { label: "Asset", value: m.asset },
              { label: "Expires", value: formatDateTime(m.expires_at) },
            ]}
          />
        </Panel>

        <Panel title="Record">
          <DetailList
            rows={[
              { label: "Registered", value: formatDateTime(a.registeredAt) },
              ...(a.updatedAt !== a.registeredAt
                ? [{ label: "Limits last signed", value: formatDateTime(a.updatedAt) }]
                : []),
              ...(a.revokedAt ? [{ label: "Revoked", value: formatDateTime(a.revokedAt) }] : []),
              { label: "Owner", value: <span className="font-mono text-xs break-all">{m.owner}</span> },
            ]}
          />
          <p className="border-t border-line px-5 py-3 text-xs text-ink-muted">
            Kept in this browser. Accord doesn&apos;t let owners read agents back, and can&apos;t show this agent&apos;s
            rooms to you. Add room ids under Deal Rooms to follow them.
          </p>
        </Panel>
      </div>

      <MandateDialog owner={owner} open={editing} onOpenChange={setEditing} existing={m} />

      <ConfirmDialog
        open={revoking}
        onOpenChange={setRevoking}
        tone="danger"
        title={`Revoke ${shortKey(a.agent)}?`}
        description="Your wallet signs the revocation. The agent loses its mandate straight away, and Accord won't let it be registered again, even by you."
        confirmLabel="Sign and revoke"
        onConfirm={async () => {
          await revoke.mutateAsync(a.agent);
        }}
      />

      <ConfirmDialog
        open={forgetting}
        onOpenChange={setForgetting}
        title="Remove this agent from this browser?"
        description="It stays revoked on Accord. This only clears it from your list here."
        confirmLabel="Remove"
        onConfirm={() => {
          saved.forgetAgent(owner.publicKey, a.agent);
          router.push("/app/agents");
        }}
      />
    </div>
  );
}
