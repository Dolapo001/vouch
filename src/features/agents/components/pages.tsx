"use client";

import { RequireOwner } from "@/features/owner/require-owner";

import { AgentDetail } from "./agent-detail";
import { AgentList } from "./agent-list";

export function AgentDetailPage({ id }: { id: string }) {
  return <RequireOwner what="this agent">{(owner) => <AgentDetail owner={owner} id={id} />}</RequireOwner>;
}

export function AgentListPage() {
  return <RequireOwner what="your agents">{(owner) => <AgentList owner={owner} />}</RequireOwner>;
}
