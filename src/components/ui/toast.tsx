"use client";

import { AlertTriangle, CheckCircle2, Info, X } from "lucide-react";
import { Toast as ToastPrimitive } from "radix-ui";
import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type ToastTone = "info" | "success" | "error";

export type ToastInput = {
  title: string;
  description?: string;
  tone?: ToastTone;
  /** ms; errors stay longer by default. */
  duration?: number;
  action?: { label: string; onClick: () => void };
};

type ToastRecord = ToastInput & { id: number; open: boolean };

type ToastContextValue = {
  toast: (t: ToastInput) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

/**
 * `const { toast } = useToast(); toast({ title: "Mandate saved", tone: "success" })`
 *
 * Only call `success` after the operation is actually confirmed
 * (global rule: never represent an unconfirmed operation as successful).
 */
export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}

const icons: Record<ToastTone, ReactNode> = {
  info: <Info aria-hidden />,
  success: <CheckCircle2 aria-hidden />,
  error: <AlertTriangle aria-hidden className="text-action" />,
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  const nextId = useRef(0);

  const toast = useCallback((t: ToastInput) => {
    const id = nextId.current++;
    setToasts((prev) => [...prev.slice(-3), { ...t, id, open: true }]);
  }, []);

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, open: false } : t)));
    // Remove after the exit animation.
    window.setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 300);
  }, []);

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      <ToastPrimitive.Provider swipeDirection="right" label="Notification">
        {children}
        {toasts.map((t) => {
          const tone = t.tone ?? "info";
          return (
            <ToastPrimitive.Root
              key={t.id}
              open={t.open}
              onOpenChange={(open) => !open && dismiss(t.id)}
              duration={t.duration ?? (tone === "error" ? 8000 : 5000)}
              type={tone === "error" ? "foreground" : "background"}
              className={cn(
                "group pointer-events-auto relative flex w-full items-start gap-3 rounded-md border border-line bg-surface p-4 pr-10 shadow-overlay",
                "data-[state=closed]:animate-toast-out data-[state=open]:animate-toast-in",
                "data-[swipe=cancel]:translate-x-0 data-[swipe=cancel]:transition-transform data-[swipe=move]:translate-x-(--radix-toast-swipe-move-x)",
                "[&>svg]:mt-0.5 [&>svg]:size-4 [&>svg]:shrink-0",
                tone === "error" && "border-l-2 border-l-action",
              )}
            >
              {icons[tone]}
              <div className="flex flex-1 flex-col gap-1">
                <ToastPrimitive.Title className="text-sm font-semibold text-ink">{t.title}</ToastPrimitive.Title>
                {t.description && (
                  <ToastPrimitive.Description className="text-sm text-ink-muted">
                    {t.description}
                  </ToastPrimitive.Description>
                )}
                {t.action && (
                  <ToastPrimitive.Action
                    altText={t.action.label}
                    onClick={t.action.onClick}
                    className="mt-1 self-start text-sm font-medium text-ink underline decoration-highlight underline-offset-4"
                  >
                    {t.action.label}
                  </ToastPrimitive.Action>
                )}
              </div>
              <ToastPrimitive.Close
                aria-label="Dismiss notification"
                className="absolute top-3 right-3 grid size-6 place-items-center rounded-sm text-ink-muted hover:bg-muted hover:text-ink"
              >
                <X className="size-3.5" aria-hidden />
              </ToastPrimitive.Close>
            </ToastPrimitive.Root>
          );
        })}
        <ToastPrimitive.Viewport className="fixed right-0 bottom-0 z-100 flex max-h-dvh w-full flex-col gap-2 p-4 outline-none sm:max-w-sm sm:p-6" />
      </ToastPrimitive.Provider>
    </ToastContext.Provider>
  );
}
