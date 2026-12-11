"use client";

import { Copy, FlaskConical, LogOut, Settings, Wallet } from "lucide-react";
import Link from "next/link";
import { DropdownMenu } from "radix-ui";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Dropdown, DropdownSeparator } from "@/components/ui/dropdown";
import { useToast } from "@/components/ui/toast";
import { shortKey } from "@/lib/format";

import { ConnectDialog } from "./connect-dialog";
import { useOwner } from "./owner-context";

const item =
  "flex h-9 cursor-default items-center gap-2.5 rounded-sm px-2.5 text-sm text-ink outline-none select-none data-highlighted:bg-muted [&_svg]:size-4 [&_svg]:text-ink-muted";

export function OwnerMenu() {
  const { owner, connecting, setConnectOpen, disconnect, cannotSign } = useOwner();
  const { toast } = useToast();
  const [discarding, setDiscarding] = useState(false);

  return (
    <>
      {!owner ? (
        <Button size="sm" onClick={() => setConnectOpen(true)} loading={connecting}>
          <Wallet aria-hidden />
          {cannotSign ? "Wallet can't sign" : "Connect wallet"}
        </Button>
      ) : (
        <Dropdown
          trigger={
            <Button variant="outline" size="sm" className="font-mono">
              {owner.source === "test" ? <FlaskConical aria-hidden /> : <Wallet aria-hidden />}
              {shortKey(owner.publicKey)}
              <span className="sr-only">: owner menu</span>
            </Button>
          }
        >
          <div className="px-2.5 py-2">
            <p className="text-xs text-ink-muted">Owner · {owner.label}</p>
            <p className="font-mono text-xs break-all text-ink">{owner.publicKey}</p>
          </div>
          <DropdownSeparator />
          <DropdownMenu.Item
            className={item}
            onSelect={async () => {
              try {
                await navigator.clipboard.writeText(owner.publicKey);
                toast({ title: "Owner key copied", tone: "success" });
              } catch {
                toast({ title: "Couldn't copy", tone: "error" });
              }
            }}
          >
            <Copy aria-hidden />
            Copy owner key
          </DropdownMenu.Item>
          <DropdownMenu.Item asChild className={item}>
            <Link href="/app/settings">
              <Settings aria-hidden />
              Settings
            </Link>
          </DropdownMenu.Item>
          <DropdownSeparator />
          <DropdownMenu.Item
            className={item}
            onSelect={() => (owner.source === "test" ? setDiscarding(true) : void disconnect())}
          >
            <LogOut aria-hidden />
            {owner.source === "test" ? "Discard test key" : "Disconnect"}
          </DropdownMenu.Item>
        </Dropdown>
      )}
      <ConnectDialog />
      <ConfirmDialog
        open={discarding}
        onOpenChange={setDiscarding}
        tone="danger"
        title="Discard the local test key?"
        description="It's deleted from this browser. Agents registered with it can't be revoked or given new limits afterwards."
        confirmLabel="Discard"
        onConfirm={() => disconnect()}
      />
    </>
  );
}
