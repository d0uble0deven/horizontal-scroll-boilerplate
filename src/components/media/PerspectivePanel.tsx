import type { CSSProperties, ReactNode } from 'react'
import styles from './PerspectivePanel.module.css'

interface PerspectivePanelProps {
  rotate: number
  position: { x: string; y: string }
  width?: string
  children: ReactNode
}

/**
 * Absolutely positioned, tilted panel — the ticket/phone composition wrapper.
 * Transforms stay in CSS custom properties so GSAP can drive them later
 * without fighting inline styles.
 */
export function PerspectivePanel({
  rotate,
  position,
  width,
  children,
}: PerspectivePanelProps) {
  const style = {
    '--panel-x': position.x,
    '--panel-y': position.y,
    '--panel-rotate': `${rotate}deg`,
    '--panel-width': width ?? 'auto',
  } as CSSProperties

  return (
    <div className={styles.panel} style={style}>
      {/* Inner wrapper is the animation target so GSAP never fights the
          CSS placement transform on the outer panel. */}
      <div data-reveal="panel">{children}</div>
    </div>
  )
}
