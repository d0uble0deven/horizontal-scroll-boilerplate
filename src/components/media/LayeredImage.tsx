import type { LayerAsset } from '../../content/types.ts'
import { ResponsiveImage } from './ResponsiveImage.tsx'
import styles from './LayeredImage.module.css'

interface LayeredImageProps {
  layers: LayerAsset[]
}

/**
 * Stack of cover-fit composition layers. depth === 0 layers fill the scene;
 * positioned layers place themselves with percentage offsets.
 */
export function LayeredImage({ layers }: LayeredImageProps) {
  return (
    <div className={styles.stack} aria-hidden={layers.every((l) => l.alt === '')}>
      {layers.map((layer) =>
        layer.depth === 0 ? (
          <ResponsiveImage
            key={layer.src}
            className={styles.coverLayer}
            asset={layer}
          />
        ) : (
          <div
            key={layer.src}
            className={styles.positionedLayer}
            style={{
              left: layer.position.x,
              top: layer.position.y,
              width: layer.width,
              transform: `translate(-50%, -50%) rotate(${layer.rotate ?? 0}deg)`,
            }}
          >
            <ResponsiveImage asset={layer} />
          </div>
        ),
      )}
    </div>
  )
}
