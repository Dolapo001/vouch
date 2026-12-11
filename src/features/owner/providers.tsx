"use client";

import { WalletProvider } from "@solana/wallet-adapter-react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";

import { useToast } from "@/components/ui/toast";
import { AccordError } from "@/lib/accord/client";

import { OwnerProvider } from "./owner-context";

/**
 * Server state (TanStack Query) and the owner's wallet. Wallets are found
 * through the Wallet Standard, so no wallet-specific packages are needed.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  const { toast } = useToast();
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // Don't retry what won't change: bad input, missing rooms, refusals.
            retry: (count, e) =>
              count < 2 && !(e instanceof AccordError && e.status >= 400 && e.status < 500 && e.status !== 429),
            refetchOnWindowFocus: true,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={client}>
      <WalletProvider
        wallets={[]}
        autoConnect
        onError={(e) => {
          if (e.name === "WalletNotReadyError") return;
          toast({ title: "Wallet error", description: e.message || e.name, tone: "error" });
        }}
      >
        <OwnerProvider>{children}</OwnerProvider>
      </WalletProvider>
    </QueryClientProvider>
  );
}
