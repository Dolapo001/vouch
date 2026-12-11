# Design system

Live reference: run `npm run dev` and open **/design-system**.
Visual direction: [DESIGN-SPEC.md](DESIGN-SPEC.md).

## Colour

Defined in `src/styles/tokens.css`. Tailwind's default palette is removed, so `bg-blue-500` and similar don't exist: only brand tokens compile.

| Brand token | Hex | Semantic aliases |
|---|---|---|
| `warm-white` | `#FAF7F2` | `canvas`, `surface`, `ink-inverse`, `action-fg` |
| `terracotta` | `#C45C43` | `highlight` |
| `peach` | `#E7B6A5` | (`accent-soft` = peach mixed with warm white) |
| `sand` | `#E9E1D7` | `muted` (`subtle` = sand mixed with warm white) |
| `graphite` | `#292C30` | `ink`, `inverse`, `focus` |

Derived values are `color-mix()` blends of two brand colours, never new hues: `ink-muted`, `ink-subtle`, `line`, `line-strong`, `action`, `action-hover`.

### The accessible action colour

Exact terracotta on warm white is **3.9:1**: fine for large type (≥ 24px, or 19px bold), icons, rules and decorative highlights. It fails WCAG AA for small text.

- `highlight` (exact terracotta): accents, rules, large display words, indicators.
- `action` (terracotta 80% + graphite): filled buttons, small terracotta text, error text. Warm white text on `action` passes AA.

### Status without new colours

| Status | Treatment |
|---|---|
| Draft | Outline, empty circle |
| Pending | Sand, clock |
| Processing | Peach tint, spinner |
| Completed | Graphite, check |
| Failed | Action terracotta, warning triangle |

Every status shows icon and text, so colour is never the only cue.

## Typography

| Role | Family | Token |
|---|---|---|
| Display | Newsreader (variable, optical size) | `font-display` |
| Interface and body | Hanken Grotesk | `font-sans` |
| IDs, hashes, code | Geist Mono | `font-mono` |

Display scale is fluid (`clamp`): `text-display-2xl` (52 → 112px), `-xl`, `-lg`, `-md`. Body: `text-lede`, `text-lg`, `text-base` (16/1.6), `text-sm` (14, the interface default), `text-xs`, `text-2xs`.

Components: `Display`, `Heading`, `Text`, `Eyebrow`, `Mono` in `components/ui/typography.tsx`.

## Shape, elevation, motion

- Radii: `xs` 2, `sm` 4, `md` 6, `lg` 10 px. Restrained on purpose.
- Shadows: `shadow-raised`, `shadow-overlay` (graphite-tinted).
- Durations: `fast` 120ms, `base` 200ms, `slow` 420ms. Easing: `ease-out-quart`, `ease-in-out-quart`.
- JS equivalents in `src/lib/tokens.ts`.

## Glass materials

Utilities in `globals.css`, component `GlassPanel` (`components/ui/glass.tsx`), and `LayeredGlass` (`components/motion/layered-glass.tsx`).

| Material | Utility | Use for |
|---|---|---|
| Frosted | `glass-frosted` | Panels over moving content |
| Frosted lite | `glass-frosted-lite` | Mobile and dense UI (no backdrop-filter) |
| Clear optical | `glass-clear` | Architectural structures, hero geometry |
| Tinted | `glass-tinted` | Confidential overlays |
| Layered | `<LayeredGlass planes=[…]>` | Depth compositions with pointer parallax |
| Console chrome | `glass-chrome` | App top bar, sidebar and mobile drawer: frosted over the scrolling page |
| Console panel | `glass-panel` (+ `glass-sheen`) | App panels and cards: translucent over the `bg-app-wash` backdrop, no blur, pointer rim light |

Rules: only over a background worth seeing through; never on list rows; prefer `frosted-lite` on mobile. In the console the backdrop is `bg-app-wash` (faint peach and sand light, kept under the AA contrast limit). Panels are translucent without blur, so they're cheap enough to repeat. `prefers-reduced-transparency` makes chrome, panels and frosted surfaces solid.

## Components

| Component | File | Notes |
|---|---|---|
| Button | `ui/button.tsx` | `primary`, `secondary`, `outline`, `ghost`, `link`, `danger`; `sm`/`md`/`lg`/`icon`; `loading`; `asChild` for links |
| Field, Input, Textarea | `ui/field.tsx` | Label, hint, error wired for screen readers; works with RHF `register` |
| Select | `ui/select.tsx` | Radix Select |
| Badge, StatusBadge, SimulatedBadge, ConfidentialBadge | `ui/badge.tsx` | `SimulatedBadge` is required on any sample or simulated data |
| Tooltip | `ui/tooltip.tsx` | Supplementary hints only |
| Modal | `ui/modal.tsx` | Radix Dialog, spring entrance, bottom sheet on mobile, `dismissible={false}` while submitting |
| Dropdown | `ui/dropdown.tsx` | Radix DropdownMenu; `destructive` items |
| NavLink, Breadcrumbs | `ui/navigation.tsx` | `aria-current="page"` |
| Card | `ui/card.tsx` | `plain`, `muted`, `inverse`, `accent`; `interactive` lift |
| Tabs | `ui/tabs.tsx` | Animated terracotta indicator, counts |
| Table | `ui/table.tsx` | Semantic table, horizontal scroll, numeric cells |
| EmptyState | `ui/empty-state.tsx` | `inline` or `page` |
| Skeleton, SkeletonRows, LoadingState, Spinner | `ui/loading.tsx`, `ui/spinner.tsx` | Announced to screen readers once |
| Toast | `ui/toast.tsx` | `useToast()`; only report success after it's confirmed |
| GlassPanel | `ui/glass.tsx` | See materials above |
| Reveal, Magnetic, LayeredGlass | `motion/*` | Reduced-motion and touch aware |
| PageHeader | `layout/page-header.tsx` | Title, description, breadcrumbs, actions, meta |
| Logo | `brand/logo.tsx` | Approved brand-kit files: see below |

## Logo

`Logo` (`components/brand/logo.tsx`) renders the approved convergence symbol, lowercase wordmark and terracotta full stop from `public/brand/`. Every usage goes through that component.

| Prop | Values | File |
|---|---|---|
| `variant="lockup"` (default) | `tone="ink"` / `tone="inverse"` | `lockup-color.svg` / `lockup-white.svg` |
| `variant="wordmark"` | `ink` / `inverse` | `wordmark-graphite.svg` / `wordmark-white.svg` |
| `variant="symbol"` | either | `symbol-color.svg` |

Rules from the brand kit (`Vouch Brand Kit/03 Brand guidelines`):
- Full colour on warm white or sand; `inverse` on graphite. Never recolour, rotate, stretch, add glows or place it on busy backgrounds.
- Minimum widths: lockup 120 px, wordmark 80 px, symbol 20 px. Size with a height class (default `h-6`, symbol `h-5`).
- Keep clear space of half the symbol height on every side.

Icons and share images are Next.js metadata files in `src/app/`: `favicon.ico`, `icon.png` (192 px), `apple-icon.png` (180 px, opaque warm white), and `opengraph-image.png` / `twitter-image.png` (brand kit graphic 01, 1200×627) with `.alt.txt` files.

The brand kit itself (`/Vouch Brand Kit/`) is gitignored; the files above are copies. The kit's logo files were traced from the approved reference image: replace them with the original master vectors, keeping the same file names, before public release.
