import { useEffect, useRef, useState } from 'react'
import { scrollToScene } from '../../animation/scrollToScene.ts'
import { collectPreloadAssets } from '../../content/preload.ts'
import { siteContent, stripPlan } from '../../content/site.config.ts'
import type { DetailContent } from '../../content/types.ts'
import { DecorLayer } from '../media/DecorLayer.tsx'
import { EnterScene } from '../scenes/EnterScene.tsx'
import { FinaleScene } from '../scenes/FinaleScene.tsx'
import { GridScene } from '../scenes/GridScene.tsx'
import { HeroScene } from '../scenes/HeroScene.tsx'
import { LoadingOverlay } from '../scenes/LoadingOverlay.tsx'
import { PlaceholderScene } from '../scenes/PlaceholderScene.tsx'
import { DetailPanel } from '../ui/DetailPanel.tsx'
import { FloatingNavigation } from '../ui/FloatingNavigation.tsx'
import { MarqueeBar } from '../ui/MarqueeBar.tsx'
import { Modal } from '../ui/Modal.tsx'
import { ScrollProgress } from '../ui/ScrollProgress.tsx'
import { SiteHeaderRail } from '../ui/SiteHeaderRail.tsx'
import { SceneBackground } from './SceneBackground.tsx'
import { SceneContainer } from './SceneContainer.tsx'

// Hero + planned slots = every stop on the strip.
const SCENE_IDS = ['hero', ...stripPlan.map((entry) => entry.id)]
const TOTAL_SCENES = SCENE_IDS.length

const PRELOAD_ASSETS = collectPreloadAssets(siteContent)

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [entered, setEntered] = useState(false)
  const [activeSection, setActiveSection] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [openDetail, setOpenDetail] = useState<DetailContent | null>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const openProjectDetail = (projectId: string) => {
    const project = siteContent.projects.find((p) => p.id === projectId)
    if (!project) return
    setOpenDetail({
      title: project.title,
      media: project.media[0],
      description: project.description,
      links: project.links,
    })
  }

  const openGalleryDetail = (itemId: string) => {
    const item = siteContent.gallery.items.find((g) => g.id === itemId)
    if (!item) return
    setOpenDetail({
      title: item.title,
      media: item.media,
      description: item.description ?? [],
      links: item.links,
    })
  }

  // Lock document scroll while the intro overlay or a modal is up.
  const lockScroll = !entered || openDetail !== null
  useEffect(() => {
    document.body.style.overflowY = lockScroll ? 'hidden' : ''
    return () => {
      document.body.style.overflowY = ''
    }
  }, [lockScroll])

  useEffect(() => {
    if (!entered) return
    window.scrollTo(0, 0)
    // Land screen-reader/keyboard context on the content after the intro.
    document.getElementById('scene-viewport')?.focus({ preventScroll: true })
  }, [entered])

  // Chrome fade-out while the finale is centered (reference's isWhiteVisible).
  const finaleActive = activeSection === TOTAL_SCENES - 1
  useEffect(() => {
    document.body.toggleAttribute('data-finale', finaleActive)
    return () => document.body.removeAttribute('data-finale')
  }, [finaleActive])

  const handleSelect = (id: string) => {
    setMenuOpen(false)
    scrollToScene(id)
  }

  return (
    <>
      {/* Persistent document h1 — the intro's visual wordmark unmounts. */}
      <h1 className="visuallyHidden">
        {siteContent.meta.title} — {siteContent.meta.subtitle}
      </h1>

      <SceneBackground color="var(--color-ink)" />

      {/* Everything beneath the intro overlay is unreachable until entered. */}
      <div style={{ display: 'contents' }} inert={!entered}>
      <SceneContainer onSectionChange={setActiveSection}>
        <DecorLayer assets={siteContent.floatingAssets} />
        <HeroScene
          content={siteContent.hero}
          onOpenProject={openProjectDetail}
        />
        {stripPlan.map((entry) => {
          if (entry.id === 'gallery') {
            return (
              <GridScene
                entry={entry}
                title={siteContent.gallery.title}
                items={siteContent.gallery.items}
                onOpenItem={openGalleryDetail}
                key={entry.id}
              />
            )
          }
          if (entry.id === 'finale') {
            return (
              <FinaleScene
                entry={entry}
                meta={siteContent.meta}
                content={siteContent.finale}
                key={entry.id}
              />
            )
          }
          return <PlaceholderScene entry={entry} key={entry.id} />
        })}
      </SceneContainer>

      <SiteHeaderRail
        meta={siteContent.meta}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((open) => !open)}
        menuButtonRef={menuButtonRef}
      />
      <FloatingNavigation
        items={siteContent.navigation}
        open={menuOpen}
        activeId={SCENE_IDS[activeSection] ?? null}
        onSelect={handleSelect}
        onClose={() => setMenuOpen(false)}
        menuButtonRef={menuButtonRef}
      />
      <ScrollProgress current={activeSection} total={TOTAL_SCENES} />
      <MarqueeBar text={siteContent.marqueeText} />

      {openDetail ? (
        <Modal
          label={`${openDetail.title} — details`}
          onClose={() => setOpenDetail(null)}
        >
          <DetailPanel detail={openDetail} />
        </Modal>
      ) : null}
      </div>

      {!entered ? (
        <EnterScene
          content={siteContent.enter}
          ready={loaded}
          onEnter={() => setEntered(true)}
        />
      ) : null}

      {!loaded ? (
        <LoadingOverlay
          meta={siteContent.meta}
          assets={PRELOAD_ASSETS}
          onDone={() => setLoaded(true)}
        />
      ) : null}
    </>
  )
}
