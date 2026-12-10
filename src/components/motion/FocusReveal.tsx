import { motion as fm, useReducedMotion } from 'framer-motion'
import { motion } from '../../lib/motion'
import type { ReactNode } from 'react'

export function FocusReveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  return <fm.div className={className} initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : motion.distance.medium }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reduce ? motion.duration.micro : motion.duration.component, delay: reduce ? 0 : delay, ease: motion.ease.entrada }}>{children}</fm.div>
}
