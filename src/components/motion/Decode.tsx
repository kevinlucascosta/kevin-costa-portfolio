import { useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

export function Decode({ text, className = '' }: { text: string; className?: string }) {
  const reduce = useReducedMotion()
  const [value, setValue] = useState(reduce ? text : '')
  useEffect(() => {
    if (reduce) return
    const alphabet = Array.from(text)
    let frame = 0
    const timer = window.setInterval(() => {
      frame += 1
      setValue(alphabet.map((char, index) => index < frame / 2 ? char : /\s/.test(char) ? char : alphabet[(index + frame) % alphabet.length]).join(''))
      if (frame >= text.length * 2) { window.clearInterval(timer); setValue(text) }
    }, 40)
    return () => window.clearInterval(timer)
  }, [reduce, text])
  return <span className={className} aria-label={text}>{value || text}</span>
}
