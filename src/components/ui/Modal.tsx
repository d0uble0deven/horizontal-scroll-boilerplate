import { useEffect, useRef } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import styles from './Modal.module.css'

interface ModalProps {
  label: string
  onClose: () => void
  children: ReactNode
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'

/**
 * Overlay shell (phase 5): tinted blurred backdrop + centered panel.
 * Focus-trapped, Esc and backdrop-click close, focus restored on unmount.
 * Render it only while open.
 */
export function Modal({ label, onClose, children }: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    const panel = panelRef.current
    const previouslyFocused = document.activeElement as HTMLElement | null
    panel?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseRef.current()
        return
      }
      if (event.key !== 'Tab' || !panel) return
      const focusables = panel.querySelectorAll<HTMLElement>(FOCUSABLE)
      if (!focusables.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        last.focus()
        event.preventDefault()
      } else if (!event.shiftKey && document.activeElement === last) {
        first.focus()
        event.preventDefault()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      previouslyFocused?.focus()
    }
  }, [])

  const stop = (event: MouseEvent) => event.stopPropagation()

  return (
    <div
      className={styles.backdrop}
      onClick={() => onCloseRef.current()}
      role="presentation"
    >
      <div
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        ref={panelRef}
        onClick={stop}
      >
        <button
          type="button"
          className={styles.close}
          aria-label="Close"
          onClick={() => onCloseRef.current()}
        >
          ✕
        </button>
        {children}
      </div>
    </div>
  )
}
