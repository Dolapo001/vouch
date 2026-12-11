"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { NavLink } from "@/components/ui/navigation";
import { appHref, appNav } from "@/config/app-nav";
import { cn } from "@/lib/utils";

/** Sidebar contents. Rendered persistently on desktop and inside the mobile drawer. */
export function AppSidebarContent({ onNavigate, className }: { onNavigate?: () => void; className?: string }) {
  return (
    <div className={cn("flex h-full flex-col", className)}>
      <div className="flex h-(--spacing-topbar) shrink-0 items-center px-6">
        <Logo href="/app" />
      </div>

      <nav aria-label="Application" className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="flex flex-col gap-0.5 pl-3">
          {appNav.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.slug || "overview"}>
                <NavLink
                  href={appHref(item.slug)}
                  exact={item.slug === ""}
                  icon={<Icon aria-hidden />}
                  onClick={onNavigate}
                >
                  {item.label}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-line p-4">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-md px-3 py-2 text-xs text-ink-muted hover:bg-muted hover:text-ink"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          Back to vouch website
        </Link>
      </div>
    </div>
  );
}

export function AppSidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-(--spacing-sidebar) border-r border-line/70 glass-chrome lg:block">
      <AppSidebarContent />
    </aside>
  );
}
