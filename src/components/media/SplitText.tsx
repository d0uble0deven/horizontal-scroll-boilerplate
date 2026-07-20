import styles from './SplitText.module.css'

interface SplitTextProps {
  text: string
}

/**
 * Wraps each word in a span so scene timelines can stagger them later.
 * Screen readers get one plain visually-hidden copy; the word spans are
 * presentation-only.
 */
export function SplitText({ text }: SplitTextProps) {
  return (
    <span className={styles.split}>
      <span className="visuallyHidden">{text}</span>
      {text.split(' ').map((word, i) => (
        <span
          className={styles.word}
          data-split-word
          aria-hidden="true"
          key={`${word}-${i}`}
        >
          {word}
        </span>
      ))}
    </span>
  )
}
