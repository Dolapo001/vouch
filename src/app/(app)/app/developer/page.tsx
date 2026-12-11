import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { getAppNavItem } from "@/config/app-nav";
import { DeveloperPortal } from "@/features/developer/developer-portal";

const item = getAppNavItem("developer");

export const metadata: Metadata = { title: item.label };

export default function DeveloperPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Developer"
        description="Connect agents to the Accord API, directly or through its MCP server."
        breadcrumbs={[{ label: "Overview", href: "/app" }, { label: item.label }]}
      />
      <DeveloperPortal />
    </div>
  );
}
