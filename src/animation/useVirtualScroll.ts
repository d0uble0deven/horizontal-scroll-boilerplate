import { useLayoutEffect, useRef } from 'react'
import type { RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  buildBackgroundCrossfade,
  buildItemReveals,
  buildSceneReveals,
  createParallaxUpdater,
} from './choreography.ts'

gsap.registerPlugin(ScrollTrigger)

// Dev-only escape hatch: headless/embedded browsers throttle rAF, freezing
// time-based animations. Exposing gsap lets tooling tick manually.
if (import.meta.env.DEV) {
  ;(window as unknown as Record<string, unknown>).__gsap = gsap
  ;(window as unknown as Record<string, unknown>).__ScrollTrigger = ScrollTrigger
}

interface VirtualScrollOptions {
  viewportRef: RefObject<HTMLElement | null>
  stripRef: RefObject<HTMLDivElement | null>
  /** Fired only when the centered scene changes — never per frame. */
  onSectionChange?: (index: number) => void
}

/**
 * Virtual scroll core (phase 2).
 *
 * Desktop: the viewport is pinned by ScrollTrigger while native document
 * scroll scrubs the strip horizontally (`scrub: 1` supplies the springy lag
 * the reference builds by hand). Native scroll keeps keyboard/scrollbar
 * support for free.
 *
 * Mobile and prefers-reduced-motion: no pin, no scrub — the strip stacks
 * vertically under `data-layout="vertical"` and the document scrolls
 * normally (full mobile choreography is phase 8).
 *
 * Per-frame values (progress fill, strip x) go straight to the DOM via GSAP;
 * React state is only touched on section boundaries.
 */
export function useVirtualScroll({
  viewportRef,
  stripRef,
  onSectionChange,
}: VirtualScrollOptions) {
  const sectionCallback = useRef(onSectionChange)
  sectionCallback.current = onSectionChange

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    const strip = stripRef.current
    if (!viewport || !strip) return

    const mm = gsap.matchMedia()

    mm.add(
      {
        isDesktop: '(min-width: 640px)',
        // Complement of isDesktop: gsap.matchMedia only invokes the callback
        // when at least one condition matches, so mobile needs its own true
        // condition or the vertical fallback never engages.
        isMobile: '(max-width: 639px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const conditions = (context.conditions ?? {}) as {
          isDesktop?: boolean
          isMobile?: boolean
          reduceMotion?: boolean
        }

        if (!conditions.isDesktop || conditions.reduceMotion) {
          viewport.dataset.layout = 'vertical'
          return () => {
            delete viewport.dataset.layout
          }
        }

        viewport.dataset.layout = 'horizontal'

        const getDistance = () => strip.scrollWidth - window.innerWidth

        const fillEl = document.querySelector('[data-scroll-progress-fill]')
        const setFill = fillEl ? gsap.quickSetter(fillEl, 'scaleX') : null

        // Scene boundaries (strip-local offsets), re-measured on refresh.
        let boundaries: number[] = []
        const measure = () => {
          boundaries = Array.from(
            strip.querySelectorAll<HTMLElement>('[data-scene]'),
          ).map((el) => el.offsetLeft)
        }
        measure()

        let activeIndex = -1
        const updateSection = (x: number) => {
          const center = x + window.innerWidth / 2
          let index = 0
          for (let i = 0; i < boundaries.length; i += 1) {
            if (boundaries[i] <= center) index = i
          }
          if (index !== activeIndex) {
            activeIndex = index
            sectionCallback.current?.(index)
          }
        }
        updateSection(0)

        const applyParallax = createParallaxUpdater(strip, getDistance)

        gsap.to(strip, {
          x: () => -getDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: viewport,
            start: 'top top',
            end: () => `+=${getDistance()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefresh: measure,
            onUpdate: (self) => {
              setFill?.(self.progress)
              applyParallax(self.progress)
              updateSection(self.progress * getDistance())
            },
          },
        })

        // Scroll-space choreography (see choreography.ts).
        const cleanupReveals = buildSceneReveals(strip)
        buildItemReveals(strip)
        const backgroundEl = document.querySelector<HTMLElement>(
          '[data-scene-background]',
        )
        if (backgroundEl) buildBackgroundCrossfade(strip, backgroundEl)

        // Deterministic initial positions regardless of load-event timing.
        ScrollTrigger.refresh()

        return () => {
          cleanupReveals()
          delete viewport.dataset.layout
        }
      },
    )

    return () => mm.revert()
  }, [viewportRef, stripRef])
}
