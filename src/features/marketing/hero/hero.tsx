"use client";

import { ArrowDown, ArrowRight, Lock } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { Magnetic } from "@/components/motion/magnetic";
import { Button } from "@/components/ui/button";
import { Display, Eyebrow, Text } from "@/components/ui/typography";
import { FULL_MOTION, gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

import { HeroFallback } from "./hero-fallback";
import { SealedDealDialog } from "./sealed-deal-dialog";
import { createHeroSignals, type HeroSignals } from "./signals";
import { useHeroMode } from "./use-hero-mode";

const HeroScene = dynamic(() => import("./hero-scene"), { ssr: false });

/**
 * Hero — "The Invisible Deal". Chapter 1 of the scroll story: Opportunity.
 */
export function Hero() {
  const mode = useHeroMode();
  const section = useRef<HTMLElement>(null);
  const signals = useRef<HeroSignals>(createHeroSignals());
  const [inView, setInView] = useState(true);
  const [sceneReady, setSceneReady] = useState(false);
  const [sealed, setSealed] = useState(false);
  const [dealOpen, setDealOpen] = useState(false);

  // Pointer → parallax signal (desktop 3D only).
  useEffect(() => {
    if (mode !== "3d") return;
    const onMove = (e: PointerEvent) => {
      signals.current.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      signals.current.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mode]);

  // Stop rendering WebGL when the hero is off screen.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const is3d = mode === "3d";

  // Scroll choreography. The hero is a tall section with a sticky stage
  // (desktop 3D), so the page scrolls normally while the towers close.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(FULL_MOTION, () => {
        if (is3d) {
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: section.current,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
              onUpdate: (self) => {
                signals.current.progress = self.progress;
                setSealed(self.progress > 0.72);
              },
            },
          });
          tl.to("[data-hero-copy]", { opacity: 0, y: -60, duration: 0.22 }, 0)
            .to("[data-hero-caption]", { opacity: 0, duration: 0.12 }, 0)
            .to("[data-hero-side-panels]", { opacity: 0, duration: 0.2 }, 0.3)
            .to({}, { duration: 0.48 }, 0.52); // keep the timeline 1 unit long
          return;
        }
        // Static illustration: the towers close like doors while the drawing
        // is on screen. Front faces meet exactly at the centre (90 units
        // each); depth faces fade so the closed pair reads face-on, as in
        // the 3D scene. The node rises to the seam and becomes the seal.
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: "[data-hero-fallback]", start: "top 75%", end: "bottom 40%", scrub: 0.4 },
          })
          .to("[data-fallback-tower=left]", { x: 90, duration: 0.8 }, 0)
          .to("[data-fallback-tower=right]", { x: -90, duration: 0.8 }, 0)
          .to("[data-fallback-depth]", { opacity: 0, duration: 0.5 }, 0.3)
          .to("[data-fallback-line]", { opacity: 0, duration: 0.5 }, 0)
          .to("[data-fallback-node]", { y: -64, scale: 1.6, transformOrigin: "50% 50%", duration: 0.6 }, 0.3)
          .to("[data-fallback-seam]", { opacity: 1, duration: 0.2 }, 0.8);
      });
      return () => mm.revert();
    },
    { scope: section, dependencies: [is3d], revertOnUpdate: true },
  );

  return (
    <section
      ref={section}
      aria-labelledby="hero-title"
      className={cn("relative isolate bg-canvas", is3d && "h-[240svh]")}
    >
      <div
        className={cn(
          "relative flex flex-col overflow-hidden pt-16",
          is3d ? "sticky top-0 h-svh min-h-[40rem]" : "min-h-svh md:min-h-[max(100svh,46rem)]",
        )}
      >
        {/* Architectural ground: fine grid fading out toward the top */}
        <div
          aria-hidden
          className="absolute inset-0 -z-20 bg-blueprint [mask-image:linear-gradient(to_bottom,transparent_10%,black_75%)]"
        />

        {/* Scene layer */}
        {is3d && (
          <div
            aria-hidden
            className={cn(
              "absolute inset-0 -z-10 transition-opacity duration-1000",
              sceneReady ? "opacity-100" : "opacity-0",
            )}
          >
            <HeroScene signals={signals} active={inView} onReady={() => setSceneReady(true)} />
          </div>
        )}

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-grain opacity-[0.07] mix-blend-multiply"
        />

        {/* Floating information panels, positioned by the scene each frame */}
        {is3d && (
          <div
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-0 z-0 transition-opacity duration-700",
              sceneReady ? "opacity-100" : "opacity-0",
            )}
          >
            <div data-hero-side-panels>
              <FloatingPanel
                ref={(el) => {
                  signals.current.anchors.left = el;
                }}
                party="Buyer agent"
                field="Budget"
              />
              <FloatingPanel
                ref={(el) => {
                  signals.current.anchors.right = el;
                }}
                party="Seller agent"
                field="Floor price"
              />
            </div>
            <div
              ref={(el) => {
                signals.current.anchors.center = el;
              }}
              className="absolute top-0 left-0 will-change-transform"
            >
              <div className="flex animate-[fade-in_0.6s_var(--ease-out-quart)_2.6s_both] items-center gap-2 rounded-sm glass-frosted px-3 py-1.5 text-xs whitespace-nowrap text-ink">
                <span className="relative flex size-1.5">
                  <span className={cn("absolute inset-0 rounded-full bg-highlight", !sealed && "animate-ping")} />
                  <span className="relative size-1.5 rounded-full bg-highlight" />
                </span>
                {sealed ? "Deal sealed · neither limit revealed" : "Checking for a deal both mandates allow"}
              </div>
            </div>
          </div>
        )}

        {/* Click target over the sealed node (3D). Only interactive once sealed. */}
        {is3d && (
          <div className="pointer-events-none absolute inset-0 z-20">
            <div
              ref={(el) => {
                signals.current.anchors.seal = el;
              }}
              className="absolute top-0 left-0 will-change-transform"
            >
              <button
                type="button"
                onClick={() => setDealOpen(true)}
                tabIndex={sealed ? 0 : -1}
                aria-hidden={!sealed}
                className={cn(
                  "group grid size-28 place-items-center rounded-full transition-opacity duration-500",
                  sealed ? "pointer-events-auto cursor-pointer opacity-100" : "opacity-0",
                )}
              >
                <span className="sr-only">Open the sealed deal</span>
                <span
                  aria-hidden
                  className="size-full scale-90 rounded-full border border-highlight/0 transition-[transform,border-color] duration-300 group-hover:scale-100 group-hover:border-highlight/50 group-focus-visible:border-highlight"
                />
              </button>
              <span
                aria-hidden
                className={cn(
                  "pointer-events-none absolute top-full left-1/2 mt-1 -translate-x-1/2 rounded-xs glass-frosted px-2 py-1 text-2xs whitespace-nowrap text-ink transition-opacity duration-500",
                  sealed ? "opacity-100" : "opacity-0",
                )}
              >
                Click to open
              </span>
            </div>
          </div>
        )}

        {/* Copy */}
        <div
          data-hero-copy
          className={cn(
            "relative z-10 container-content flex flex-1 flex-col items-center justify-center pt-10 pb-8 text-center md:pt-0 md:pb-[22vh]",
            sealed && is3d && "pointer-events-none",
          )}
        >
          <Eyebrow withRule className="mb-7">
            Confidential deal infrastructure
          </Eyebrow>
          <Display id="hero-title" size="xl" className="max-w-[14ch] lg:max-w-[16ch] lg:text-display-2xl">
            Business moves forward when trust moves <em className="text-highlight">with&nbsp;it.</em>
          </Display>
          <p className="mt-6 font-display text-display-md text-ink-muted italic">
            But trust shouldn&apos;t require total transparency.
          </p>
          <Text size="lede" tone="muted" className="mt-6 max-w-[38rem]">
            Vouch is building the infrastructure for autonomous agents to negotiate and close business deals without
            exposing confidential commercial information. Agents, mandates and escrow run today; privacy is planned.
          </Text>
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
            <Magnetic>
              <Button asChild size="lg">
                <Link href="#problem">
                  Explore Vouch
                  <ArrowDown aria-hidden />
                </Link>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild size="lg" variant="outline" className="bg-canvas/70">
                <Link href="#protocol">
                  Read the protocol
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
            </Magnetic>
          </div>
        </div>

        {/* Static illustration: mobile, reduced motion, no WebGL */}
        {!is3d && (
          <div className="relative container-content pb-14">
            <HeroFallback className="mx-auto max-w-xl" />
            <p className="mt-4 text-center text-xs text-ink-subtle">
              Two businesses. Two sealed sets of limits. One agreement between them.
            </p>
            <div className="mt-4 flex justify-center">
              <Button variant="outline" size="sm" onClick={() => setDealOpen(true)}>
                <Lock aria-hidden />
                Open the sealed deal
              </Button>
            </div>
          </div>
        )}

        {is3d && (
          <p data-hero-caption className="absolute right-6 bottom-5 z-10 text-2xs tracking-wide text-ink-subtle">
            Illustration of a Vouch negotiation
          </p>
        )}
      </div>
      <SealedDealDialog open={dealOpen} onOpenChange={setDealOpen} />
    </section>
  );
}

function FloatingPanel({
  ref,
  party,
  field,
}: {
  ref: (el: HTMLDivElement | null) => void;
  party: string;
  field: string;
}) {
  return (
    <div ref={ref} className="absolute top-0 left-0 will-change-transform">
      <div className="w-44 animate-[pop-in_0.6s_var(--ease-out-quart)_1.2s_both] rounded-md glass-frosted p-3">
        <p className="eyebrow text-ink-muted">{party}</p>
        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="text-sm text-ink">{field}</span>
          <span className="inline-flex items-center gap-1 rounded-xs bg-accent-soft px-1.5 py-0.5 text-2xs font-medium text-ink">
            <Lock className="size-3" aria-hidden />
            Sealed
          </span>
        </div>
        <div aria-hidden className="mt-2 flex gap-1">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className="h-1.5 flex-1 rounded-full bg-graphite/15" />
          ))}
        </div>
      </div>
    </div>
  );
}
