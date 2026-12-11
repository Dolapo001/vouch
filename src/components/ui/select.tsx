"use client";

import { Check, ChevronDown } from "lucide-react";
import { Select as SelectPrimitive } from "radix-ui";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

import { controlClasses, useField } from "./field";

export type SelectOption = { value: string; label: ReactNode; disabled?: boolean };

type SelectProps = Omit<ComponentProps<typeof SelectPrimitive.Root>, "children"> & {
  options: SelectOption[];
  placeholder?: string;
  className?: string;
  "aria-label"?: string;
};

/**
 * Accessible single-select built on Radix Select (full keyboard support,
 * typeahead, screen-reader announcements). Inside a <Field> it picks up
 * the label association automatically.
 */
export function Select({
  options,
  placeholder = "Select…",
  className,
  "aria-label": ariaLabel,
  ...props
}: SelectProps) {
  const field = useField();
  return (
    <SelectPrimitive.Root {...props}>
      <SelectPrimitive.Trigger
        id={field?.id}
        aria-label={ariaLabel}
        aria-describedby={field?.describedBy}
        aria-invalid={field?.invalid || undefined}
        className={cn(
          controlClasses,
          "flex h-10 items-center justify-between gap-2 text-left data-placeholder:text-ink-subtle",
          className,
        )}
      >
        <SelectPrimitive.Value placeholder={placeholder} />
        <SelectPrimitive.Icon>
          <ChevronDown className="size-4 text-ink-muted" aria-hidden />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          position="popper"
          sideOffset={6}
          className={cn(
            "z-50 max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width) overflow-hidden",
            "rounded-md border border-line bg-surface p-1 shadow-overlay",
            "data-[state=open]:animate-pop-in",
          )}
        >
          <SelectPrimitive.Viewport>
            {options.map((opt) => (
              <SelectPrimitive.Item
                key={opt.value}
                value={opt.value}
                disabled={opt.disabled}
                className={cn(
                  "relative flex h-9 cursor-default items-center rounded-sm pr-8 pl-2.5 text-sm text-ink outline-none select-none",
                  "data-disabled:opacity-45 data-highlighted:bg-muted",
                )}
              >
                <SelectPrimitive.ItemText>{opt.label}</SelectPrimitive.ItemText>
                <SelectPrimitive.ItemIndicator className="absolute right-2.5">
                  <Check className="size-3.5 text-action" aria-hidden />
                </SelectPrimitive.ItemIndicator>
              </SelectPrimitive.Item>
            ))}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}
