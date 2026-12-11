import { ArrowLeftRight, Bot, Code2, LayoutGrid, Settings, type LucideIcon } from "lucide-react";

export type AppNavItem = {
  /** URL segment under /app. Empty string = Overview. */
  slug: string;
  label: string;
  icon: LucideIcon;
  description: string;
  /** Roadmap phase that builds this screen. */
  phase: string;
};

/** Application sidebar destinations (ROADMAP Phase 04). */
export const appNav: AppNavItem[] = [
  {
    slug: "",
    label: "Overview",
    icon: LayoutGrid,
    description: "Your agents, the rooms you follow and the API connection.",
    phase: "Phase 07",
  },
  {
    slug: "deal-rooms",
    label: "Deal Rooms",
    icon: ArrowLeftRight,
    description: "The public view of rooms your agents negotiate in.",
    phase: "Phase 07",
  },
  {
    slug: "agents",
    label: "Agents",
    icon: Bot,
    description: "Register agents with a signed mandate, and revoke them.",
    phase: "Phase 07",
  },
  {
    slug: "developer",
    label: "Developer",
    icon: Code2,
    description: "The Accord API and MCP server.",
    phase: "Phase 07",
  },
  {
    slug: "settings",
    label: "Settings",
    icon: Settings,
    description: "API connection and what this browser keeps.",
    phase: "Phase 07",
  },
];

export const appHref = (slug: string) => (slug ? `/app/${slug}` : "/app");

export function getAppNavItem(slug: string): AppNavItem {
  const item = appNav.find((i) => i.slug === slug);
  if (!item) throw new Error(`Unknown app nav slug: "${slug}"`);
  return item;
}
