import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { getAppNavItem } from "@/config/app-nav";
import { OverviewDashboard } from "@/features/dashboard/overview-dashboard";

const item = getAppNavItem("");

export const metadata: Metadata = { title: item.label };

export default function OverviewPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Overview"
        description="Your agents, the rooms you follow and the Accord API you're connected to."
      />
      <OverviewDashboard />
    </div>
  );
}
