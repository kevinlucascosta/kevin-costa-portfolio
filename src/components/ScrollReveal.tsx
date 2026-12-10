import React from 'react'
import { motion, useMotionValue, useTransform, type MotionValue } from 'framer-motion'

const REVEAL_START = .96
const REVEAL_END = .38
const REVEAL_TRAVEL = 18
type Entry = { node: HTMLElement; progress: MotionValue<number>; top: number; scope: Element; hero: boolean }
const entries = new Set<Entry>()
let cleanup: (() => void) | undefined
let measureAll: (() => void) | undefined

// One shared pipeline even for long paragraphs. Stop scrolling, stop revealing.
function register(node: HTMLElement, progress: MotionValue<number>) {
  const entry: Entry = { node, progress, top: 0, scope: node.closest('[data-reveal-scope]') ?? node, hero: Boolean(node.closest('.hero')) }
  entries.add(entry)
  if (!cleanup) {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    let viewport = 0, maxScroll = 0, frame = 0, needsMeasure = true
    const flush = () => {
      frame = 0
      if (needsMeasure) {
        viewport = document.documentElement.clientHeight
        maxScroll = Math.max(0, document.documentElement.scrollHeight - viewport)
        for (const item of entries) {
          item.top = 0
          let el: HTMLElement | null = item.node
          while (el) { item.top += el.offsetTop; el = el.offsetParent as HTMLElement | null }
          item.scope = item.node.closest('[data-reveal-scope]') ?? item.node
        }
        needsMeasure = false
      }
      const scroll = window.scrollY
      const focused = document.activeElement
      for (const item of entries) {
        const start = Math.max(0, item.top - viewport * REVEAL_START)
        const end = Math.min(maxScroll, Math.max(0, item.top - viewport * REVEAL_END))
        const value = media.matches || item.hero || item.scope.contains(focused) || end <= start
          ? 1 : Math.max(0, Math.min(1, (scroll - start) / (end - start)))
        item.progress.set(value)
        item.node.dataset.revealProgress = value.toFixed(3)
      }
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(flush) }
    const measure = () => { needsMeasure = true; schedule() }
    measureAll = measure
    const observer = new ResizeObserver(measure)
    observer.observe(document.body)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure)
    window.addEventListener('hashchange', measure)
    window.addEventListener('pageshow', measure)
    document.addEventListener('focusin', schedule)
    document.addEventListener('focusout', schedule)
    media.addEventListener('change', schedule)
    let mounted = true
    void document.fonts.ready.then(() => { if (mounted) measure() })
    cleanup = () => {
      mounted = false
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', measure)
      window.removeEventListener('hashchange', measure)
      window.removeEventListener('pageshow', measure)
      document.removeEventListener('focusin', schedule)
      document.removeEventListener('focusout', schedule)
      media.removeEventListener('change', schedule)
    }
  }
  measureAll?.()
  return () => { entries.delete(entry); if (!entries.size) { cleanup?.(); cleanup = undefined; measureAll = undefined } }
}

type RevealProps = { children: React.ReactNode; className?: string; as?: 'div' | 'span' | 'p' | 'h2' | 'h3' | 'strong'; surface?: boolean; word?: boolean; 'aria-hidden'?: boolean }
export function ScrollReveal({ children, className, as = 'div', surface = false, word = false, ...props }: RevealProps) {
  const ref = React.useRef<HTMLElement>(null)
  const progress = useMotionValue(1)
  const y = useTransform(progress, [0, 1], [REVEAL_TRAVEL, 0])
  // The card finishes fading before its independently revealed lower text.
  const surfaceOpacity = useTransform(progress, [0, .65], [0, 1])
  const Component = motion[as] as React.ElementType
  React.useLayoutEffect(() => register(ref.current!, progress), [progress])
  return <Component ref={ref} className={className} data-scroll-reveal={surface ? 'surface' : 'content'} data-reveal-scope={surface ? '' : undefined} style={{ opacity: surface ? surfaceOpacity : progress, y, display: word ? 'inline-block' : undefined }} {...props}>{children}</Component>
}

export function ScrollText({ text }: { text: string }) {
  return <>{text.split(/(\s+)/).map((part, i) => /^\s+$/.test(part) ? part : <ScrollReveal as="span" word key={i}>{part}</ScrollReveal>)}</>
}
