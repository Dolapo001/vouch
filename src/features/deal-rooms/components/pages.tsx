"use client";

import { RequireOwner } from "@/features/owner/require-owner";

import { RoomDetail } from "./room-detail";
import { RoomList } from "./room-list";

export function RoomListPage() {
  return <RequireOwner what="the rooms you follow">{(owner) => <RoomList owner={owner} />}</RequireOwner>;
}

export function RoomDetailPage({ id }: { id: string }) {
  return <RequireOwner what="this room">{(owner) => <RoomDetail owner={owner} id={id} />}</RequireOwner>;
}
