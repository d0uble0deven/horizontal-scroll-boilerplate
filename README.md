# horizontal-scroll-boilerplate

A config-driven **horizontal-scroll scene system** for React — pinned scrub
scrolling, per-scene reveal choreography, parallax decor, background
crossfades, an opening "enter" experience, and an SVG-distortion finale.
Built with **Vite + React + TypeScript + CSS Modules + GSAP (ScrollTrigger)**.
No Tailwind, no UI kits, no Framer Motion, no Three.js.

The structure and interaction patterns are a recreation inspired by the
[ILY GIRL exhibition site](https://ily-girl.mikapikazo.info/) (built by Keita
Yamada) — **structure only**: all artwork, text, and assets here are original
neutral placeholders.

## Quickstart

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run lint     # oxlint
```

## How it works

- **Everything is content-configured.** All copy, media slots, scene order,
  widths, and themes live in [`src/content/site.config.ts`](src/content/site.config.ts)
  (typed by [`src/content/types.ts`](src/content/types.ts)). Components never
  hardcode media paths. To make this site yours, edit the config and replace
  the SVGs in [`public/placeholders/`](public/placeholders/).
- **The scroll system** ([`src/animation/useVirtualScroll.ts`](src/animation/useVirtualScroll.ts)):
  native vertical scroll drives a ScrollTrigger-pinned viewport whose scene
  strip translates horizontally (`scrub: 1` for the springy lag). Below 640px
  or with `prefers-reduced-motion`, scenes stack vertically with plain
  scrolling.
- **Choreography** ([`src/animation/choreography.ts`](src/animation/choreography.ts)):
  scene reveals, per-item (gallery card) reveals, parallax, and background
  crossfades are driven by data attributes (`data-scene`, `data-reveal`,
  `data-reveal-item`, `data-float`) with trigger positions computed in plain
  scroll space — layout components contain no animation code.
- **The opening** ([`src/animation/useEnterExperience.ts`](src/animation/useEnterExperience.ts)):
  asset preloading with a progress panel, a cursor-following flashlight mask,
  and a click-to-enter dissolve that hands off into the first scene.
- **Overlays**: a staggered pill navigation with section auto-scroll, and a
  focus-trapped modal shell fed by the same content config.

## Scene map

Hero → Manifesto → Project One → Project Two → Gallery grid (wide) →
Colophon → White finale (pointer-reactive SVG displacement wordmark).
Add or reorder scenes via `stripPlan` in the config.

## Accessibility & responsiveness

Semantic landmarks and headings, focus management (inert intro, focus-trapped
modals), full `prefers-reduced-motion` support, keyboard scrolling, and a
single 640px breakpoint with `<picture>` mobile media variants.
Lighthouse (production build): Performance 99 · Accessibility 100 ·
Best Practices 100.

## Docs

- [`docs/reference-analysis.md`](docs/reference-analysis.md) — scene-by-scene
  analysis of the reference site's architecture.
- [`docs/implementation-plan.md`](docs/implementation-plan.md) — the phased
  plan this boilerplate was built against.

## License

[MIT](LICENSE)
