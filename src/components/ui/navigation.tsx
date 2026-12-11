"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, type ComponentProps, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** True when `href` is the current route, or (if `exact` is false) a parent of it. */
export function useIsActive(href: string, exact = false) {
  const pathname = usePathname();
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

type NavLinkProps = ComponentProps<typeof Link> & {
  href: string;
  exact?: boolean;
  icon?: ReactNode;
  /** `sidebar` for the app, `top` for the marketing header. */
  variant?: "sidebar" | "top";
};

/**
 * Link that marks itself `aria-current="page"` when active. The current
 * path is runtime data, so the active state streams in behind a
 * Suspense boundary; until then the link renders as inactive. This keeps
 * layouts with these links prerenderable on dynamic routes.
 */
export function NavLink(props: NavLinkProps) {
  return (
    <Suspense fallback={<NavLinkView {...withoutExact(props)} active={false} />}>
      <ActiveNavLink {...props} />
    </Suspense>
  );
}

function withoutExact(props: NavLinkProps): Omit<NavLinkProps, "exact"> {
  const rest = { ...props };
  delete rest.exact;
  return rest;
}

function ActiveNavLink(props: NavLinkProps) {
  const active = useIsActive(props.href, props.exact);
  return <NavLinkView {...withoutExact(props)} active={active} />;
}

function NavLinkView({
  href,
  icon,
  variant = "sidebar",
  className,
  children,
  active,
  ...props
}: Omit<NavLinkProps, "exact"> & { active: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        variant === "sidebar" && [
          "group relative flex h-9 items-center gap-3 rounded-md px-3 text-sm font-medium text-ink-muted",
          "transition-colors duration-(--duration-fast) hover:bg-muted hover:text-ink",
          "aria-[current=page]:bg-muted aria-[current=page]:text-ink",
          "[&_svg]:size-4 [&_svg]:shrink-0",
        ],
        variant === "top" && [
          "relative py-2 text-sm text-ink-muted transition-colors duration-(--duration-fast) hover:text-ink",
          "aria-[current=page]:text-ink",
          "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-highlight",
          "after:transition-transform after:duration-(--duration-slow) after:ease-(--ease-out-quart) hover:after:scale-x-100",
        ],
        className,
      )}
      {...props}
    >
      {variant === "sidebar" && active && (
        <span aria-hidden className="absolute top-2 bottom-2 -left-3 w-0.5 rounded-full bg-highlight" />
      )}
      {icon}
      {children}
    </Link>
  );
}

export type Crumb = { label: string; href?: string };

/** Breadcrumb trail. The last crumb is the current page. */
export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-muted">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-1.5">
              {item.href && !last ? (
                <Link href={item.href} className="hover:text-ink hover:underline hover:underline-offset-4">
                  {item.label}
                </Link>
              ) : (
                <span aria-current={last ? "page" : undefined} className={cn(last && "font-medium text-ink")}>
                  {item.label}
                </span>
              )}
              {!last && <ChevronRight aria-hidden className="size-3.5 text-ink-subtle" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
