import styles from './SceneBackground.module.css'

interface SceneBackgroundProps {
  /** CSS color / token expression for the active scene theme. */
  color: string
}

/**
 * Global background layer behind the scene strip. Phase 3 crossfades this
 * between scene themes; it is also the future slot for a canvas effect.
 */
export function SceneBackground({ color }: SceneBackgroundProps) {
  return (
    <div
      className={styles.background}
      style={{ backgroundColor: color }}
      data-scene-background
      aria-hidden="true"
    />
  )
}
