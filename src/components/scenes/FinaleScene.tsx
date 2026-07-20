import { useRef } from 'react'
import type { CSSProperties } from 'react'
import { useFinaleDistortion } from '../../animation/useFinaleDistortion.ts'
import type {
  FinaleContent,
  ScenePlanEntry,
  SiteMeta,
} from '../../content/types.ts'
import styles from './FinaleScene.module.css'

interface FinaleSceneProps {
  entry: ScenePlanEntry
  meta: SiteMeta
  content: FinaleContent
}

/**
 * White finale (phase 7): faint line-art, the wordmark mirrored and warped
 * through a pointer-reactive turbulence/displacement filter — the CSS/SVG
 * stand-in for the reference's WebGL refraction. All fixed chrome fades out
 * while this scene is active (body[data-finale], set by App).
 */
export function FinaleScene({ entry, meta, content }: FinaleSceneProps) {
  const sceneRef = useRef<HTMLElement>(null)
  useFinaleDistortion(sceneRef)

  const style = {
    '--scene-width': entry.width,
    '--scene-bg': entry.theme.background,
    '--scene-text': entry.theme.text,
  } as CSSProperties

  return (
    <section
      className={styles.scene}
      id={entry.id}
      data-scene={entry.id}
      data-theme-bg={entry.theme.background}
      aria-label={entry.label}
      style={style}
      ref={sceneRef}
    >
      <img
        className={styles.lineart}
        src="/placeholders/finale-lineart.svg"
        alt=""
        aria-hidden="true"
      />

      <div className={styles.center}>
        <h2 className="visuallyHidden">
          {meta.wordmark} — {content.outro}
        </h2>
        <svg
          className={styles.wordmarkSvg}
          viewBox="0 0 900 320"
          aria-hidden="true"
        >
          <defs>
            <filter id="finale-distort" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.012 0.02"
                numOctaves="2"
                seed="7"
                result="noise"
                data-finale-noise
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale="24"
                xChannelSelector="R"
                yChannelSelector="G"
                data-finale-displace
              />
            </filter>
          </defs>
          {/* Mirrored like the reference's reflected logo. */}
          <g
            filter="url(#finale-distort)"
            transform="translate(0, 320) scale(1, -1)"
          >
            <text className={styles.wordmarkText} x="450" y="185">
              {meta.wordmark}
            </text>
            <text className={styles.subtitleText} x="450" y="248">
              {meta.subtitle}
            </text>
          </g>
        </svg>

        <p className={styles.outro} data-reveal="label">
          {content.outro}
        </p>
        {content.contact ? (
          <a className={styles.contact} href={content.contact.href}>
            {content.contact.label}
          </a>
        ) : null}
      </div>
    </section>
  )
}
