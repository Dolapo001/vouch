import { Check } from "lucide-react";

import type { RoomState } from "@/lib/accord/schemas";
import { cn } from "@/lib/utils";

import { MAIN_PATH, stateInfo } from "../labels";

/** Where the room is on Accord's lifecycle. Off-path endings are shown as the last step. */
export function RoomProgress({ state }: { state: RoomState }) {
  const offPath = !MAIN_PATH.includes(state);
  // Only these are certain from the public view.
  const reachedIndex =
    state === "disputed"
      ? MAIN_PATH.indexOf("delivered")
      : state === "refunded"
        ? MAIN_PATH.indexOf("funded")
        : offPath
          ? 0
          : MAIN_PATH.indexOf(state);
  const steps = offPath ? [...MAIN_PATH.slice(0, reachedIndex + 1), state] : MAIN_PATH;

  return (
    <ol className="flex flex-col gap-0 sm:flex-row sm:flex-wrap sm:gap-y-3">
      {steps.map((s, i) => {
        const current = s === state;
        const done = !current && (offPath ? i <= reachedIndex : i < MAIN_PATH.indexOf(state));
        return (
          <li key={s} className="flex items-center gap-2 py-1 text-sm sm:py-0">
            {i > 0 && <span aria-hidden className="hidden h-px w-6 bg-line-strong sm:block" />}
            <span
              aria-hidden
              className={cn(
                "grid size-6 shrink-0 place-items-center rounded-full border text-2xs font-semibold",
                current && stateInfo[s].badge === "failed" && "border-action bg-action text-action-fg",
                current && stateInfo[s].badge !== "failed" && "border-inverse bg-inverse text-ink-inverse",
                done && "border-line-strong bg-subtle text-ink",
                !current && !done && "border-dashed border-line-strong text-ink-subtle",
              )}
            >
              {done ? <Check className="size-3.5" /> : i + 1}
            </span>
            <span className={cn(current ? "font-medium text-ink" : done ? "text-ink" : "text-ink-subtle")}>
              {stateInfo[s].label}
              <span className="sr-only">{current ? " (current)" : done ? " (done)" : " (not yet)"}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
