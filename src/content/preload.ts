import type { MediaAsset, SiteContent } from './types.ts'

/**
 * Assets the opening experience needs before the loading overlay lifts:
 * both keyvisual layers, the hero composition, and the decor pool.
 * Mobile viewports preload the mobile variant when one exists.
 */
export function collectPreloadAssets(content: SiteContent): string[] {
  const isMobile = window.matchMedia('(max-width: 639px)').matches
  const pick = (asset: MediaAsset) =>
    (isMobile && asset.mobileSrc) || asset.src

  const urls = new Set<string>()
  urls.add(pick(content.enter.lightLayer))
  urls.add(pick(content.enter.darkLayer))
  content.hero.background.forEach((layer) => urls.add(pick(layer)))
  content.hero.tickets.forEach((ticket) => {
    if (ticket.thumb) urls.add(pick(ticket.thumb))
  })
  content.floatingAssets.forEach((asset) => urls.add(pick(asset)))
  return [...urls]
}
