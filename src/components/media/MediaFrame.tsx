import type { FrameKind, MediaAsset } from '../../content/types.ts'
import { ResponsiveImage } from './ResponsiveImage.tsx'
import styles from './MediaFrame.module.css'

interface MediaFrameProps {
  kind: FrameKind
  media?: MediaAsset
  /** Visible badge so placeholder frames are clearly labeled. */
  label?: string
}

const kindClass: Record<FrameKind, string> = {
  ticket: styles.ticket,
  phone: styles.phone,
  card: styles.card,
}

/**
 * Reusable media slot: ticket / phone / card shaped frame. Renders the media
 * asset when provided, otherwise a labeled placeholder surface.
 */
export function MediaFrame({ kind, media, label }: MediaFrameProps) {
  return (
    <figure className={`${styles.frame} ${kindClass[kind]}`}>
      {media ? (
        <ResponsiveImage className={styles.media} asset={media} />
      ) : (
        <div className={styles.placeholder} />
      )}
      {label ? <figcaption className={styles.label}>{label}</figcaption> : null}
    </figure>
  )
}
