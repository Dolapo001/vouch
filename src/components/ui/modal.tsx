"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Dialog } from "radix-ui";
import type { ReactNode } from "react";

import { motion as tokens } from "@/lib/tokens";
import { cn } from "@/lib/utils";

import { Button } from "./button";

type ModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  /** Footer actions, right-aligned. */
  footer?: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  /** Element that opens the modal (optional when controlled elsewhere). */
  trigger?: ReactNode;
  /** Block closing via overlay click / Escape (e.g. while submitting). */
  dismissible?: boolean;
  /** "glass": frosted material over a blurred page (VISUAL-EXPERIENCE-SPEC §5). Used by the console's dialogs too. */
  material?: "solid" | "glass";
};

const widths = { sm: "max-w-md", md: "max-w-lg", lg: "max-w-2xl", xl: "max-w-4xl" } as const;

/**
 * Accessible modal dialog (focus trap, Escape, focus return, aria-modal)
 * on Radix Dialog, with a tactile spring entrance (DESIGN-SPEC §7).
 * Always controlled so it can animate out.
 */
export function Modal({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  size = "md",
  trigger,
  dismissible = true,
  material = "solid",
}: ModalProps) {
  const glass = material === "glass";
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className={cn(
                  "fixed inset-0 z-50",
                  glass ? "bg-graphite/25 backdrop-blur-md" : "bg-graphite/40 backdrop-blur-[2px]",
                )}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: tokens.duration.base }}
              />
            </Dialog.Overlay>
            <div className="pointer-events-none fixed inset-0 z-50 grid place-items-end p-0 sm:place-items-center sm:p-6">
              <Dialog.Content
                asChild
                forceMount
                onPointerDownOutside={(e) => !dismissible && e.preventDefault()}
                onEscapeKeyDown={(e) => !dismissible && e.preventDefault()}
                {...(description ? {} : { "aria-describedby": undefined })}
              >
                <motion.div
                  className={cn(
                    "pointer-events-auto relative flex max-h-[90dvh] w-full flex-col overflow-hidden",
                    "rounded-t-lg shadow-overlay sm:rounded-lg",
                    glass ? "glass-sheen glass-frosted" : "border border-line bg-surface",
                    widths[size],
                  )}
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 380, damping: 32, mass: 0.8 }}
                >
                  <header className="flex items-start justify-between gap-4 border-b border-line px-6 pt-5 pb-4">
                    <div className="flex flex-col gap-1">
                      <Dialog.Title className="text-lg font-semibold text-ink">{title}</Dialog.Title>
                      {description && (
                        <Dialog.Description className="text-sm text-ink-muted">{description}</Dialog.Description>
                      )}
                    </div>
                    {dismissible && (
                      <Dialog.Close asChild>
                        <Button variant="ghost" size="icon-sm" aria-label="Close dialog" className="-mr-2">
                          <X />
                        </Button>
                      </Dialog.Close>
                    )}
                  </header>
                  {children && <div className="overflow-y-auto px-6 py-5 text-sm text-ink">{children}</div>}
                  {footer && (
                    <footer
                      className={cn(
                        "flex flex-col-reverse gap-2 border-t border-line px-6",
                        glass ? "bg-warm-white/40" : "bg-subtle",
                        "py-4 sm:flex-row sm:justify-end",
                      )}
                    >
                      {footer}
                    </footer>
                  )}
                </motion.div>
              </Dialog.Content>
            </div>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}

/** Close button for use in a Modal footer. */
export function ModalClose({ children }: { children: ReactNode }) {
  return <Dialog.Close asChild>{children}</Dialog.Close>;
}
