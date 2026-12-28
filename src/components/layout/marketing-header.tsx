"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { Dialog } from "radix-ui";
import { useEffect, useRef, useState } from "react";

import { Logo } from "@/components/brand/logo";
import { Magnetic } from "@/components/motion/magnetic";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/ui/navigation";
import { TokenAddress } from "@/components/ui/token-address";
import { appEntry, marketingNav, type MarketingNavItem } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Marketing header: transparent over the hero, frosted once the page
 * scrolls (one of the few places backdrop blur earns its cost: content
 * genuinely passes beneath it).
 */
export function MarketingHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // Section to scroll to once the mobile menu has closed. Scrolling while
  // the dialog is open is undone by its scroll lock and focus return.
  const pendingAnchor = useRef<string | null>(null);

  const scrollToPending = () => {
    const id = pendingAnchor.current;
    pendingAnchor.current = null;
    if (!id) return false;
    const target = document.getElementById(id);
    if (!target) return false;
    window.history.pushState(null, "", `#${id}`);
    target.scrollIntoView({ block: "start" });
    return true;
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-(--duration-slow)",
        scrolled ? "border-b border-line bg-canvas/85 backdrop-blur-xl" : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="container-content flex h-16 items-center justify-between gap-6">
        <Logo href="/" />

        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex xl:gap-8">
          {marketingNav.map((item) => (
            <MarketingNavEntry key={item.label} item={item} />
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <TokenAddress compact className="h-8 py-0 whitespace-nowrap" />
          <Magnetic className="hidden sm:inline-flex">
            <Button asChild size="sm">
              <Link href={appEntry.href}>
                {appEntry.label}
                <ArrowUpRight aria-hidden />
              </Link>
            </Button>
          </Magnetic>

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu />
              </Button>
            </Dialog.Trigger>
            <AnimatePresence onExitComplete={() => requestAnimationFrame(() => scrollToPending())}>
              {open && (
                <Dialog.Portal forceMount>
                  <Dialog.Content
                    asChild
                    forceMount
                    aria-describedby={undefined}
                    onCloseAutoFocus={(e) => {
                      if (pendingAnchor.current) e.preventDefault();
                    }}
                  >
                    <motion.div
                      className="fixed inset-0 z-50 flex flex-col bg-canvas"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Dialog.Title className="sr-only">Menu</Dialog.Title>
                      <div className="container-content flex h-16 items-center justify-between">
                        <Logo />
                        <Dialog.Close asChild>
                          <Button variant="ghost" size="icon" aria-label="Close menu">
                            <X />
                          </Button>
                        </Dialog.Close>
                      </div>
                      <nav aria-label="Primary" className="container-content flex flex-1 flex-col gap-1 pt-8">
                        {marketingNav.map((item, i) => (
                          <motion.div
                            key={item.label}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.04 * i + 0.05, duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                            className="border-b border-line"
                          >
                            {item.pending ? (
                              <span
                                aria-disabled
                                className="flex items-baseline justify-between py-4 font-display text-display-md text-ink-subtle"
                              >
                                {item.label}
                                <span className="eyebrow">Soon</span>
                              </span>
                            ) : (
                              <Link
                                href={item.href}
                                onClick={(e) => {
                                  const hash = item.href.split("#")[1];
                                  if (hash && window.location.pathname === "/") {
                                    e.preventDefault();
                                    pendingAnchor.current = hash;
                                  }
                                  setOpen(false);
                                }}
                                className="block py-4 font-display text-display-md text-ink"
                              >
                                {item.label}
                              </Link>
                            )}
                          </motion.div>
                        ))}
                        <Button asChild size="lg" className="mt-8">
                          <Link href={appEntry.href} onClick={() => setOpen(false)}>
                            {appEntry.label}
                            <ArrowUpRight aria-hidden />
                          </Link>
                        </Button>
                      </nav>
                    </motion.div>
                  </Dialog.Content>
                </Dialog.Portal>
              )}
            </AnimatePresence>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}

function MarketingNavEntry({ item }: { item: MarketingNavItem }) {
  if (item.pending) {
    return (
      <span aria-disabled title="Coming soon" className="cursor-default py-2 text-sm text-ink-subtle">
        {item.label}
      </span>
    );
  }
  return (
    <NavLink href={item.href} variant="top">
      {item.label}
    </NavLink>
  );
}
