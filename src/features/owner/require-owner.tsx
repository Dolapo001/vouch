"use client";

import { Wallet } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

import { useOwner, type Owner } from "./owner-context";

/** Renders children only once an owner is connected. */
export function RequireOwner({ children, what }: { children: (owner: Owner) => ReactNode; what: string }) {
  const { owner, setConnectOpen, connecting } = useOwner();
  if (owner) return <>{children(owner)}</>;
  return (
    <EmptyState
      variant="page"
      icon={<Wallet />}
      title="Connect your wallet"
      description={`Connect the wallet you use as owner to see ${what}. Nothing is shared until you sign.`}
      action={
        <Button onClick={() => setConnectOpen(true)} loading={connecting}>
          Connect wallet
        </Button>
      }
    />
  );
}
