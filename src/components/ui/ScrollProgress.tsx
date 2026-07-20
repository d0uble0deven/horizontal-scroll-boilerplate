import styles from './ScrollProgress.module.css'

interface ScrollProgressProps {
  /** Zero-based index of the active scene. */
  current: number
  total: number
}

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * Top-right scroll indicator: scene counter + thin track + arrow. The fill
 * is scrubbed directly by useVirtualScroll via [data-scroll-progress-fill]
 * (no React state per scroll frame).
 */
export function ScrollProgress({ current, total }: ScrollProgressProps) {
  return (
    <div className={styles.wrap} aria-hidden="true">
      <span className={styles.counter}>
        {pad(current + 1)} / {pad(total)}
      </span>
      <div className={styles.track}>
        <div className={styles.fill} data-scroll-progress-fill />
      </div>
      <span className={styles.arrow}>→</span>
    </div>
  )
}
