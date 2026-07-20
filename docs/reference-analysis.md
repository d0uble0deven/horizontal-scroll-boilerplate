# Reference Analysis — ily-girl.mikapikazo.info

> Structural and interaction analysis of the Mika Pikazo "ILY GIRL" exhibition site
> (built by Keita Yamada). This document describes **structure, choreography, and
> technique only**. We do not copy artwork, branding, text, fonts, or source code.
> All findings below were observed live in a browser (desktop 1280×720 and mobile
> 375×812) plus inspection of the public DOM/CSS/JS.

---

## 1. High-level architecture (as observed)

The single most important structural fact: **nothing on the page scrolls natively.**
`document.body` scroll height is 0. Every top-level element is `position: fixed`,
and the site drives a **custom virtual scroll** (wheel / touch-drag / keyboard)
with spring physics (`targetScroll`, `scroll`, `velocity`, `acceleration`, spring
constant `k`, lerped each frame). On desktop the scroll value translates a
**horizontal strip of scenes** (~11,835px of virtual travel across 8 sections);
on mobile (< 640px) the same content re-flows into a **vertical** scroll.

Observed top-level fixed layers (bottom → top):

| z | Element | Role |
|---|---------|------|
| 1 | `#Background` | Scene background: color crossfades per section + a WebGL canvas (Three.js) |
| 2 | `main#Wrapper` | The scene strip — all 8 sections, translated by virtual scroll |
| 3 | `#Navigation` | Floating menu (pill-shaped links, staggered in/out) |
| 4 | `#SiteHeader` | Left rail: menu button, vertical logo, JP/EN language toggle |
| 5 | `#ILY` | Bottom marquee bar ("I LOVE YOU GIRL" pixel-font ticker) |
| 5 | `#ScrollBar` | Custom scroll progress indicator, top-right |
| 6 | `#Popup` | Info article modal (hidden until opened) |
| 6 | `#GoodsDetail` | Product detail modal (hidden until opened) |
| 10 | `#Keyvisual` | Opening "Enter" experience (removed after entering) |
| 100 | `#Loading` | Loading overlay (black inset panel + logo + progress bar) |

State is managed by a small global store (the original uses Alpine.js) with flags
like `isKvVisible`, `isEntering`, `isMenuOpen`, `isHorizontal`, `isWhiteVisible`,
`lang`, plus a scroll object and an IntersectionObserver-style section tracker.
In our React recreation this becomes React state/context + GSAP.

**Tech stack observed:** vanilla JS + Alpine.js store, GSAP + ScrollTrigger
(bundled in vendor.js), Three.js (WebGL canvas), Typekit fonts, one stylesheet
with a single 640px breakpoint. No framework, no smooth-scroll library — the
scroll physics are hand-rolled.

---

## 2. The experience as a sequence of scenes

### Scene 0 — Loading
- Full viewport is covered by the colorful "collage" artwork; centered on top is a
  large **black inset rectangle** (~40px margin) containing the logo, subtitle,
  and a thin outlined **progress bar** that fills as assets preload.
- As loading completes the black panel subtly **scales down (~0.9)** and fades,
  handing off to the keyvisual.

### Scene 1 — Keyvisual / "Enter" (the opening interaction)
- Two stacked full-viewport layers, both `object-fit: cover`:
  - **Layer 1 (light):** bright collage artwork + the concept statement text.
  - **Layer 2 (dark):** a dark variant of the artwork containing the logo,
    revealed only through a **~360px blurred-circle mask that follows the
    cursor** — a "flashlight" effect (`mask-image: url(blur-circle); mask-position`
    updated on pointer move with easing).
- The **ENTER label floats near the cursor** (translated with a lerped offset).
- Clicking anywhere calls `enter()`: the keyvisual fades, the loading panel
  scales/fades away, and the virtual scroll unlocks. The enter transition
  cross-dissolves into the hero scene over ~2–3s.
- On mobile the same composition exists with smaller `-s` image variants; there
  is no cursor, so the reveal is tap/position based.

