"use client";

import { useState } from "react";

import { DetailList } from "@/components/dashboard/detail-list";
import { Panel } from "@/components/dashboard/panel";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { useToast } from "@/components/ui/toast";
import { useOwner } from "@/features/owner/owner-context";
import { saved, useSaved } from "@/features/owner/saved";
import { StatusPanel } from "@/features/owner/status-panel";

export function SettingsView() {
  const { owner, setConnectOpen } = useOwner();
  const data = useSaved(owner?.publicKey ?? null);
  const { toast } = useToast();
  const [clearing, setClearing] = useState(false);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <StatusPanel />

      <Panel title="Owner" description="The wallet that signs mandates and revocations">
        {owner ? (
          <DetailList
            rows={[
              { label: "Owner key", value: <span className="font-mono text-xs break-all">{owner.publicKey}</span> },
              {
                label: "Signs with",
                value: owner.label,
                hint: owner.source === "test" ? "Kept in this browser, for the local server only" : undefined,
              },
            ]}
          />
        ) : (
          <div className="flex flex-col items-start gap-3 px-5 py-5 text-sm text-ink-muted">
            <p>No wallet connected.</p>
            <Button size="sm" onClick={() => setConnectOpen(true)}>
              Connect wallet
            </Button>
          </div>
        )}
      </Panel>

      <Panel
        title="Kept in this browser"
        description="Accord can't list an owner's agents or rooms, so the console remembers them here"
        className="lg:col-span-2"
      >
        {owner ? (
          <>
            <DetailList
              rows={[
                { label: "Agents registered here", value: String(data.agents.length) },
                { label: "Rooms followed", value: String(data.rooms.length) },
              ]}
            />
            <div className="flex flex-col items-start gap-2 border-t border-line px-5 py-4">
              <p className="text-xs text-ink-muted">
                Clearing only removes the list from this browser. Agents stay registered on Accord, and active ones keep
                their mandates.
              </p>
              <Button
                variant="outline"
                size="sm"
                disabled={data.agents.length + data.rooms.length === 0}
                onClick={() => setClearing(true)}
              >
                Clear this browser&apos;s list
              </Button>
            </div>
          </>
        ) : (
          <p className="px-5 py-4 text-sm text-ink-muted">Connect a wallet to see what this browser keeps for it.</p>
        )}
      </Panel>

      <ConfirmDialog
        open={clearing}
        onOpenChange={setClearing}
        tone="danger"
        title="Clear this browser's list?"
        description={`Forgets ${data.agents.length} agents and ${data.rooms.length} rooms here. Accord can't give them back, so note any agent keys you'll need to revoke later.`}
        confirmLabel="Clear"
        onConfirm={() => {
          if (!owner) return;
          saved.clear(owner.publicKey);
          toast({ title: "Cleared", tone: "success" });
        }}
      />
    </div>
  );
}
