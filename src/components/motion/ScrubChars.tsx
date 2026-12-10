import { motion as fm, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { MotionValue } from 'framer-motion'
import { useRef } from 'react'
import { graphemes } from '../../lib/motion'

function ScrubChar({ char, index, total, progress, reduce }: { char: string; index: number; total: number; progress: MotionValue<number>; reduce: boolean }) {
  const start = index / Math.max(total, 1)
  const end = Math.min(start + 2 / Math.max(total, 1), 1)
  const opacity = useTransform(progress, [start, end], reduce ? [1, 1] : [0.15, 1])
  return <fm.span aria-hidden="true" style={{ opacity }}>{char}</fm.span>
}

export function ScrubChars({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.35'] })
  const chars = graphemes(text)
  return <span ref={ref} className={`scrub-chars ${className}`} role="text" aria-label={text}>
    {chars.map((char, index) => {
      return <ScrubChar key={`${char}-${index}`} char={char} index={index} total={chars.length} progress={scrollYProgress} reduce={Boolean(reduce)} />
    })}
  </span>
}
