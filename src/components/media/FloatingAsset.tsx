import type { CSSProperties } from 'react'
import type { LayerAsset } from '../../content/types.ts'
import styles from './FloatingAsset.module.css'

interface FloatingAssetProps {
  asset: LayerAsset
}

/**
 * One decorative parallax object. The wrapper owns static placement
 * (position + centering + base rotation, pure CSS so fallback layouts keep
 * it); the inner image is the parallax animation target.
 */
export function FloatingAsset({ asset }: FloatingAssetProps) {
  const style = {
    left: asset.position.x,
    top: asset.position.y,
    width: asset.width,
    '--float-rotate': `${asset.rotate ?? 0}deg`,
  } as CSSProperties

  return (
    <div
      className={styles.asset}
      data-float
      data-depth={asset.depth}
      aria-hidden="true"
      style={style}
    >
      <img className={styles.image} src={asset.src} alt="" />
    </div>
  )
}
