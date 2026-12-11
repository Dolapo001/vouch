"use client";

import { useSyncExternalStore } from "react";

import { ACCORD_URL } from "@/lib/accord/config";
import type { Mandate } from "@/lib/accord/schemas";

/**
 * What this browser remembers for an owner. Accord has no way for an
 * owner to list their agents or rooms, so the console keeps them here,
 * per owner and per API address.
 */
export type SavedAgent = {
  agent: string;
  mandate: Mandate;
  registeredAt: number;
  updatedAt: number;
  revokedAt?: number;
};
export type SavedRoom = { id: string; addedAt: number };
export type SavedData = { agents: SavedAgent[]; rooms: SavedRoom[] };

const EMPTY: SavedData = { agents: [], rooms: [] };
const keyFor = (owner: string) => `vouch:accord:${ACCORD_URL}:${owner}`;

const cache = new Map<string, SavedData>();
const listeners = new Set<() => void>();

function read(owner: string): SavedData {
  const key = keyFor(owner);
  if (!cache.has(key)) {
    let data = EMPTY;
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SavedData>;
        data = { agents: parsed.agents ?? [], rooms: parsed.rooms ?? [] };
      }
    } catch {
      /* unreadable storage: start empty */
    }
    cache.set(key, data);
  }
  return cache.get(key)!;
}

function write(owner: string, next: SavedData) {
  const key = keyFor(owner);
  cache.set(key, next);
  try {
    localStorage.setItem(key, JSON.stringify(next));
  } catch {
    /* storage full or blocked: keep it in memory for this visit */
  }
  listeners.forEach((l) => l());
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key?.startsWith("vouch:accord:")) {
      cache.delete(e.key);
      listeners.forEach((l) => l());
    }
  });
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useSaved(owner: string | null): SavedData {
  return useSyncExternalStore(
    subscribe,
    () => (owner ? read(owner) : EMPTY),
    () => EMPTY,
  );
}

export const saved = {
  upsertAgent(owner: string, a: Omit<SavedAgent, "registeredAt" | "updatedAt">, at: number) {
    const d = read(owner);
    const prev = d.agents.find((x) => x.agent === a.agent);
    const next: SavedAgent = { ...prev, ...a, registeredAt: prev?.registeredAt ?? at, updatedAt: at };
    write(owner, { ...d, agents: [next, ...d.agents.filter((x) => x.agent !== a.agent)] });
  },
  markRevoked(owner: string, agent: string, at: number) {
    const d = read(owner);
    write(owner, { ...d, agents: d.agents.map((x) => (x.agent === agent ? { ...x, revokedAt: at } : x)) });
  },
  forgetAgent(owner: string, agent: string) {
    const d = read(owner);
    write(owner, { ...d, agents: d.agents.filter((x) => x.agent !== agent) });
  },
  addRoom(owner: string, id: string, at: number) {
    const d = read(owner);
    if (d.rooms.some((r) => r.id === id)) return;
    write(owner, { ...d, rooms: [{ id, addedAt: at }, ...d.rooms] });
  },
  removeRoom(owner: string, id: string) {
    const d = read(owner);
    write(owner, { ...d, rooms: d.rooms.filter((r) => r.id !== id) });
  },
  clear(owner: string) {
    write(owner, EMPTY);
  },
};