### Scene 2 — Hero (dates / key art)
- Full-bleed layered key artwork. Foreground: two **ticket-shaped panels**
  (rounded rect with perforation notch), slightly **rotated/tilted**, holding
  exhibition dates. One ticket links out ("View Detail →") and includes a
  thumbnail image.
- Persistent chrome is now visible:
  - **Left rail** (fixed): menu button (⋮ in a circle), vertical wordmark,
    JP/EN pill toggles.
  - **Top-right:** thin progress track + arrow that fills with scroll progress.
  - **Bottom:** infinite **marquee ticker** in a pixel/bitmap font.
- Dozens of **floating decorative objects** (stickers, toys, charms — transparent
  WebP/PNGs) drift across all scenes with **parallax at different speeds** and
  slow rotation; they persist between scenes rather than belonging to one.

### Scene 3 — Title / concept ("ILY GIRL")
- **Oversized display type** (2 stacked lines, ~30vh tall, hot pink, quirky
  display face) overlapping a **tilted media frame** with character art.
- Right column: the concept statement (short poetic lines).
- Background artwork continues from the hero, darkened.

### Scene 4 — About
- Same pattern, new accent color (lime green): huge "About" heading, a
  **phone-shaped media frame** (rounded rect, rotated ~-15°, glowing edge)
  containing art, and a long-form statement in a single text column.

### Scene 5 — Profile ("Mika Pikazo")
- Huge blue two-line offset heading, another phone-shaped frame, **two columns**
  of bio text, social link with icon.

### Scene 6 — Info (Access / Contact / Info)
- Multi-column editorial layout: "Access & Open Hours" (venue name huge, dates,
  hours, directions list, two underlined external links), "Contact" (email,
  social), "Info" (list of underlined items that each open the **Popup modal**
  with an article).
- Around here the global background begins crossfading from near-black to
  **royal blue**.

### Scene 7 — Goods (the wide one, ~2,900px)
- Background becomes bright royal blue with a **graph-paper grid**.
- A **3-row product-card grid** flows horizontally through the viewport. Cards
  (textured light background, product photo) **stagger in** as they enter.
- Clicking a card opens the **GoodsDetail modal**: centered large card with
  image gallery, specs list, price, description, external purchase links.

### Scene 8 — Credit
- Continues the blue theme: oversized "Credit" heading, multi-column list of
  roles/names (many are links), section dividers rendered as **outlined pill
  labels** ("Exhibition").

### Scene 9 — White finale
- All chrome (header rail, nav, marquee, scrollbar) **fades out**
  (`isWhiteVisible` state).
- The scene is nearly all white with faint line-art artwork, and the logo
  rendered through a **WebGL refraction/distortion shader** (mirror-flipped,
  warped like viewed through rippled glass; reacts to pointer). This is the
  Three.js canvas (`.white_canvas`, 1440×1440).

### Overlays (any time after enter)
- **Menu:** pill-shaped translucent nav buttons stagger in from the left rail
  (ILY GIRL / About / Mika Pikazo / Info / Goods / Credit); selecting one
  auto-scrolls the virtual scroll to that section.
- **Popup** and **GoodsDetail** modals: tinted backdrop + centered panel,
  fade/scale in, lock scroll while open.
- **JP/EN toggle** swaps all copy (both languages are in the DOM; a class/state
  controls visibility).

---

## 3. Positioning inventory

- **Fixed:** literally every top-level layer (see table in §1). The chrome
  (header rail, nav, marquee, scrollbar) is classic fixed UI.
- **Sticky:** none. Nothing uses `position: sticky`.
- **Pinned:** the entire `main` is permanently "pinned"; scenes don't pin
  individually. The pinning illusion comes from the fixed wrapper + translated
  inner strip (equivalent to a full-page GSAP ScrollTrigger `pin` + `scrub`).
- **Absolute:** everything inside scenes — headings, media frames, floating
  objects, text blocks are absolutely positioned compositions sized in
  viewport-relative units.
- **Normally scrolling:** nothing on desktop. (SEO/no-JS fallback: the raw
  document contains all content in semantic order — regions, headings, lists —
  which is also what screen readers get.)

## 4. What can be recreated with plain CSS

