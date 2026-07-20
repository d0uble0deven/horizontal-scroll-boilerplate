import type { MediaAsset } from '../../content/types.ts'

interface ResponsiveImageProps {
  asset: MediaAsset
  className?: string
  loading?: 'lazy' | 'eager'
}

/**
 * Renders a MediaAsset, serving the mobile variant below 640px when the
 * config provides one (the reference ships `-s` suffixed files the same way).
 */
export function ResponsiveImage({
  asset,
  className,
  loading,
}: ResponsiveImageProps) {
  const img = (
    <img
      className={className}
      src={asset.src}
      alt={asset.alt}
      loading={loading}
    />
  )
  if (!asset.mobileSrc) return img
  return (
    <picture>
      <source media="(max-width: 639px)" srcSet={asset.mobileSrc} />
      {img}
    </picture>
  )
}
