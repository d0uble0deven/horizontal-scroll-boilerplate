/**
 * Centralized content model. Every media slot in the app renders from these
 * types — components never hardcode final asset paths.
 */

export type MediaKind = 'image' | 'video'

export interface MediaAsset {
  /** Desktop asset path (public/ relative). */
  src: string
  /** Optional mobile variant (the reference site ships `-s` suffixed files). */
  mobileSrc?: string
  alt: string
  kind: MediaKind
}

/** A positioned, parallax-capable composition layer. */
export interface LayerAsset extends MediaAsset {
  /** Parallax speed factor; 0 = locked to scene, 1 = fastest drift. */
  depth: number
  /** Percentage-based placement inside the scene. */
  position: { x: string; y: string }
  /** CSS width (percentage / clamp expression). */
  width: string
  /** Static rotation in degrees. */
  rotate?: number
}

export interface SceneTheme {
  /** Token name or CSS color for the global background while scene is active. */
  background: string
  accent: string
  text: string
}

export type FrameKind = 'ticket' | 'phone' | 'card'

export interface LinkContent {
  label: string
  href: string
}

/** Ticket-shaped hero panel (dates/announcement in the reference). */
export interface TicketPanel {
  id: string
  eyebrow: string
  title: string
  detail: string
  note?: string
  link?: LinkContent
  /** When set, the link opens this project's detail modal instead. */
  projectId?: string
  thumb?: MediaAsset
  rotate: number
  position: { x: string; y: string }
}

/** One flagship project rendered as a full scene. */
export interface ProjectContent {
  id: string
  title: string
  /** Oversized display type, one entry per stacked line. */
  headingLines: string[]
  description: string[]
  media: MediaAsset[]
  frame: FrameKind
  links?: LinkContent[]
  theme: SceneTheme
}

/** Common shape the detail modal consumes (projects and gallery items). */
export interface DetailContent {
  title: string
  media: MediaAsset
  description: string[]
  links?: LinkContent[]
}

/** Card in the horizontally flowing gallery grid (goods grid pattern). */
export interface GalleryItem {
  id: string
  title: string
  tag?: string
  media: MediaAsset
  description?: string[]
  links?: LinkContent[]
}

export interface CreditEntry {
  role: string
  names: { label: string; href?: string }[]
}

export interface CreditGroup {
  heading: string
  entries: CreditEntry[]
}

export interface EnterContent {
  wordmark: string
  subtitle: string
  /** Short poetic/manifesto lines shown on the light layer. */
  statement: string[]
  lightLayer: MediaAsset
  darkLayer: MediaAsset
  enterLabel: string
}

export interface HeroContent {
  background: LayerAsset[]
  tickets: TicketPanel[]
  theme: SceneTheme
}

export interface NavItem {
  id: string
  label: string
}

/** Closing scene content (the reference's all-white outro). */
export interface FinaleContent {
  outro: string
  contact?: LinkContent
}

export interface SiteMeta {
  title: string
  wordmark: string
  subtitle: string
}

/** One slot on the horizontal scene strip (order = scroll order). */
export interface ScenePlanEntry {
  id: string
  label: string
  /** CSS width of the slot on the horizontal strip (e.g. '100vw', '220vw'). */
  width: string
  headingLines: string[]
  theme: SceneTheme
}

export interface SiteContent {
  meta: SiteMeta
  navigation: NavItem[]
  enter: EnterContent
  hero: HeroContent
  projects: ProjectContent[]
  gallery: { title: string; items: GalleryItem[] }
  finale: FinaleContent
  credits: CreditGroup[]
  /** Shared decorative pool drifting across scenes. */
  floatingAssets: LayerAsset[]
  marqueeText: string
}
