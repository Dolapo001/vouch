# VOUCH — MASTER VISUAL & INTERACTION DESIGN SPECIFICATION

You are building the visual experience for Vouch, a premium confidential business-deal infrastructure platform.

**Visual concept: THE INVISIBLE DEAL**

Vouch enables autonomous agents to negotiate and close business deals without exposing confidential commercial information.

The website must visually communicate **privacy, trust, negotiation, architecture, precision and certainty**.

---

## 1. Brand rules

Use the official Vouch brand palette without modification:

| Colour | Hex |
|---|---|
| Warm white | `#FAF7F2` |
| Burnt terracotta | `#C45C43` |
| Dusty peach | `#E7B6A5` |
| Sand | `#E9E1D7` |
| Graphite | `#292C30` |

- Do not introduce additional brand accent colours.
- Preserve the approved Vouch **convergence symbol** and **lowercase wordmark**.
- Tagline: **Deals built on certainty.**

## 2. Visual design language

Combine three visual disciplines:

- Premium editorial web design.
- Architectural 3D environments.
- Refined spatial glass interfaces.

The website should feel sophisticated, tactile, warm, expressive and technically credible.

Avoid generic SaaS layouts, generic Web3 aesthetics and excessive decoration.

## 3. Glass material system

Implement four distinct material treatments.

**Frosted glass**
- Background blur.
- Warm translucent surfaces.
- Fine borders.
- Subtle depth shadows.

**Clear optical glass**
- Layered transparency.
- Edge reflections.
- Refraction-inspired visual treatment.
- Physical-looking dimensionality.

**Tinted glass**
- Dusty peach tint.
- Soft terracotta reflections.
- Restrained highlights.

**Layered glass**
- Multiple independent translucent planes.
- Different blur depths.
- Overlapping shadows.
- Depth-based motion.

Glass effects must have meaningful backgrounds and visible depth. Do not apply backdrop blur indiscriminately to every card.

## 4. Hero experience

Build an interactive 3D architectural environment.

- Two opposing structures represent two independent businesses.
- A central visual connection represents Vouch.

Include:
- Translucent architectural geometry.
- Subtle terracotta connection lines.
- Floating information panels.
- Controlled lighting and reflections.
- Pointer-reactive parallax.
- Scroll-driven spatial transitions.

The scene must tell a story, not merely decorate the hero.

Use React Three Fiber only where actual 3D adds meaningful value. Avoid unnecessarily complex 3D scenes.

## 5. Scroll storytelling

Build a cinematic sequence:

**Opportunity → Tension → Privacy → Connection → Negotiation → Certainty**

- Use GSAP ScrollTrigger for scroll choreography.
- Use Framer Motion for component transitions and interactions.
- Do not hijack scrolling or force users to wait through animations.

## 6. Interactive visual elements

Implement:
- Floating mandate panels.
- Confidential information overlays.
- Interactive deal lifecycle.
- Clickable protocol architecture layers.
- Animated terracotta connection lines.
- Privacy visibility comparison.
- Interactive Deal Simulator.
- Scrubbable transaction timeline.

All simulated operations must be clearly identified as simulations.

## 7. Micro-interactions

Use:
- Magnetic button movement.
- Smooth hover states.
- Subtle card elevation.
- Glass edge highlights.
- Smooth section transitions.
- Responsive timeline indicators.
- Carefully animated navigation.
- Tactile modal transitions.

Respect reduced-motion preferences.

## 8. Typography and layout

- Oversized editorial headings.
- Readable body text.
- Strong information hierarchy.
- Asymmetrical compositions.
- Generous whitespace.

Do not make every section a grid of rounded cards. Use different compositions across sections to create rhythm.

## 9. Performance

Animations must remain smooth and efficient. Implement:
- Lazy-loaded 3D scenes.
- Optimised textures.
- Limited use of expensive backdrop filters.
- Reduced-motion alternatives.
- Touch-friendly mobile interactions.
- Lightweight mobile fallbacks for 3D.
- Efficient animation cleanup and lifecycle management.

## 10. Design quality control

Every visual element must serve one of three purposes:

1. Explain the Vouch protocol.
2. Establish the Vouch brand.
3. Improve the user's experience.

Remove decorative elements that do not contribute to these goals.

The final result should feel like premium infrastructure designed with the visual attention of Apple, the clarity of Stripe and the precision of Linear, without copying any of their interfaces.

> The objective is not to make Vouch look futuristic. It is to make the future of confidential commerce feel tangible.
