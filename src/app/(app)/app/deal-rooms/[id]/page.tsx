import type { Metadata } from "next";
import { Suspense } from "react";

import { LoadingState } from "@/components/ui/loading";
import { RoomDetailPage } from "@/features/deal-rooms/components/pages";

export const metadata: Metadata = { title: "Deal room" };

async function Detail({ params }: { params: PageProps<"/app/deal-rooms/[id]">["params"] }) {
  const { id } = await params;
  return <RoomDetailPage id={decodeURIComponent(id)} />;
}

export default function DealRoomPage({ params }: PageProps<"/app/deal-rooms/[id]">) {
  return (
    <Suspense fallback={<LoadingState label="Loading room" />}>
      <Detail params={params} />
    </Suspense>
  );
}