- Layered full-viewport compositions (`position: fixed/absolute`, `inset: 0`,
  `object-fit: cover`).
- The **flashlight mask** (`mask-image` radial-gradient or blurred-circle PNG +
  `mask-position`) — position updates need JS, but the masking itself is CSS.
- Tilted tickets/phone frames: `transform: rotate(...)`, `border-radius`,
  `box-shadow`/`filter: drop-shadow` glow.
- Oversized display typography (`clamp()` + `vw` sizing), vertical wordmark
  (`writing-mode: vertical-rl`).
- The marquee ticker (duplicated content + CSS `@keyframes` translate loop).
- Graph-grid background (`repeating-linear-gradient`), per-scene background
  **color** themes (CSS custom properties; crossfade driven by scroll).
- Pill nav buttons, JP/EN toggle, custom scrollbar track/thumb visuals.
- Modal layout and backdrop blur/tint.
- Hover-only affordances via `@media (hover: hover)`.

## 5. What needs GSAP (+ ScrollTrigger)

- **The virtual scroll itself** — in our build: native page scroll of a tall
  spacer + `ScrollTrigger.scrub` + horizontal `x` translation of the strip
  (with `pin`). This replaces the hand-rolled spring physics while producing
  the same feel (`scrub: <n>` gives the lag/ease).
- Scroll-linked **parallax** of floating objects (different speeds/rotations).
- **Scene enter/exit choreography**: headings sliding in, media frames rotating
  into place, goods cards staggering in — `gsap.timeline` per scene, triggered
  by scroll progress.
- **Enter sequence**: loading panel scale/fade → keyvisual dissolve → hero
  reveal (a master timeline).
- **Menu stagger**, modal open/close, background color crossfades
  (`gsap.to` on CSS variables or `backgroundColor`).
- Auto-scroll to section on nav click (`gsap.to(scrollY)` / `scrollTo` plugin).
- Cursor-follow easing for the ENTER label and mask position (`gsap.quickTo`).
- `gsap.matchMedia()` for the desktop-horizontal vs mobile-vertical split and
  for `prefers-reduced-motion` variants (the original site ignores reduced
  motion — we will not).

## 6. What may eventually justify Canvas/WebGL (deferred)

- The **white-finale refraction shader** (logo distorted as through rippled
  glass, pointer-reactive). CSS filters can't reproduce per-pixel refraction;
  this is the one effect that justifies Three.js later. Initial replica: a
  static SVG/CSS approximation (blur + displacement via SVG `feTurbulence` +
  `feDisplacementMap` gets surprisingly close and stays in the "no Three.js"
  constraint).
- Optional later: WebGL image transitions on media frames. Not required.

## 7. Proposed component architecture

```
src/
  content/            # centralized content & asset config (see §8)
    types.ts
    site.config.ts
  styles/
    tokens.css        # design tokens (colors, type scale, z-layers, spacing)
    global.css        # reset, base, fonts, utilities
  animation/          # all GSAP logic, separate from layout components
    useSceneTimeline.ts
    useVirtualScroll.ts     (phase 2)
    useCursorFollow.ts      (phase 3)
    reducedMotion.ts
  components/
    app/
      App.tsx
      SceneContainer.tsx     # fixed viewport + horizontal strip; owns scroll math later
      SceneBackground.tsx    # per-scene theme color layer + future canvas slot
    scenes/
      LoadingOverlay.tsx     # scene 0 (static in phase 1)
      EnterScene.tsx         # scene 1: light/dark layers + mask + ENTER
      HeroScene.tsx          # scene 2: key art + ticket panels
      TitleScene.tsx         # scene 3 pattern (oversized type + frame + text)
      ProjectScene.tsx       # reusable: one flagship project per scene
      GridScene.tsx          # goods-grid pattern → project gallery
      CreditScene.tsx
      FinaleScene.tsx
    ui/
      SiteHeaderRail.tsx     # left rail: menu btn, vertical wordmark, toggles
      FloatingNavigation.tsx # pill menu
      ScrollProgress.tsx     # top-right track/thumb
      MarqueeBar.tsx         # bottom ticker
      Modal.tsx              # popup/detail shell
    media/
      LayeredImage.tsx       # stack of cover-fit layers
      MediaFrame.tsx         # labeled placeholder frame (ticket/phone/card kinds)
      PerspectivePanel.tsx   # rotated/tilted panel wrapper
      FloatingAsset.tsx      # one parallax decorative object
      SceneHeading.tsx       # oversized display type (accepts accent color)
      SplitText.tsx          # wraps words/chars in spans for later animation
```

