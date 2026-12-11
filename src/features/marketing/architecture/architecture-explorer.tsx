"use client";

import { ArrowUpRight, Link2, Scale, ShieldCheck, Clock } from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { motion as tokens } from "@/lib/tokens";
import { cn } from "@/lib/utils";

import { Glow } from "../glow";
import { LayerVisual } from "./layer-visual";
import { layers, type LayerId } from "./layers";

/**
 * Exploded architecture (VISUAL-EXPERIENCE-SPEC §6).
 *
 * Six glass planes stacked in CSS 3D, one per protocol layer. Selecting
 * a layer lifts it forward, opens space around it, dims the rest and
 * draws terracotta lines to the layers it works with. An information
 * panel beside the stack explains it.
 *
 * The planes are pointer targets only. The accessible control is the
 * row of buttons under the stack; the panel is a polite live region.
 */

const PLANE_W = 330;
const PLANE_H = 230;
const GAP = 40; // px between planes once exploded
const GAP_COLLAPSED = 8;
const SPREAD = 70; // extra room opened around the selected plane

const indexOf = (id: LayerId) => layers.findIndex((l) => l.id === id);

export function ArchitectureExplorer() {
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { once: true, amount: 0.35 });
  // Fit the stack to the stage: it needs ~470px across at full size.
  const [fit, setFit] = useState(1);
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setFit(Math.min(1, Math.max(0.5, entry.contentRect.width / 470)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const [selected, setSelected] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  const gap = inView ? GAP : GAP_COLLAPSED;
  const related = selected === null ? [] : layers[selected].connects.map(indexOf);

  const z = (i: number) => {
    let v = i * gap;
    if (selected !== null) {
      if (i > selected) v += SPREAD;
      if (i === selected) v += SPREAD / 2;
    }
    if (hovered === i && selected !== i) v += 10;
    return v;
  };

  // One vertical connector per related layer, each offset so they don't overlap.
  const connectors =
    selected === null
      ? []
      : related.map((r, k) => ({
          key: `${selected}-${r}`,
          from: Math.min(selected, r),
          to: Math.max(selected, r),
          offset: (k - (related.length - 1) / 2) * 22,
          ends: [selected, r],
        }));

  const select = (i: number) => setSelected(i);

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Stage */}
      <div className="relative isolate min-w-0 lg:col-span-7">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 rounded-lg bg-blueprint [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]"
        />
        <Glow variant="a" className="overflow-visible" />

        <div
          ref={stage}
          aria-hidden
          className="relative mx-auto w-full overflow-hidden"
          style={{ perspective: "1800px", height: Math.round(640 * fit) }}
          onMouseLeave={() => setHovered(null)}
        >
          <div
            className="absolute top-[66%] left-1/2 origin-center"
            style={{
              width: PLANE_W,
              height: PLANE_H,
              transformStyle: "preserve-3d",
              transform: `translate(-50%, -50%) scale(${fit})`,
            }}
          >
            <div
              style={
                {
                  width: PLANE_W,
                  height: PLANE_H,
                  transformStyle: "preserve-3d",
                  transform: "rotateX(58deg) rotateZ(-38deg)",
                } as CSSProperties
              }
            >
              {layers.map((layer, i) => {
                const isSel = selected === i;
                const isRel = related.includes(i);
                const dim = selected !== null && !isSel && !isRel;
                return (
                  <div
                    key={layer.id}
                    onClick={() => select(i)}
                    onMouseEnter={() => setHovered(i)}
                    className={cn(
                      "absolute inset-0 cursor-pointer rounded-md border transition-[transform,opacity,background-color,border-color,box-shadow] duration-700 ease-(--ease-out-quart)",
                      isSel
                        ? "border-highlight/60 bg-peach/55 shadow-[0_40px_60px_-20px_rgb(196_92_67/0.45)]"
                        : "border-graphite/15 bg-warm-white/50 shadow-[0_30px_50px_-25px_rgb(41_44_48/0.35)]",
                      dim ? "opacity-35" : "opacity-100",
                      hovered === i && !isSel && "bg-warm-white/70",
                    )}
                    style={{
                      transform: `translate3d(${isSel ? -26 : 0}px, ${isSel ? 26 : 0}px, ${z(i)}px)`,
                    }}
                  >
                    {/* glass edge highlight + fine inner grid */}
                    <span className="pointer-events-none absolute inset-0 rounded-md shadow-[inset_1px_1px_0_rgb(250_247_242/0.95),inset_-1px_-1px_0_rgb(41_44_48/0.08)]" />
                    <span className="pointer-events-none absolute inset-3 rounded-sm bg-blueprint opacity-40" />
                    <span className="absolute top-3 left-4 flex items-center gap-2">
                      <span
                        className={cn("font-mono text-2xs", isSel || isRel ? "text-highlight-ink" : "text-ink-subtle")}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="eyebrow text-ink">{layer.label}</span>
                    </span>
                    {/* connector end points on this plane */}
                    {connectors
                      .filter((c) => c.ends.includes(i))
                      .map((c) => (
                        <span
                          key={c.key}
                          className="absolute size-2.5 -translate-1/2 rounded-full bg-highlight ring-4 ring-highlight/20"
                          style={{ left: `calc(50% + ${c.offset}px)`, top: "50%" }}
                        />
                      ))}
                  </div>
                );
              })}

              {/* Relationship lines, standing up between planes along z */}
              {connectors.map((c) => (
                <span
                  key={c.key}
                  className="absolute w-[2px] origin-top bg-highlight transition-all duration-700 ease-(--ease-out-quart)"
                  style={{
                    left: `calc(50% + ${c.offset}px - 1px)`,
                    top: "50%",
                    height: z(c.to) - z(c.from),
                    transform: `translateZ(${z(c.from)}px) rotateX(90deg)`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Accessible control */}
        <div role="group" aria-label="Protocol layers" className="mt-4 flex flex-wrap justify-center gap-1.5 sm:gap-2">
          {layers.map((layer, i) => (
            <button
              key={layer.id}
              type="button"
              aria-pressed={selected === i}
              aria-controls="architecture-detail"
              onClick={() => select(i)}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-2xs transition-colors duration-(--duration-base) sm:gap-2 sm:px-3 sm:py-1.5 sm:text-xs",
                selected === i
                  ? "border-highlight bg-highlight text-warm-white"
                  : "border-line-strong bg-canvas/70 text-ink hover:border-ink/40",
              )}
            >
              <span className={cn("font-mono text-2xs", selected === i ? "text-warm-white/80" : "text-ink-subtle")}>
                {String(i + 1).padStart(2, "0")}
              </span>
              {layer.title}
            </button>
          ))}
        </div>
      </div>

      {/* Detail panel */}
      <div className="min-w-0 lg:col-span-5 lg:self-center">
        <div
          id="architecture-detail"
          aria-live="polite"
          className="glass-sheen relative min-h-[22rem] overflow-hidden rounded-lg glass-frosted p-6 sm:p-8"
        >
          <AnimatePresence mode="wait" initial={false}>
            {selected === null ? (
              <motion.div
                key="intro"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: tokens.duration.base }}
                className="flex flex-col gap-4"
              >
                <p className="eyebrow text-ink-muted">Seven layers · one deal</p>
                <p className="font-display text-display-md">Each layer does one job.</p>
                <p className="text-sm leading-relaxed text-ink-muted">
                  Select a layer to bring it forward. The terracotta lines show which layers it works with directly.
                </p>
                <ol className="mt-2 flex flex-col divide-y divide-line text-sm">
                  {layers.map((l, i) => (
                    <li key={l.id} className="flex gap-3 py-2">
                      <span className="w-6 font-mono text-2xs leading-5 text-highlight-ink">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-ink-muted">
                        <span className="text-ink">{l.title}.</span> {l.summary}
                      </span>
                    </li>
                  ))}
                </ol>
              </motion.div>
            ) : (
              <LayerDetail key={layers[selected].id} index={selected} onSelect={select} />
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function LayerDetail({ index, onSelect }: { index: number; onSelect: (i: number) => void }) {
  const layer = layers[index];
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: tokens.duration.base }}
      className="flex flex-col gap-5"
    >
      <div className="flex items-center gap-3">
        <span className="font-mono text-sm text-highlight-ink">{String(index + 1).padStart(2, "0")}</span>
        <span aria-hidden className="h-px w-8 bg-highlight" />
        <span className="eyebrow text-ink-muted">
          Layer {index + 1} of {layers.length}
        </span>
      </div>
      <h3 className="font-display text-display-md">{layer.title}</h3>
      <div className="rounded-md border border-line bg-warm-white/50 px-3 py-2">
        <LayerVisual id={layer.id} />
      </div>
      <p className="text-sm leading-relaxed text-ink-muted">{layer.body}</p>

      <dl className="flex flex-col gap-3 text-sm">
        <div className="flex gap-3">
          <dt className="mt-0.5 shrink-0 text-ink">
            <ShieldCheck className="size-4" aria-label="Protects" />
          </dt>
          <dd>
            <span className="font-medium text-ink">Protects. </span>
            <span className="text-ink-muted">{layer.protects}</span>
          </dd>
        </div>
        <div className="flex gap-3">
          <dt className="mt-0.5 shrink-0 text-ink">
            <Scale className="size-4" aria-label="Relies on" />
          </dt>
          <dd>
            <span className="font-medium text-ink">Relies on. </span>
            <span className="text-ink-muted">{layer.reliesOn}</span>
          </dd>
        </div>
        <div className="flex gap-3">
          <dt className="mt-0.5 shrink-0 text-ink">
            <Clock className="size-4" aria-label="Today" />
          </dt>
          <dd>
            <span className="font-medium text-ink">Today. </span>
            <span className="text-ink-muted">{layer.today}</span>
          </dd>
        </div>
      </dl>

      <div className="border-t border-line pt-4">
        <p className="flex items-center gap-2 eyebrow text-ink-muted">
          <Link2 className="size-3.5" aria-hidden />
          Works directly with
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {layer.connects.map((id) => {
            const i = indexOf(id);
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelect(i)}
                className="group inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs text-ink glass-tinted"
              >
                {layers[i].title}
                <ArrowUpRight
                  className="size-3 transition-transform duration-(--duration-base) group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
