"use client";

import { motion } from "motion/react";
import { Tabs as TabsPrimitive } from "radix-ui";
import { useId, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export type TabItem = {
  value: string;
  label: ReactNode;
  content: ReactNode;
  /** Optional count shown after the label. */
  count?: number;
  disabled?: boolean;
};

type TabsProps = {
  items: TabItem[];
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  className?: string;
  /** Accessible name for the tab list. */
  label: string;
};

/**
 * Underline tabs on Radix Tabs (roving focus, arrow keys, ARIA tabs
 * pattern). The terracotta indicator glides between tabs; under
 * reduced motion it jumps.
 */
export function Tabs({ items, defaultValue, value, onValueChange, className, label }: TabsProps) {
  const [internal, setInternal] = useState(defaultValue ?? items[0]?.value);
  const active = value ?? internal;
  const layoutId = useId();

  return (
    <TabsPrimitive.Root
      value={active}
      onValueChange={(v) => {
        setInternal(v);
        onValueChange?.(v);
      }}
      className={cn("flex flex-col", className)}
    >
      <TabsPrimitive.List
        aria-label={label}
        className="flex gap-6 overflow-x-auto overflow-y-hidden shadow-[inset_0_-1px_0_var(--color-line)]"
      >
        {items.map((item) => (
          <TabsPrimitive.Trigger
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            className={cn(
              "relative flex h-11 shrink-0 items-center gap-2 text-sm font-medium text-ink-muted",
              "transition-colors duration-(--duration-fast) hover:text-ink data-[state=active]:text-ink",
              "disabled:opacity-45",
            )}
          >
            {item.label}
            {item.count !== undefined && (
              <span className="tabular rounded-xs bg-muted px-1.5 text-2xs leading-5 text-ink-muted">{item.count}</span>
            )}
            {active === item.value && (
              <motion.span
                layoutId={layoutId}
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-0.5 bg-highlight"
                transition={{ type: "spring", stiffness: 500, damping: 40 }}
              />
            )}
          </TabsPrimitive.Trigger>
        ))}
      </TabsPrimitive.List>
      {items.map((item) => (
        <TabsPrimitive.Content key={item.value} value={item.value} className="pt-6 focus-visible:outline-offset-4">
          {item.content}
        </TabsPrimitive.Content>
      ))}
    </TabsPrimitive.Root>
  );
}
