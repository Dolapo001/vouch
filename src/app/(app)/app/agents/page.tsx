import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { getAppNavItem } from "@/config/app-nav";
import { AgentListPage } from "@/features/agents/components/pages";

const item = getAppNavItem("agents");

export const metadata: Metadata = { title: item.label };

export default function AgentsPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={item.label}
        description="The software that negotiates for you. Each one acts only within the mandate your wallet signed."
        breadcrumbs={[{ label: "Overview", href: "/app" }, { label: item.label }]}
      />
      <AgentListPage />
    </div>
  );
}
