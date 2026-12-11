import type { Metadata } from "next";
import { Suspense } from "react";

import { LoadingState } from "@/components/ui/loading";
import { AgentDetailPage } from "@/features/agents/components/pages";

export const metadata: Metadata = { title: "Agent" };

async function Detail({ params }: { params: PageProps<"/app/agents/[id]">["params"] }) {
  const { id } = await params;
  return <AgentDetailPage id={decodeURIComponent(id)} />;
}

export default function AgentPage({ params }: PageProps<"/app/agents/[id]">) {
  return (
    <Suspense fallback={<LoadingState label="Loading agent" />}>
      <Detail params={params} />
    </Suspense>
  );
}
