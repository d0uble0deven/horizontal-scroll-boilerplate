import { useLayoutEffect } from 'react'
import type { RefObject } from 'react'
import { gsap } from 'gsap'

/**
 * Staggers the floating-nav pills in from the rail on open, and back out on
 * close (phase 5). Under prefers-reduced-motion this does nothing — the
 * stylesheet toggles visibility instantly from [data-open].
 */
export function useMenuStagger(
  listRef: RefObject<HTMLElement | null>,
  open: boolean,
) {
  useLayoutEffect(() => {
    const list = listRef.current
    if (!list) return
    const items = list.querySelectorAll('[data-nav-item]')
    if (!items.length) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    if (open) {
      // Visible synchronously so the open-focus effect can land on the
      // first pill before GSAP's first tick.
      gsap.set(items, { visibility: 'visible' })
      gsap.to(items, {
        autoAlpha: 1,
        x: 0,
        duration: 0.4,
        ease: 'power3.out',
        stagger: 0.055,
        overwrite: true,
      })
    } else {
      gsap.to(items, {
        autoAlpha: 0,
        x: -22,
        duration: 0.25,
        ease: 'power2.in',
        stagger: { each: 0.03, from: 'end' },
        overwrite: true,
      })
    }
  }, [open, listRef])
}
