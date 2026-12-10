import { motion as fm, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { MotionValue } from 'framer-motion'
import { useRef } from 'react'

function ScrubWord({ part, index, total, progress, reduce }: { part: string; index: number; total: number; progress: MotionValue<number>; reduce: boolean }) {
  const start = index / Math.max(total, 1)
  const end = Math.min(start + 2 / Math.max(total, 1), 1)
  const opacity = useTransform(progress, [start, end], reduce ? [1, 1] : [0.15, 1])
  return <fm.span aria-hidden="true" style={{ opacity }}>{part}</fm.span>
}

export function ScrubWords({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.35'] })
  const words = text.split(/(\s+)/)
  return <span ref={ref} className={`scrub-words ${className}`} role="text" aria-label={text}>
    {words.map((part, index) => {
      if (/\s+/.test(part)) return <span key={`${part}-${index}`}>{part}</span>
      return <ScrubWord key={`${part}-${index}`} part={part} index={index} total={words.length} progress={scrollYProgress} reduce={Boolean(reduce)} />
    })}
  </span>
}
