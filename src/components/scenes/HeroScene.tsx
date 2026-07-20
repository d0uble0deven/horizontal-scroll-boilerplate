import type { HeroContent, TicketPanel } from '../../content/types.ts'
import { LayeredImage } from '../media/LayeredImage.tsx'
import { MediaFrame } from '../media/MediaFrame.tsx'
import { PerspectivePanel } from '../media/PerspectivePanel.tsx'
import styles from './HeroScene.module.css'

interface HeroSceneProps {
  content: HeroContent
  /** Opens a project's detail modal (tickets with a projectId). */
  onOpenProject?: (projectId: string) => void
}

interface TicketProps {
  ticket: TicketPanel
  onOpenProject?: (projectId: string) => void
}

function Ticket({ ticket, onOpenProject }: TicketProps) {
  const projectId = ticket.projectId
  return (
    <PerspectivePanel
      rotate={ticket.rotate}
      position={ticket.position}
      width="clamp(320px, 34vw, 520px)"
    >
      <article className={styles.ticket}>
        <div className={styles.ticketBody}>
          <p className={styles.ticketEyebrow}>{ticket.eyebrow}</p>
          <h2 className={styles.ticketTitle}>{ticket.title}</h2>
          <p className={styles.ticketDetail}>{ticket.detail}</p>
          {ticket.note ? (
            <p className={styles.ticketNote}>{ticket.note}</p>
          ) : null}
          {ticket.link ? (
            <a
              className={styles.ticketLink}
              href={ticket.link.href}
              onClick={
                projectId && onOpenProject
                  ? (event) => {
                      event.preventDefault()
                      onOpenProject(projectId)
                    }
                  : undefined
              }
            >
              {ticket.link.label}
            </a>
          ) : null}
        </div>
        {ticket.thumb ? (
          <div className={styles.ticketThumb}>
            <MediaFrame kind="card" media={ticket.thumb} label="thumb" />
          </div>
        ) : null}
      </article>
    </PerspectivePanel>
  )
}

/** Scene 1 on the strip: full-bleed key art + tilted ticket panels. */
export function HeroScene({ content, onOpenProject }: HeroSceneProps) {
  return (
    <section
      className={styles.scene}
      id="hero"
      data-scene="hero"
      data-theme-bg={content.theme.background}
      aria-label="Hero"
    >
      <LayeredImage layers={content.background} />
      {content.tickets.map((ticket) => (
        <Ticket
          ticket={ticket}
          onOpenProject={onOpenProject}
          key={ticket.id}
        />
      ))}
    </section>
  )
}
