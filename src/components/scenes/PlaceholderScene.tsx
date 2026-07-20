import type { CSSProperties } from 'react'
import type { ScenePlanEntry } from '../../content/types.ts'
import { SceneHeading } from '../media/SceneHeading.tsx'
import styles from './PlaceholderScene.module.css'

interface PlaceholderSceneProps {
  entry: ScenePlanEntry
}

/**
 * Reserved strip slot for a scene that gets its real composition in a later
 * phase. Carries the slot's width and theme so the scroll rhythm and
 * background travel can be tuned now.
 */
export function PlaceholderScene({ entry }: PlaceholderSceneProps) {
  const style = {
    '--scene-width': entry.width,
    '--scene-bg': entry.theme.background,
    '--scene-text': entry.theme.text,
  } as CSSProperties

  return (
    <section
      className={styles.scene}
      id={entry.id}
      data-scene={entry.id}
      data-theme-bg={entry.theme.background}
      aria-label={entry.label}
      style={style}
    >
      <p className={styles.slotLabel} data-reveal="label">
        Scene slot — {entry.label}
      </p>
      <SceneHeading lines={entry.headingLines} accent={entry.theme.accent} />
    </section>
  )
}
