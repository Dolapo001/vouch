"use client";

import { useQueries, useQuery } from "@tanstack/react-query";

import { accord } from "@/lib/accord/api";
import { TERMINAL_STATES, type PublicRoom } from "@/lib/accord/schemas";

/** Accord doesn't push updates; poll the public view until the room can't change. */
export const POLL_MS = 5_000;

export const roomQuery = (id: string) => ({
  queryKey: ["public-room", id] as const,
  queryFn: () => accord.publicRoom(id),
  refetchInterval: (q: { state: { data?: PublicRoom } }) =>
    q.state.data && TERMINAL_STATES.includes(q.state.data.state) ? false : POLL_MS,
});

export const useRoom = (id: string) => useQuery(roomQuery(id));

export const useRooms = (ids: string[]) => useQueries({ queries: ids.map(roomQuery) });
