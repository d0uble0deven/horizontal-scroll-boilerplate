import { useRef } from 'react'
import { useEnterExperience } from '../../animation/useEnterExperience.ts'
import type { EnterContent } from '../../content/types.ts'
import { ResponsiveImage } from '../media/ResponsiveImage.tsx'
import styles from './EnterScene.module.css'

interface EnterSceneProps {
  content: EnterContent
  /** Preloading finished — clicks may enter. */
  ready: boolean
  onEnter: () => void
}

/**
 * Opening "Enter" experience (structural recreation of the reference's
 * keyvisual): a light layer with the statement text, and a dark layer
 * revealed through a circular mask. The mask and ENTER label chase the
 * cursor (useEnterExperience); clicking anywhere dissolves into the hero.
 */
export function EnterScene({ content, ready, onEnter }: EnterSceneProps) {
  const rootRef = useRef<HTMLElement>(null)
  const darkLayerRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  const { requestEnter } = useEnterExperience({
    rootRef,
    darkLayerRef,
    buttonRef,
    ready,
    onComplete: onEnter,
  })

  return (
    // Click-anywhere mirrors the reference; the button remains the
    // accessible control (its activation bubbles here). requestEnter
    // guards against double entry.
    <section
      className={styles.keyvisual}
      aria-label="Intro"
      ref={rootRef}
      onClick={requestEnter}
    >
      <div className={styles.lightLayer}>
        <ResponsiveImage
          className={styles.layerArt}
          asset={content.lightLayer}
        />
        <p className={styles.statement}>
          {content.statement.map((line, i) =>
            line === '' ? (
              <br key={`gap-${i}`} />
            ) : (
              <span className={styles.statementLine} key={line}>
                {line}
              </span>
            ),
          )}
        </p>
      </div>

      <div className={styles.darkLayer} ref={darkLayerRef}>
        <ResponsiveImage
          className={styles.layerArt}
          asset={content.darkLayer}
        />
        <div className={styles.wordmarkBlock}>
          {/* The persistent document h1 lives in App; this is presentation. */}
          <p className={styles.wordmark}>{content.wordmark}</p>
          <p className={styles.subtitle}>{content.subtitle}</p>
          <div className={styles.rule} />
        </div>
      </div>

      <button
        type="button"
        className={styles.enter}
        ref={buttonRef}
        aria-disabled={!ready}
      >
        {content.enterLabel}
      </button>
    </section>
  )
}
