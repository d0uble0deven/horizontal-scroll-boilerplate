import { useEffect, useRef, useState } from 'react'
import type { SiteMeta } from '../../content/types.ts'
import styles from './LoadingOverlay.module.css'

interface LoadingOverlayProps {
  meta: SiteMeta
  /** Image URLs to preload; progress reflects real loading. */
  assets: string[]
  /** Fired once the panel's handoff animation has finished. */
  onDone: () => void
}

const HANDOFF_MS = 750

/**
 * Opening loading state (structural recreation of the reference's inset
 * black panel over the keyvisual edges). Preloads the opening assets,
 * fills the progress bar, then scales/fades the panel away.
 */
export function LoadingOverlay({ meta, assets, onDone }: LoadingOverlayProps) {
  const [loadedCount, setLoadedCount] = useState(0)
  const [done, setDone] = useState(false)
  const onDoneRef = useRef(onDone)
  onDoneRef.current = onDone

  const total = assets.length || 1
  const progress = Math.min(1, loadedCount / total)

  useEffect(() => {
    let cancelled = false
    assets.forEach((src) => {
      const img = new Image()
      const bump = () => {
        if (!cancelled) setLoadedCount((count) => count + 1)
      }
      img.onload = bump
      img.onerror = bump
      img.src = src
    })
    return () => {
      cancelled = true
    }
  }, [assets])

  useEffect(() => {
    if (loadedCount < total) return
    setDone(true)
    const timer = setTimeout(() => onDoneRef.current(), HANDOFF_MS)
    return () => clearTimeout(timer)
  }, [loadedCount, total])

  return (
    <div
      className={styles.overlay}
      data-state={done ? 'done' : 'loading'}
      role="status"
      aria-live="polite"
    >
      <div className={styles.panel}>
        <p className={styles.wordmark}>{meta.wordmark}</p>
        <p className={styles.subtitle}>{meta.subtitle}</p>
        <div className={styles.track}>
          <div
            className={styles.fill}
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
        <p className="visuallyHidden">
          Loading {Math.round(progress * 100)}%
        </p>
      </div>
    </div>
  )
}
