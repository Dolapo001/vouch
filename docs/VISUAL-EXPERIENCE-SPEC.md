# Vouch — Website Visual Experience Specification

**The Invisible Deal**

Visual direction: Architectural glass · Editorial minimalism · Spatial interaction · Expressive motion

Companion to [DESIGN-SPEC.md](DESIGN-SPEC.md). Where the two overlap, this document is the more specific for the marketing website.

---

## 1. The glass material system

This is one of the most important parts of the identity. Not ordinary glassmorphism (adding `backdrop-filter: blur()` to every card). Several distinct glass materials:

### A. Frosted glass
Used for floating navigation, information overlays and confidential information panels.
- Soft blur.
- Subtle warm-white translucency.
- Delicate borders.
- Background layers visible through the material.

### B. Clear optical glass
Used for hero structures, architectural diagrams and major visual elements.
- Refraction-like highlights.
- Subtle edge reflections.
- Layered transparency.
- Depth and dimensionality.

### C. Tinted glass
Used for important interactions and highlighted protocol stages.
- Dusty peach tint.
- Controlled terracotta reflections.
- Soft light transmission.
- No aggressive gradients.

### D. Layered glass
Used for complex protocol visualisations.
- Multiple glass planes.
- Different blur depths.
- Overlapping shadows.
- Independent movement between layers.

**The rule:** glass must always have something interesting behind it: lighting, structures, shadows, depth or moving elements. Never put a glass panel over a flat background just for decoration.

## 2. The hero needs a 3D architectural experience

An actual spatial environment:
- A translucent structure on the left representing the buyer.
- Another on the right representing the seller.
- A central space representing Vouch.
- A terracotta connection line travelling between them.
- Small floating information panels representing mandates and confidential terms.

As visitors interact with the page, the environment responds subtly:
- Mouse movement creates subtle parallax.
- Structures shift at different depths.
- Glass catches changing light.
- The central connection line responds to scroll.
- Scrolling brings the two structures closer together.

The 3D scene must be meaningful, not an unrelated decorative object.

## 3. Spatial UI and floating elements

Certain elements appear to float in physical space:
- Floating mandate cards.
- Confidential computation indicators.
- Deal status panels.
- Transaction timeline.
- Small protocol labels.
- Floating connection nodes.
- Interactive architecture layers.

They have different depths, shadows and transparency levels. For example, during the hero animation a mandate panel floats beside the buyer structure while the seller has a separate panel. Contents stay abstract enough not to expose real commercial information.

## 4. Scroll-driven cinematic storytelling

Each section should transition naturally into the next.

| # | Stage | What happens | Reference |
|---|---|---|---|
| 1 | Opportunity | Two businesses appear on opposite sides. | profrjstarr.com |
| 2 | Tension | Confidential information appears and becomes obscured behind glass. | sammlung-essl.at |
| 3 | Connection | The terracotta connection draws between the two parties. | flovio.fi |
| 4 | Negotiation | Mandates, confidential computation and agreement stages appear. | brickato.com |
| 5 | Certainty | The separated structures converge into one coherent system. | londonglassblowing.co.uk |

Use GSAP ScrollTrigger. The visitor stays in control: no forced intro, no scroll hijacking, no long animation blocking access to the rest of the site.

## 5. Micro-interactions

| Element | Interaction |
|---|---|
| Navigation | Floating translucent bar with smooth active indicator |
| Buttons | Subtle magnetic movement and tactile press |
| Cards | Slight lift and light response on hover |
| Glass panels | Border highlights shift with pointer |
| Links | Smooth underline or directional movement |
| Architecture nodes | Expand into explanatory panels |
| Timeline | Active stage animates into view |
| Modal | Layered glass transition |
| Cursor | Subtle response in selected hero regions |

Don't animate everything. Interactions should feel responsive, not noisy.

## 6. Interactive architecture visualisation (signature element)

An exploded architecture visualisation where each protocol component sits on its own layer:

1. Agent identity.
2. Mandates and permissions.
3. Confidential negotiation.
4. Agreement verification.
5. Private escrow.
6. Selective auditability.

Visitors can hover or click each layer. When selected:
- The layer moves forward.
- The others recede slightly.
- An information panel appears.
- A connection line identifies its relationship to the other components.

This replaces a standard six-card feature section.

## 7. Visual details throughout

- **Architectural shadows**: natural-looking shadows for physical depth.
- **Glass edge reflections**: subtle highlights along glass boundaries.
- **Technical grid**: very subtle grids for technical sections and diagrams.
- **Terracotta connection lines**: a recurring motif connecting independent elements.
- Fine grain texture, used sparingly.
- Oversized editorial typography.
- Thin dividers.
- Small uppercase technical labels.
- Large negative spaces.
- Layered transitions between section backgrounds.
- Carefully composed asymmetric layouts.

## 8. Where each visual effect belongs

The whole website must not look like a glass experiment.

| Section | Visual treatment |
|---|---|
| Hero | 3D glass architecture |
| Navigation | Frosted glass |
| Problem | Editorial typography + privacy layers |
| Vouch reveal | Spatial glass + terracotta connection |
| How it works | Layered interactive architecture |
| Deal Simulator | Floating operational panels |
| Security | Structured technical diagrams |
| Developer section | Clean code panels + subtle glass |
| CTA | Strong typography + converging visual |
| Footer | Minimal, flat and clean |

### Balance

- **70% editorial**: typography, whitespace, layout.
- **20% spatial glass**: depth, materials, layered panels.
- **10% expressive motion.**
