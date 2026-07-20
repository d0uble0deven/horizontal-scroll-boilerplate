import type { CSSProperties } from 'react'
import { SplitText } from './SplitText.tsx'
import styles from './SceneHeading.module.css'

interface SceneHeadingProps {
  lines: string[]
  accent?: string
  /** Heading level; scenes default to h2, the enter scene uses h1. */
  as?: 'h1' | 'h2'
}

/** Oversized stacked display type — the reference's ~30vh scene titles. */
export function SceneHeading({ lines, accent, as = 'h2' }: SceneHeadingProps) {
  const Tag = as
  const style = accent
    ? ({ '--heading-accent': accent } as CSSProperties)
    : undefined
  return (
    <Tag className={styles.heading} style={style}>
      {lines.map((line) => (
        <span className={styles.line} key={line}>
          <SplitText text={line} />
        </span>
      ))}
    </Tag>
  )
}
