import styles from './MarqueeBar.module.css'

interface MarqueeBarProps {
  text: string
}

const REPEATS = 6

/**
 * Bottom ticker bar. Content is duplicated so the phase-3 CSS loop can
 * translate seamlessly; static (no animation) in this phase.
 */
export function MarqueeBar({ text }: MarqueeBarProps) {
  return (
    <div className={styles.bar} aria-hidden="true">
      <div className={styles.track}>
        {Array.from({ length: REPEATS }, (_, i) => (
          <span className={styles.chunk} key={i}>
            {text}
          </span>
        ))}
      </div>
    </div>
  )
}
