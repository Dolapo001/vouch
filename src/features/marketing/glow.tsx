import { cn } from "@/lib/utils";

/**
 * Soft peach and terracotta light behind a section, so frosted glass in
 * front of it has colour to blur and refract. Purely decorative.
 */
export function Glow({ className, variant = "a" }: { className?: string; variant?: "a" | "b" | "dark" }) {
  const spots =
    variant === "a"
      ? ["top-[8%] -left-[10%] size-[38rem] bg-peach/60", "bottom-[5%] right-[-8%] size-[30rem] bg-terracotta/20"]
      : variant === "b"
        ? ["top-[20%] right-[-6%] size-[36rem] bg-peach/55", "bottom-[-10%] left-[15%] size-[28rem] bg-terracotta/15"]
        : ["top-[10%] right-[5%] size-[30rem] bg-terracotta/25", "bottom-[0%] left-[-5%] size-[26rem] bg-peach/10"];
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}>
      {spots.map((s) => (
        <span key={s} className={cn("absolute rounded-full blur-[110px]", s)} />
      ))}
    </div>
  );
}
