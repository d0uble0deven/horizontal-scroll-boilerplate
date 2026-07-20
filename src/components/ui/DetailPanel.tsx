import type { DetailContent } from '../../content/types.ts'
import { MediaFrame } from '../media/MediaFrame.tsx'
import styles from './DetailPanel.module.css'

interface DetailPanelProps {
  detail: DetailContent
}

/** Modal body shared by project tickets and gallery cards (phases 5–6). */
export function DetailPanel({ detail }: DetailPanelProps) {
  return (
    <article className={styles.detail}>
      <div className={styles.media}>
        <MediaFrame kind="card" media={detail.media} label={detail.title} />
      </div>
      <div className={styles.body}>
        <h2 className={styles.title}>{detail.title}</h2>
        {detail.description.map((paragraph) => (
          <p className={styles.paragraph} key={paragraph}>
            {paragraph}
          </p>
        ))}
        {detail.links?.length ? (
          <ul className={styles.links}>
            {detail.links.map((link) => (
              <li key={link.href + link.label}>
                <a className={styles.link} href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  )
}
