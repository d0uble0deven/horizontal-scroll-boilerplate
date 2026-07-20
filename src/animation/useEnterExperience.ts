import { useCallback, useLayoutEffect, useRef } from 'react'
import type { RefObject } from 'react'
import { gsap } from 'gsap'

/** Fired as the enter dissolve reveals the hero (choreography listens). */
export const ENTERED_EVENT = 'pf:entered'

interface EnterExperienceOptions {
  rootRef: RefObject<HTMLElement | null>
  darkLayerRef: RefObject<HTMLDivElement | null>
  buttonRef: RefObject<HTMLButtonElement | null>
  /** Assets preloaded — entering is allowed. */
  ready: boolean
  /** Unmount callback once the dissolve has finished. */
  onComplete: () => void
}

/** Mirror of the stylesheet's clamp(220px, 24vw, 320px) mask radius. */
const maskRadius = () =>
  Math.min(Math.max(220, window.innerWidth * 0.24), 320)

/**
 * Opening interaction (phase 4): the flashlight mask and ENTER label chase
 * the cursor via gsap.quickTo; clicking anywhere plays the dissolve —
 * mask blooms to cover the viewport, chrome of the keyvisual fades, the
 * hero reveal restarts underneath (ENTERED_EVENT), then React unmounts us.
 *
 * Touch devices and prefers-reduced-motion skip the cursor follow; reduced
 * motion also skips the dissolve (instant handoff).
 */
export function useEnterExperience({
  rootRef,
  darkLayerRef,
  buttonRef,
  ready,
  onComplete,
}: EnterExperienceOptions) {
  const readyRef = useRef(ready)
  readyRef.current = ready
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete
  const enteringRef = useRef(false)

  useLayoutEffect(() => {
    const root = rootRef.current
    const dark = darkLayerRef.current
    const button = buttonRef.current
    if (!root || !dark || !button) return

    const mm = gsap.matchMedia()

    mm.add(
      '(min-width: 640px) and (hover: hover) and (prefers-reduced-motion: no-preference)',
      () => {
        // Numeric starting values so the dissolve can tween the same vars
        // (computed custom properties don't resolve clamp() expressions).
        gsap.set(dark, {
          '--mask-x': `${window.innerWidth * 0.5}px`,
          '--mask-y': `${window.innerHeight * 0.42}px`,
          '--mask-radius': `${maskRadius()}px`,
        })

        const maskX = gsap.quickTo(dark, '--mask-x', {
          duration: 0.45,
          ease: 'power3',
        })
        const maskY = gsap.quickTo(dark, '--mask-y', {
          duration: 0.45,
          ease: 'power3',
        })

        // The ENTER label trails the cursor with an offset from its
        // CSS resting spot.
        const rect = button.getBoundingClientRect()
        const restX = rect.left + rect.width / 2
        const restY = rect.top + rect.height / 2
        const labelX = gsap.quickTo(button, 'x', {
          duration: 0.7,
          ease: 'power3',
        })
        const labelY = gsap.quickTo(button, 'y', {
          duration: 0.7,
          ease: 'power3',
        })

        const onMove = (event: PointerEvent) => {
          if (enteringRef.current) return
          maskX(event.clientX)
          maskY(event.clientY)
          labelX(event.clientX + 90 - restX)
          labelY(event.clientY - 40 - restY)
        }
        window.addEventListener('pointermove', onMove)

        return () => window.removeEventListener('pointermove', onMove)
      },
    )

    return () => mm.revert()
  }, [rootRef, darkLayerRef, buttonRef])

  const requestEnter = useCallback(() => {
    const root = rootRef.current
    const dark = darkLayerRef.current
    const button = buttonRef.current
    if (!readyRef.current || enteringRef.current) return
    enteringRef.current = true

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (reduceMotion || !root || !dark || !button) {
      window.dispatchEvent(new CustomEvent(ENTERED_EVENT))
      onCompleteRef.current()
      return
    }

    // Ensure a numeric radius even when the follow context never ran
    // (touch devices land here with the stylesheet clamp still in place).
    gsap.set(dark, { '--mask-radius': `${maskRadius()}px` })

    const bloom = Math.hypot(window.innerWidth, window.innerHeight)
    gsap
      .timeline({
        defaults: { ease: 'power2.inOut' },
        onComplete: () => onCompleteRef.current(),
      })
      .to(button, { opacity: 0, scale: 0.9, duration: 0.3 }, 0)
      .to(dark, { '--mask-radius': `${bloom}px`, duration: 0.9 }, 0)
      .call(
        () => window.dispatchEvent(new CustomEvent(ENTERED_EVENT)),
        [],
        0.7,
      )
      .to(root, { opacity: 0, duration: 0.7 }, 0.75)
  }, [rootRef, darkLayerRef, buttonRef])

  return { requestEnter }
}
