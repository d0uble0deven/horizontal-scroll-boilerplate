import type { RefObject } from 'react'
import type { SiteMeta } from '../../content/types.ts'
import styles from './SiteHeaderRail.module.css'

interface SiteHeaderRailProps {
  meta: SiteMeta
  menuOpen: boolean
  onToggleMenu: () => void
  menuButtonRef: RefObject<HTMLButtonElement | null>
}

/**
 * Fixed left rail: menu button (toggles the floating navigation), vertical
 * wordmark, language pills (language wiring is a later phase).
 */
export function SiteHeaderRail({
  meta,
  menuOpen,
  onToggleMenu,
  menuButtonRef,
}: SiteHeaderRailProps) {
  return (
    <header className={styles.rail}>
      <button
        type="button"
        className={styles.menuButton}
        aria-haspopup="menu"
        aria-expanded={menuOpen}
        aria-controls="floating-nav"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        onClick={onToggleMenu}
        ref={menuButtonRef}
      >
        <span className={styles.menuDot} />
        <span className={styles.menuDot} />
        <span className={styles.menuDot} />
      </button>

      <p className={styles.wordmark}>
        <span className={styles.wordmarkMain}>{meta.wordmark}</span>
        <span className={styles.wordmarkSub}>{meta.subtitle}</span>
      </p>

      {/* Language switching ships with real localized content; the pills
          are disabled until then so keyboard users aren't misled. */}
      <div className={styles.langGroup} role="group" aria-label="Language">
        <button
          type="button"
          className={styles.langPill}
          aria-pressed="true"
          disabled
        >
          EN
        </button>
        <button
          type="button"
          className={styles.langPill}
          aria-pressed="false"
          disabled
        >
          JP
        </button>
      </div>
    </header>
  )
}
