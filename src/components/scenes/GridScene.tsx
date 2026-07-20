import type { CSSProperties } from 'react'
import type { GalleryItem, ScenePlanEntry } from '../../content/types.ts'
import { SceneHeading } from '../media/SceneHeading.tsx'
import styles from './GridScene.module.css'

interface GridSceneProps {
  entry: ScenePlanEntry
  title: string
  items: GalleryItem[]
  onOpenItem: (id: string) => void
}

/**
 * Gallery scene (phase 6) — the reference's goods grid: a 3-row card grid
 * flowing horizontally through the wide slot on the graph-paper theme.
 * Cards carry [data-reveal-item] so choreography staggers them in as they
 * enter the viewport; clicking one opens the shared detail modal.
 */
export function GridScene({ entry, title, items, onOpenItem }: GridSceneProps) {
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
      <header className={styles.heading}>
        <p className={styles.slotLabel} data-reveal="label">
          {title}
        </p>
        <SceneHeading lines={entry.headingLines} accent={entry.theme.accent} />
      </header>

      <ul className={styles.grid}>
        {items.map((item, index) => (
          <li className={styles.cell} key={item.id}>
            <button
              type="button"
              className={styles.card}
              data-reveal-item
              data-reveal-delay={((index % 3) * 0.07).toFixed(2)}
              onClick={() => onOpenItem(item.id)}
            >
              <span className={styles.cardMedia}>
                <img
                  src={item.media.src}
                  alt={item.media.alt}
                  loading="lazy"
                />
              </span>
              <span className={styles.cardTitle}>{item.title}</span>
              {item.tag ? (
                <span className={styles.cardTag}>{item.tag}</span>
              ) : null}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
