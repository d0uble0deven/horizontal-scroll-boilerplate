import { gsap } from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

gsap.registerPlugin(ScrollToPlugin)

/**
 * Auto-scroll to a scene by id (phase 5). In the pinned horizontal layout a
 * scene's strip-local offsetLeft maps 1:1 to document scroll (linear scrub,
 * pin starts at 0), so we tween window scroll to that offset. The vertical
 * fallback layout just scrolls the section into view.
 */
export function scrollToScene(id: string) {
  const scene = document.querySelector<HTMLElement>(`[data-scene="${id}"]`)
  if (!scene) return

  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches
  const viewport = document.getElementById('scene-viewport')

  if (viewport?.dataset.layout !== 'horizontal') {
    scene.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    })
    return
  }

  const strip = scene.parentElement
  const distance = strip
    ? strip.scrollWidth - window.innerWidth
    : scene.offsetLeft
  const y = Math.min(scene.offsetLeft, Math.max(0, distance))

  if (reduceMotion) {
    window.scrollTo(0, y)
    return
  }
  gsap.to(window, {
    scrollTo: y,
    duration: 1.1,
    ease: 'power2.inOut',
    overwrite: 'auto',
  })
}
