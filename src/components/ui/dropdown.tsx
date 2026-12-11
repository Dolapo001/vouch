"use client";

import { DropdownMenu } from "radix-ui";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Action menu on Radix DropdownMenu: arrow-key navigation, typeahead,
 * Escape to close, focus return. Compose with the parts below:
 *
 *   <Dropdown trigger={<Button>Actions</Button>}>
 *     <DropdownLabel>Deal</DropdownLabel>
 *     <DropdownItem onSelect={...}>Open</DropdownItem>
 *     <DropdownSeparator />
 *     <DropdownItem destructive onSelect={...}>Revoke</DropdownItem>
 *   </Dropdown>
 */
export function Dropdown({
  trigger,
  children,
  align = "end",
  className,
}: {
  trigger: ReactNode;
  children: ReactNode;
  align?: "start" | "center" | "end";
  className?: string;
}) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>{trigger}</DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align={align}
          sideOffset={6}
          className={cn(
            "z-50 min-w-48 rounded-md border border-line bg-surface p-1 shadow-overlay",
            "data-[state=open]:animate-pop-in",
            className,
          )}
        >
          {children}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

type ItemProps = ComponentProps<typeof DropdownMenu.Item> & { icon?: ReactNode; destructive?: boolean };

export function DropdownItem({ icon, destructive, className, children, ...props }: ItemProps) {
  return (
    <DropdownMenu.Item
      className={cn(
        "flex h-9 cursor-default items-center gap-2.5 rounded-sm px-2.5 text-sm text-ink outline-none select-none",
        "data-disabled:opacity-45 data-highlighted:bg-muted [&_svg]:size-4 [&_svg]:text-ink-muted",
        destructive && "text-action [&_svg]:text-action",
        className,
      )}
      {...props}
    >
      {icon}
      {children}
    </DropdownMenu.Item>
  );
}

export function DropdownLabel({ className, ...props }: ComponentProps<typeof DropdownMenu.Label>) {
  return <DropdownMenu.Label className={cn("px-2.5 pt-2 pb-1 eyebrow text-ink-subtle", className)} {...props} />;
}

export function DropdownSeparator({ className, ...props }: ComponentProps<typeof DropdownMenu.Separator>) {
  return <DropdownMenu.Separator className={cn("my-1 h-px bg-line", className)} {...props} />;
}
