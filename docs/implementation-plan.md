# Implementation Plan — horizontal-scroll-boilerplate

Structural recreation of the ILY GIRL exhibition site's architecture as a
reusable horizontal-scroll boilerplate. Original placeholder assets
only. See [reference-analysis.md](./reference-analysis.md) for the full analysis.

## Ground rules

- **Stack:** Vite, React, TypeScript, CSS Modules, GSAP + ScrollTrigger,
  semantic HTML, custom components/CSS only.
- **Not used:** Tailwind, shadcn/ui, Next.js, UI kits, Framer Motion. Three.js
  is deferred and only enters later for the finale refraction effect if the
  SVG-filter approximation proves insufficient.
- **Workflow:** small verifiable phases. Each phase ends with build + lint
  passing, a summary of what changed, and manual test steps. **Stop and wait
  for confirmation before the next phase.**
- All media flows from `src/content/site.config.ts` — components never
  hardcode final asset paths.
- Animation code lives in `src/animation/` hooks (GSAP timelines +
  `gsap.context` cleanup), not inside layout components. No React state updates
  per scroll frame.

## Phase 1 — Foundation & static opening/hero (CURRENT)

**Goal:** running Vite app showing the static desktop composition of the
opening (enter) scene and hero scene. No animation.

- Scaffold Vite `react-ts`, ESLint; install `gsap` (unused for now).
- `styles/tokens.css`: color themes, type scale (clamp/vw), z-layer scale,
  spacing, breakpoint custom media notes.
- `styles/global.css`: reset, base typography, focus styles, utilities.
- `content/types.ts` + `content/site.config.ts`: full content model with
  placeholder data for every scene (only opening + hero rendered this phase).
- Placeholder assets: original SVG gradients/shapes in `public/placeholders/`.
- Components (static): `SceneContainer` (fixed viewport + horizontal strip),
  `SceneBackground`, `EnterScene` (light/dark layers, static mask, ENTER
  label), `HeroScene` (layered art + two ticket `PerspectivePanel`s),
  `LayeredImage`, `MediaFrame`, `FloatingAsset`, `SceneHeading`, `SplitText`
  (span-wrapping only), `SiteHeaderRail`, `MarqueeBar` (static), `ScrollProgress`
  (static shell).
- Verify: `npm run build`, `npm run lint`, visual check in browser.

**Done when:** desktop 1280×800 shows the enter composition; hero scene visible
by temporarily offsetting the strip; both docs complete; build+lint clean.

## Phase 2 — Virtual scroll core

- Tall scroll spacer + `ScrollTrigger` pin/scrub translating the strip
  horizontally; `scrub: ~1` for the springy lag.
- Section registry drives `ScrollProgress` fill + current-section state.
- Keyboard (space/arrows/PageDown) works via native scroll for free.
- `gsap.matchMedia()` skeleton: desktop horizontal set vs reduced-motion set.

**Done when:** wheel/keyboard/scrollbar scrubs smoothly through all 8 scene
slots (placeholder blocks for scenes 3–9), progress bar tracks correctly.

## Phase 3 — Scene choreography & ambient motion

- Per-scene enter/exit timelines (headings via `SplitText`, frames rotate/slide
  in) triggered by strip progress.
- `FloatingAsset` parallax pool (depth-based speed + slow rotation).
- `MarqueeBar` infinite loop (CSS keyframes; paused for reduced motion).
- Background color crossfades per scene theme.

**Done when:** scrolling produces staggered reveals and parallax like the
reference's feel, at 60fps (transform/opacity only).

## Phase 4 — Opening experience

- `LoadingOverlay`: progress bar tied to real asset preloading; panel
  scale/fade handoff.
- `EnterScene`: cursor-following blurred-circle mask (CSS mask +
  `gsap.quickTo`), ENTER label follow, click-to-enter master timeline
  dissolving into the hero; scroll locked until entered.
- Reduced-motion / touch fallbacks (plain Enter button; tap reveal).

## Phase 5 — Navigation & overlays

- `FloatingNavigation` pill menu with stagger; menu button in rail.
- Auto-scroll to section (ScrollTo plugin) on selection.
- `Modal` shell (focus trap, `Esc`, backdrop) for info popups.

## Phase 6 — Gallery grid & detail

- `GridScene`: 3-row horizontal project-gallery grid on the graph-paper theme,
  cards staggering in; card click opens detail modal (media, description,
  links) from config.

## Phase 7 — Finale

- White scene: chrome fade-out state, faint line-art placeholder, wordmark
  distortion via SVG `feTurbulence`/`feDisplacementMap` (pointer-reactive).
- Evaluate: only if this falls short, introduce isolated Three.js canvas.
- **Outcome (2026-07-20):** the SVG displacement approximation carries the
  effect convincingly (mirrored wordmark, pointer-eased scale/frequency).
  Three.js will not be introduced.

## Phase 8 — Mobile & accessibility hardening

- < 640px: native vertical scroll layout of the same scenes; mobile media
  variants via `<picture>`; touch affordances.
- Full `prefers-reduced-motion` pass; keyboard walkthrough; landmarks/headings
  audit; Lighthouse.

## Risks / open questions

- Exact "feel" of the spring scroll vs ScrollTrigger scrub — tune `scrub`
  value; fall back to a custom lerp only if needed (kept inside
  `useVirtualScroll`).
- Font substitutes: need a free display face with comparable personality
  (candidates: league-supplied display faces, self-hosted variable font);
  system stack until chosen.
- Whether the goods-grid modal pattern maps 1:1 to flagship projects or the
  ProjectScene pattern (scenes 3–5) serves better for the main 3–4 projects —
  current plan: ProjectScene for flagship projects, GridScene for "more work".
