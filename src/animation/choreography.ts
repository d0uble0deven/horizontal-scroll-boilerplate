import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Scene choreography (phase 3). Pure functions called from useVirtualScroll's
 * desktop matchMedia block, so gsap.matchMedia reverts everything they create.
 *
 * Trigger positions are computed numerically in document-scroll space:
 * the master scrub maps strip travel 1:1 to scroll distance (pin starts at
 * scroll 0, linear ease), so a scene whose left edge sits at `offsetLeft`
 * inside the strip crosses viewport position `p` at scroll offset
 * `offsetLeft - viewportWidth * p`. This avoids GSAP's containerAnimation
 * mapping, which cannot resolve our function-based strip tween.
 *
 * Components expose data attributes; they never animate themselves:
 *   [data-scene]              scene section (offset source)
 *   [data-theme-bg]           scene's global background color (token)
 *   [data-split-word]         SplitText word spans (staggered reveal)
 *   [data-reveal="panel"]     tilted panels (settle in)
 *   [data-reveal="label"]     small labels/chips (fade up)
 *   [data-float][data-depth]  decor wrappers (parallax inner element)
 */

/** Resolve `var(--token)` expressions to concrete colors for tweening. */
export function resolveCssColor(value: string): string {
  const match = value.match(/^var\((--[\w-]+)\)$/)
  if (!match) return value
  const resolved = getComputedStyle(document.documentElement)
    .getPropertyValue(match[1])
    .trim()
  return resolved || value
}

/**
 * Per-scene enter/exit reveals, fired at document-scroll offsets.
 * Returns a cleanup for the listeners it registers.
 */
export function buildSceneReveals(strip: HTMLElement): () => void {
  const cleanups: (() => void)[] = []
  strip.querySelectorAll<HTMLElement>('[data-scene]').forEach((scene) => {
    const words = scene.querySelectorAll('[data-split-word]')
    const panels = scene.querySelectorAll('[data-reveal="panel"]')
    const labels = scene.querySelectorAll('[data-reveal="label"]')
    if (!words.length && !panels.length && !labels.length) return

    // Fire when the scene's left edge reaches 75% across the viewport.
    const startAt = () =>
      Math.max(0, Math.round(scene.offsetLeft - window.innerWidth * 0.75))

    const timeline = gsap.timeline({
      scrollTrigger: {
        start: startAt,
        end: () => startAt() + 1,
        toggleActions: 'play none none reverse',
        invalidateOnRefresh: true,
      },
      defaults: { ease: 'power3.out', duration: 0.8 },
    })

    if (labels.length) timeline.from(labels, { opacity: 0, y: 24 }, 0)
    if (words.length) {
      timeline.from(words, { opacity: 0, yPercent: 60, stagger: 0.06 }, 0.05)
    }
    if (panels.length) {
      timeline.from(
        panels,
        { opacity: 0, y: 60, rotation: 4, stagger: 0.15 },
        0.2,
      )
    }

    // A scene already inside its zone at setup (the hero at scroll 0) gets
    // no enter transition from toggleActions — start it explicitly, and
    // replay it when the enter dissolve reveals it for real.
    if (window.scrollY >= startAt()) {
      timeline.play()
      const replay = () => timeline.restart()
      window.addEventListener('pf:entered', replay)
      cleanups.push(() => window.removeEventListener('pf:entered', replay))
    }
  })
  return () => cleanups.forEach((fn) => fn())
}

/**
 * Fine-grained item reveals inside wide scenes ([data-reveal-item], e.g.
 * gallery cards). Each item fires when its own left edge crosses 88% of the
 * viewport; [data-reveal-delay] staggers items sharing a column. Offsets are
 * measured as rect deltas against the strip, which cancels the strip's
 * current transform.
 */
export function buildItemReveals(strip: HTMLElement) {
  strip.querySelectorAll<HTMLElement>('[data-reveal-item]').forEach((item) => {
    const delay = Number(item.dataset.revealDelay ?? 0)
    const startAt = () => {
      const stripLeft =
        item.getBoundingClientRect().left -
        strip.getBoundingClientRect().left
      return Math.max(0, Math.round(stripLeft - window.innerWidth * 0.88))
    }

    gsap
      .timeline({
        scrollTrigger: {
          start: startAt,
          end: () => startAt() + 1,
          toggleActions: 'play none none reverse',
          invalidateOnRefresh: true,
        },
      })
      .from(item, {
        autoAlpha: 0,
        y: 44,
        scale: 0.94,
        duration: 0.6,
        ease: 'power3.out',
        delay,
      })
  })
}

/**
 * Depth-based drift for decor objects, driven from the master scrub's
 * onUpdate (no extra ScrollTriggers, one write path per frame). The wrapper
 * owns static placement; only the inner element is written to.
 */
export function createParallaxUpdater(
  strip: HTMLElement,
  getDistance: () => number,
): (progress: number) => void {
  const setters = Array.from(
    strip.querySelectorAll<HTMLElement>('[data-float]'),
  ).flatMap((wrapper) => {
    const inner = wrapper.firstElementChild
    if (!inner) return []
    const depth = Number(wrapper.dataset.depth ?? 0.5)
    return [
      {
        depth,
        setX: gsap.quickSetter(inner, 'x', 'px'),
        setRotation: gsap.quickSetter(inner, 'rotation', 'deg'),
      },
    ]
  })

  return (progress: number) => {
    const distance = getDistance()
    for (const { depth, setX, setRotation } of setters) {
      setX(progress * distance * depth * 0.35)
      setRotation(progress * depth * 40)
    }
  }
}

/** Crossfade the global background as each scene crosses viewport center. */
export function buildBackgroundCrossfade(
  strip: HTMLElement,
  backgroundEl: HTMLElement,
) {
  strip.querySelectorAll<HTMLElement>('[data-scene]').forEach((scene) => {
    const raw = scene.dataset.themeBg
    if (!raw) return
    const color = resolveCssColor(raw)
    const center = () => window.innerWidth * 0.5

    ScrollTrigger.create({
      start: () => Math.max(0, Math.round(scene.offsetLeft - center())),
      end: () =>
        Math.max(1, Math.round(scene.offsetLeft + scene.offsetWidth - center())),
      invalidateOnRefresh: true,
      onToggle: (self) => {
        if (self.isActive) {
          gsap.to(backgroundEl, {
            backgroundColor: color,
            duration: 0.6,
            ease: 'power1.inOut',
            overwrite: 'auto',
          })
        }
      },
    })
  })
}
