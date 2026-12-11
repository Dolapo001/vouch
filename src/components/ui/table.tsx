import type { ComponentPropsWithRef } from "react";

import { cn } from "@/lib/utils";

/**
 * Data table primitives. Keep it semantic (<table>) so screen readers
 * get row/column context. The wrapper scrolls horizontally on narrow
 * screens rather than squashing columns.
 *
 *   <Table caption="Recent deals">
 *     <TableHead><TableRow><TableHeader>Deal</TableHeader>…</TableRow></TableHead>
 *     <TableBody>…</TableBody>
 *   </Table>
 */
export function Table({
  caption,
  hideCaption = true,
  bare = false,
  className,
  children,
  ...props
}: ComponentPropsWithRef<"table"> & {
  caption: string;
  hideCaption?: boolean;
  /** No outer border, for tables inside a panel that already has one. */
  bare?: boolean;
}) {
  return (
    <div className={cn("relative w-full overflow-x-auto", !bare && "rounded-md border border-line bg-surface")}>
      <table className={cn("w-full border-collapse text-left text-sm", className)} {...props}>
        <caption className={cn("px-4 py-3 text-left text-sm font-medium text-ink", hideCaption && "sr-only")}>
          {caption}
        </caption>
        {children}
      </table>
    </div>
  );
}

export function TableHead({ className, ...props }: ComponentPropsWithRef<"thead">) {
  return <thead className={cn("bg-subtle", className)} {...props} />;
}

export function TableBody({ className, ...props }: ComponentPropsWithRef<"tbody">) {
  return <tbody className={cn("[&_tr:last-child]:border-0", className)} {...props} />;
}

export function TableRow({ className, ...props }: ComponentPropsWithRef<"tr">) {
  return (
    <tr
      className={cn(
        "border-b border-line transition-colors duration-(--duration-fast) hover:bg-subtle/60 data-[selected=true]:bg-accent-soft",
        className,
      )}
      {...props}
    />
  );
}

export function TableHeader({
  className,
  align = "left",
  ...props
}: ComponentPropsWithRef<"th"> & { align?: "left" | "right" }) {
  return (
    <th
      scope="col"
      className={cn(
        "h-10 px-4 align-middle eyebrow font-semibold whitespace-nowrap text-ink-muted",
        align === "right" && "text-right",
        className,
      )}
      {...props}
    />
  );
}

export function TableCell({
  className,
  align = "left",
  numeric,
  ...props
}: ComponentPropsWithRef<"td"> & { align?: "left" | "right"; numeric?: boolean }) {
  return (
    <td
      className={cn(
        "h-12 px-4 align-middle text-ink",
        (align === "right" || numeric) && "text-right",
        numeric && "tabular font-mono text-[0.8125rem]",
        className,
      )}
      {...props}
    />
  );
}
