"use client";

import { WalletReadyState } from "@solana/wallet-adapter-base";
import { useWallet } from "@solana/wallet-adapter-react";
import { FlaskConical, Wallet } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { isLocalAccord } from "@/lib/accord/config";

import { useOwner } from "./owner-context";

/** Choose a wallet to act as the owner. The owner key never leaves the wallet. */
export function ConnectDialog() {
  const { connectOpen, setConnectOpen, startTestKey } = useOwner();
  const { wallets, select } = useWallet();
  const available = wallets.filter(
    (w) => w.readyState === WalletReadyState.Installed || w.readyState === WalletReadyState.Loadable,
  );

  return (
    <Modal
      material="glass"
      open={connectOpen}
      onOpenChange={setConnectOpen}
      title="Connect as owner"
      description="Your wallet signs each agent's mandate and any revocation. Vouch never sees its private key."
    >
      <div className="flex flex-col gap-4">
        {available.length === 0 ? (
          <p className="rounded-md border border-line bg-subtle p-4 text-sm text-ink-muted">
            No Solana wallet found in this browser. Install one that supports message signing, such as Phantom, Solflare
            or Backpack, then reload this page.
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {available.map((w) => (
              <li key={w.adapter.name}>
                <button
                  type="button"
                  onClick={() => {
                    select(w.adapter.name);
                    setConnectOpen(false);
                  }}
                  className="flex w-full items-center gap-3 rounded-md border border-line bg-surface px-4 py-3 text-left text-sm text-ink transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
                >
                  {w.adapter.icon ? (
                    // eslint-disable-next-line @next/next/no-img-element -- wallet icons are data URLs from the wallet itself
                    <img src={w.adapter.icon} alt="" className="size-6 rounded-sm" />
                  ) : (
                    <Wallet className="size-5 text-ink-muted" aria-hidden />
                  )}
                  <span className="flex-1 font-medium">{w.adapter.name}</span>
                  <span className="text-xs text-ink-muted">Detected</span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {isLocalAccord && (
          <div className="flex flex-col gap-2 border-t border-line pt-4">
            <p className="text-sm text-ink-muted">
              Building against the local Accord server? Use a test key kept in this browser. It&apos;s only offered for
              a local API address, where there&apos;s no money.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="self-start"
              onClick={() => {
                startTestKey();
                setConnectOpen(false);
              }}
            >
              <FlaskConical aria-hidden />
              Use a local test key
            </Button>
          </div>
        )}
      </div>
    </Modal>
  );
}
