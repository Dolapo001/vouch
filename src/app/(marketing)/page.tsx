import { Hero } from "@/features/marketing/hero/hero";
import { Developers } from "@/features/marketing/sections/developers";
import { FinalCta } from "@/features/marketing/sections/final-cta";
import { HowItWorks } from "@/features/marketing/sections/how-it-works";
import { Introducing } from "@/features/marketing/sections/introducing";
import { Problem } from "@/features/marketing/sections/problem";
import { Security } from "@/features/marketing/sections/security";
import { SimulatorTeaser } from "@/features/marketing/sections/simulator-teaser";

/**
 * The Invisible Deal. One story, in order:
 * Opportunity → Tension → Privacy → Connection → Negotiation → Certainty.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Problem />
      <Introducing />
      <HowItWorks />
      <SimulatorTeaser />
      <Security />
      <Developers />
      <FinalCta />
    </>
  );
}
