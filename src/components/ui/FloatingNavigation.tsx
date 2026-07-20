import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'
import { useMenuStagger } from '../../animation/useMenuStagger.ts'
import type { NavItem } from '../../content/types.ts'
import styles from './FloatingNavigation.module.css'

interface FloatingNavigationProps {
  items: NavItem[]
  open: boolean
  /** Scene id currently centered (drives the active pill). */
  activeId: string | null
  onSelect: (id: string) => void
  onClose: () => void
  /** Rail menu button — receives focus back when the menu closes. */
  menuButtonRef: RefObject<HTMLButtonElement | null>
}

/**
 * Floating pill menu (phase 5), mirroring the reference's stagger-in nav.
 * Always mounted; `inert` + visibility gate it when closed. Esc closes and
 * returns focus to the rail's menu button.
 */
export function FloatingNavigation({
  items,
  open,
  activeId,
  onSelect,
  onClose,
  menuButtonRef,
}: FloatingNavigationProps) {
  const listRef = useRef<HTMLUListElement>(null)
  const wasOpen = useRef(false)

  useMenuStagger(listRef, open)

  useEffect(() => {
    if (open) {
      wasOpen.current = true
      const firstItem =
        listRef.current?.querySelector<HTMLButtonElement>('button')
      firstItem?.focus()
      const onKey = (event: KeyboardEvent) => {
        if (event.key === 'Escape') onClose()
      }
      window.addEventListener('keydown', onKey)
      return () => window.removeEventListener('keydown', onKey)
    }
    if (wasOpen.current) {
      wasOpen.current = false
      menuButtonRef.current?.focus()
    }
  }, [open, onClose, menuButtonRef])

  return (
    <nav
      id="floating-nav"
      className={styles.nav}
      aria-label="Sections"
      data-open={open}
      inert={!open}
    >
      <ul className={styles.list} ref={listRef}>
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              className={styles.pill}
              data-nav-item
              data-active={item.id === activeId}
              aria-current={item.id === activeId ? 'true' : undefined}
              onClick={() => onSelect(item.id)}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
