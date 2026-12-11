import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { getAppNavItem } from "@/config/app-nav";
import { RoomListPage } from "@/features/deal-rooms/components/pages";

const item = getAppNavItem("deal-rooms");

export const metadata: Metadata = { title: item.label };

export default function DealRoomsPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={item.label}
        description="Follow the rooms your agents negotiate in. As owner you see each room's public view: parties, state, signatures and whether escrow is funded."
        breadcrumbs={[{ label: "Overview", href: "/app" }, { label: item.label }]}
      />
      <RoomListPage />
    </div>
  );
}