Principles:
- Layout components render **static structure**; animation hooks attach GSAP
  timelines to refs (`gsap.context` for cleanup, no React state per frame).
- Every media slot renders from **config**, never a hardcoded path.
- Scenes are registered in an array — adding a project is a config
  edit, not a component edit.

## 8. Content & asset configuration model

```ts
// content/types.ts (sketch)
export interface MediaAsset {
  src: string;            // desktop asset
  mobileSrc?: string;     // mobile variant (reference uses `-s` suffixed files)
  alt: string;
  kind: 'image' | 'video';
}
export interface LayerAsset extends MediaAsset {
  depth: number;          // parallax speed factor
  position: { x: string; y: string };  // percentage-based placement
  rotate?: number;
  width: string;
}
export interface SceneTheme {
  background: string;     // per-scene bg color token
  accent: string;         // heading color
  text: string;
}
export interface ProjectContent {
  id: string;
  title: string;
  headingLines: string[]; // oversized type, line by line
  description: string[];
  media: MediaAsset[];    // screenshots / video
  frame: 'ticket' | 'phone' | 'card';
  links?: { label: string; href: string }[];
  theme: SceneTheme;
}
export interface SiteContent {
  meta: { title: string; wordmark: string; subtitle: string };
  enter: { lightLayer: MediaAsset; darkLayer: MediaAsset; statement: string[] };
  hero: { background: LayerAsset[]; tickets: {...}[] };
  projects: ProjectContent[];
  gallery: { items: GalleryItem[] };   // grid scene
  credits: CreditGroup[];
  floatingAssets: LayerAsset[];        // shared decorative pool
  marqueeText: string;
}
```

All placeholder art lives in `public/placeholders/` (generated SVG gradients,
geometric shapes, labeled frames). Swapping in real media later =
editing `site.config.ts` only.

## 9. Responsive strategy

- **One breakpoint at 640px**, like the reference; plus `@media (hover: hover)`
  guards for cursor-dependent effects and `@media (prefers-reduced-motion)`.
- Desktop (≥ 640px): fixed viewport + **horizontal** scene strip driven by
  vertical scroll (pin + scrub).
- Mobile (< 640px): the same scenes re-flow as normal **vertical** flow (the
  reference keeps virtual scroll vertically; we can use native scroll +
  ScrollTriggers — simpler and more accessible).
- `gsap.matchMedia()` creates/destroys the correct animation set on resize.
- Media slots pick `mobileSrc` via `<picture>`/`srcset`, mirroring the
  reference's `-s` variants.
- Type scale: `clamp()` with vw-based midpoints; compositions use % and vh/vw
  offsets so scenes scale continuously between breakpoints.
- Reduced motion: no auto-playing marquee, no parallax drift, scenes render at
  final resting state with simple opacity fades; Enter becomes a plain button.

## 10. Incremental implementation plan

See [implementation-plan.md](./implementation-plan.md). Summary of phases:

1. **Foundation (this phase):** Vite + React + TS scaffold, tokens, global CSS,
   content model, placeholder asset components, static desktop opening + hero
   scenes. **No animation.**
2. Virtual scroll core: pin + horizontal scrub, scroll progress UI, section
   tracking.
3. Scene choreography: per-scene timelines, parallax floating assets, marquee.
4. Opening experience: loading → flashlight mask → enter transition.
5. Navigation & overlays: floating menu, auto-scroll, modals.
6. Grid scene (project gallery) + detail modal.
7. Finale scene (SVG displacement approximation; Three.js only if needed).
8. Mobile vertical variant + reduced-motion pass + a11y/QA.
