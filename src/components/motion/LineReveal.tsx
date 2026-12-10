import { motion as fm, useReducedMotion } from 'framer-motion'
import { motion } from '../../lib/motion'
import type { ReactNode } from 'react'

export function LineReveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion()
  return <span className={`line-reveal ${className}`}><fm.span initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : '110%' }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduce ? motion.duration.micro : motion.duration.component, ease: motion.ease.entrada }}>{children}</fm.span></span>
}
