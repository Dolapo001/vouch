"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Dialog } from "radix-ui";
import { useState } from "react";

import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";

import { NetworkBadge } from "@/features/owner/network-badge";
import { isLocalAccord } from "@/lib/accord/config";
import { OwnerMenu } from "@/features/owner/owner-menu";

import { AppSidebarContent } from "./app-sidebar";

/**
 * Application top bar: mobile navigation, which Accord server the app
 * talks to, and the owner's wallet.
 */
export function AppTopbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 flex h-(--spacing-topbar) items-center justify-between gap-4 border-b border-line/70 glass-chrome px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger asChild>
            <Button variant="ghost" size="icon" className="-ml-2 lg:hidden" aria-label="Open navigation">
              <Menu />
            </Button>
          </Dialog.Trigger>
          <AnimatePresence>
            {open && (
              <Dialog.Portal forceMount>
                <Dialog.Overlay asChild forceMount>
                  <motion.div
                    className="fixed inset-0 z-40 bg-graphite/25 backdrop-blur-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  />
                </Dialog.Overlay>
                <Dialog.Content asChild forceMount aria-describedby={undefined}>
                  <motion.div
                    className="fixed inset-y-0 left-0 z-50 w-[min(18rem,85vw)] border-r border-line/70 glass-chrome shadow-overlay"
                    initial={{ x: "-100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "-100%" }}
                    transition={{ type: "spring", stiffness: 420, damping: 40 }}
                  >
                    <Dialog.Title className="sr-only">Navigation</Dialog.Title>
                    <Dialog.Close asChild>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        className="absolute top-3.5 right-3"
                        aria-label="Close navigation"
                      >
                        <X />
                      </Button>
                    </Dialog.Close>
                    <AppSidebarContent onNavigate={() => setOpen(false)} />
                  </motion.div>
                </Dialog.Content>
              </Dialog.Portal>
            )}
          </AnimatePresence>
        </Dialog.Root>
        <div className="lg:hidden">
          <Logo href="/app" />
        </div>
      </div>

      <div className="flex items-center gap-1 sm:gap-2">
        {/* Real money is always flagged; the local note can hide on small screens. */}
        <NetworkBadge className={isLocalAccord ? "hidden sm:inline-flex" : undefined} />
        <OwnerMenu />
      </div>
    </header>
  );
}
