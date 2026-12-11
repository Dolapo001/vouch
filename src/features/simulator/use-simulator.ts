"use client";

import { useCallback, useMemo, useState } from "react";

import type { DealEvent, DealScenario } from "./types";

/**
 * Stage state for the simulator. `reached` is the furthest stage run;
 * `viewing` can go back to any completed stage to inspect it, and
 * moving forward from a revisited stage replays the next one.
 */
export function useSimulator(scenario: DealScenario) {
  const last = scenario.stages.length - 1;
  const [reached, setReached] = useState(0);
  const [viewing, setViewing] = useState(0);

  const next = useCallback(() => {
    const n = Math.min(viewing + 1, last);
    setViewing(n);
    setReached((r) => Math.max(r, n));
  }, [viewing, last]);

  const back = useCallback(() => setViewing((v) => Math.max(v - 1, 0)), []);

  const goTo = useCallback(
    (i: number) => {
      if (i <= reached) setViewing(i);
    },
    [reached],
  );

  const restart = useCallback(() => {
    setReached(0);
    setViewing(0);
  }, []);

  /** Every event up to and including the stage being viewed. */
  const events = useMemo(() => {
    const out: (DealEvent & { stage: number })[] = [];
    scenario.stages.slice(0, viewing + 1).forEach((s, i) => s.events.forEach((e) => out.push({ ...e, stage: i })));
    return out;
  }, [scenario, viewing]);

  return {
    stage: scenario.stages[viewing],
    viewing,
    reached,
    isFirst: viewing === 0,
    isLast: viewing === last,
    isComplete: reached === last,
    events,
    next,
    back,
    goTo,
    restart,
  };
}
