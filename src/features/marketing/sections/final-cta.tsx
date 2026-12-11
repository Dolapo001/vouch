import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Magnetic } from "@/components/motion/magnetic";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Display } from "@/components/ui/typography";

/** Closing statement. The connection line returns, complete. */
export function FinalCta() {
  return (
    <section aria-labelledby="final-title" className="relative overflow-hidden bg-canvas">
      <div
        aria-hidden
        className="absolute inset-0 bg-blueprint [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grain opacity-[0.07] mix-blend-multiply" />
      <div className="relative container-content flex flex-col items-center py-28 text-center md:py-40">
        <Reveal className="flex flex-col items-center">
          <div aria-hidden className="mb-12 flex w-full max-w-md items-center">
            <span className="h-10 w-6 border border-line-strong bg-surface" />
            <span className="h-px flex-1 bg-highlight" />
            <span className="size-2 rotate-45 bg-highlight" />
            <span className="h-px flex-1 bg-highlight" />
            <span className="h-10 w-6 border border-line-strong bg-surface" />
          </div>
          <Display as="h2" id="final-title" size="xl" className="max-w-[18ch]">
            The future of business shouldn&apos;t require giving <em className="text-highlight">everything</em> away.
          </Display>
          <div className="mt-12">
            <Magnetic>
              <Button asChild size="lg">
                <Link href="/app/developer">
                  Build with Vouch
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
