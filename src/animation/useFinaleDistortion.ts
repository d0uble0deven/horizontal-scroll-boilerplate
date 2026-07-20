import { useLayoutEffect } from 'react'
import type { RefObject } from 'react'
import { gsap } from 'gsap'

/**
 * Pointer-reactive wordmark distortion for the finale (phase 7). This is the
 * no-WebGL approximation of the reference's refraction shader: an SVG
 * feTurbulence + feDisplacementMap filter whose scale and frequency ease
 * toward values derived from the pointer position (calm at center, wilder
 * toward the edges).
 *
 * Touch devices and prefers-reduced-motion keep the static default warp —
 * the stylesheet/markup values never change.
 */
export function useFinaleDistortion(sceneRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const scene = sceneRef.current
    if (!scene) return
    const turbulence = scene.querySelector('[data-finale-noise]')
    const displacement = scene.querySelector('[data-finale-displace]')
    if (!turbulence || !displacement) return

    const mm = gsap.matchMedia()

    mm.add(
      '(min-width: 640px) and (hover: hover) and (prefers-reduced-motion: no-preference)',
      () => {
        const state = { scale: 24, fx: 0.012 }
        const apply = () => {
          displacement.setAttribute('scale', state.scale.toFixed(1))
          turbulence.setAttribute(
            'baseFrequency',
            `${state.fx.toFixed(4)} 0.02`,
          )
        }
        const scaleTo = gsap.quickTo(state, 'scale', {
          duration: 0.6,
          ease: 'power2.out',
          onUpdate: apply,
        })
        const freqTo = gsap.quickTo(state, 'fx', {
          duration: 0.8,
          ease: 'power2.out',
          onUpdate: apply,
        })

        const onMove = (event: PointerEvent) => {
          const nx = event.clientX / window.innerWidth - 0.5
          const ny = event.clientY / window.innerHeight - 0.5
          scaleTo(18 + Math.hypot(nx, ny) * 110)
          freqTo(0.008 + Math.abs(nx) * 0.018)
        }
        window.addEventListener('pointermove', onMove)
        return () => window.removeEventListener('pointermove', onMove)
      },
    )

    return () => mm.revert()
  }, [sceneRef])
}
