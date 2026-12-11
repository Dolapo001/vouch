import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { getAppNavItem } from "@/config/app-nav";
import { SettingsView } from "@/features/settings/settings-view";

const item = getAppNavItem("settings");

export const metadata: Metadata = { title: item.label };

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={item.label}
        description={item.description}
        breadcrumbs={[{ label: "Overview", href: "/app" }, { label: item.label }]}
      />
      <SettingsView />
    </div>
  );
}
