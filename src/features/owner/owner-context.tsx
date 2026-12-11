"use client";

import { useWallet } from "@solana/wallet-adapter-react";
import bs58 from "bs58";
import nacl from "tweetnacl";
import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";

import type { OwnerSigner } from "@/lib/accord/api";
import { isLocalAccord } from "@/lib/accord/config";

export type Owner = {
  publicKey: string;
  source: "wallet" | "test";
  /** Wallet name, or "Local test key". */
  label: string;
  sign: OwnerSigner;
};

type OwnerState = {
  owner: Owner | null;
  connecting: boolean;
  /** Connected a wallet that can't sign messages. */
  cannotSign: boolean;
  connectOpen: boolean;
  setConnectOpen: (open: boolean) => void;
  startTestKey: () => void;
  disconnect: () => Promise<void>;
};

const OwnerContext = createContext<OwnerState | null>(null);

/* Local test key: only offered when the app points at the local server. */
const TEST_KEY = "vouch:accord:test-owner";
const testListeners = new Set<() => void>();
let testCache: { publicKey: string; secretKey: Uint8Array } | null | undefined;

function readTestKey() {
  if (testCache !== undefined) return testCache;
  testCache = null;
  if (!isLocalAccord) return testCache;
  try {
    const raw = localStorage.getItem(TEST_KEY);
    if (raw) {
      const secretKey = bs58.decode(raw);
      testCache = { publicKey: bs58.encode(secretKey.slice(32)), secretKey };
    }
  } catch {
    testCache = null;
  }
  return testCache;
}

function setTestKey(secretKey: Uint8Array | null) {
  if (secretKey) localStorage.setItem(TEST_KEY, bs58.encode(secretKey));
  else localStorage.removeItem(TEST_KEY);
  testCache = undefined;
  testListeners.forEach((l) => l());
}

const subscribeTest = (l: () => void) => {
  testListeners.add(l);
  return () => testListeners.delete(l);
};

export function OwnerProvider({ children }: { children: ReactNode }) {
  const wallet = useWallet();
  const testKey = useSyncExternalStore(subscribeTest, readTestKey, () => null);
  const [connectOpen, setConnectOpen] = useState(false);

  const walletOwner = useMemo<Owner | null>(() => {
    if (!wallet.connected || !wallet.publicKey || !wallet.signMessage) return null;
    const signMessage = wallet.signMessage;
    return {
      publicKey: wallet.publicKey.toBase58(),
      source: "wallet",
      label: wallet.wallet?.adapter.name ?? "Wallet",
      sign: (m) => signMessage(m),
    };
  }, [wallet.connected, wallet.publicKey, wallet.signMessage, wallet.wallet]);

  const testOwner = useMemo<Owner | null>(
    () =>
      testKey
        ? {
            publicKey: testKey.publicKey,
            source: "test",
            label: "Local test key",
            sign: async (m) => nacl.sign.detached(m, testKey.secretKey),
          }
        : null,
    [testKey],
  );

  const { disconnect: walletDisconnect } = wallet;
  const disconnect = useCallback(async () => {
    if (testKey) setTestKey(null);
    if (wallet.connected) await walletDisconnect();
  }, [testKey, wallet.connected, walletDisconnect]);

  const value = useMemo<OwnerState>(
    () => ({
      owner: walletOwner ?? testOwner,
      connecting: wallet.connecting,
      cannotSign: wallet.connected && !wallet.signMessage,
      connectOpen,
      setConnectOpen,
      startTestKey: () => {
        if (!isLocalAccord) return;
        if (!readTestKey()) setTestKey(nacl.sign.keyPair().secretKey);
      },
      disconnect,
    }),
    [walletOwner, testOwner, wallet.connecting, wallet.connected, wallet.signMessage, connectOpen, disconnect],
  );

  return <OwnerContext.Provider value={value}>{children}</OwnerContext.Provider>;
}

export function useOwner() {
  const ctx = useContext(OwnerContext);
  if (!ctx) throw new Error("useOwner must be used inside <OwnerProvider>");
  return ctx;
}
