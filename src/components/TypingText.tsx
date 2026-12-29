import { useEffect, useState } from 'react'

export function TypingText({ words }: { words: string[] }) {
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState(words[0] ?? '')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setText(words[0] ?? '')
      return
    }

    const current = words[wordIndex % words.length]
    const delay = deleting ? 38 : text === current ? 1900 : 68

    const timer = window.setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true)
      } else if (deleting && text === '') {
        setDeleting(false)
        setWordIndex((prev) => (prev + 1) % words.length)
      } else {
        setText(
          deleting
            ? current.slice(0, text.length - 1)
            : current.slice(0, text.length + 1),
        )
      }
    }, delay)

    return () => window.clearTimeout(timer)
  }, [text, deleting, wordIndex, words])

  return (
    <span className="inline-flex items-center">
      <span>{text}</span>
      <span className="typing-cursor" aria-hidden="true" />
    </span>
  )
}
