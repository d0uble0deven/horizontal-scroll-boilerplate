import { useRef } from 'react'
import type { ReactNode } from 'react'
import { useVirtualScroll } from '../../animation/useVirtualScroll.ts'
import styles from './SceneContainer.module.css'

interface SceneContainerProps {
  children: ReactNode
  /** Fired when the centered scene changes (phase-2 section tracking). */
  onSectionChange?: (index: number) => void
}

/**
 * Scene viewport + horizontal strip. On desktop the viewport is pinned by
 * ScrollTrigger while native scroll scrubs the strip through the scenes
 * (see useVirtualScroll); on mobile/reduced-motion it stacks vertically.
 */
export function SceneContainer({
  children,
  onSectionChange,
}: SceneContainerProps) {
  const viewportRef = useRef<HTMLElement>(null)
  const stripRef = useRef<HTMLDivElement>(null)

  useVirtualScroll({ viewportRef, stripRef, onSectionChange })

  return (
    // tabIndex -1 lets App move focus here after the enter dissolve.
    <main
      className={styles.viewport}
      id="scene-viewport"
      ref={viewportRef}
      tabIndex={-1}
    >
      <div className={styles.strip} data-scene-strip ref={stripRef}>
        {children}
      </div>
    </main>
  )
}
