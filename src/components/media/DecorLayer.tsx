import type { LayerAsset } from '../../content/types.ts'
import { FloatingAsset } from './FloatingAsset.tsx'
import styles from './DecorLayer.module.css'

interface DecorLayerProps {
  assets: LayerAsset[]
}

/**
 * Strip-wide overlay holding the shared decorative pool. Positions are
 * percentages of the whole strip, so objects appear throughout the journey
 * (mirroring the reference's persistent floating props).
 */
export function DecorLayer({ assets }: DecorLayerProps) {
  return (
    <div className={styles.layer} aria-hidden="true">
      {assets.map((asset) => (
        <FloatingAsset asset={asset} key={asset.src + asset.position.x} />
      ))}
    </div>
  )
}
