import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '@libs/ui/utils/cn'
import { fadeUp, pageEnter } from '@/lib/motion'

/** Shared marker class — the reduced-motion rules in src/styles.css target it. */
const ENTRANCE_CLASS = 'entrance'

interface EntranceProps {
  children: ReactNode
  className?: string
  /** Seconds to wait before animating — used to stagger siblings. */
  delay?: number
}

/**
 * Entrance for a page's first, above-the-fold block. Animates on mount, so it is
 * already hidden in the server HTML and cannot flash. See `pageEnter` for why that
 * is not done in CSS.
 */
export function PageEntrance({ children, className, delay = 0 }: EntranceProps) {
  return (
    <motion.div className={cn(ENTRANCE_CLASS, className)} {...pageEnter} transition={{ duration: 0.5, delay }}>
      {children}
    </motion.div>
  )
}

/**
 * Entrance for the blocks below the fold: the block fades up once, the first time it
 * scrolls into view.
 */
export function Reveal({ children, className, delay = 0 }: EntranceProps) {
  return (
    <motion.div className={cn(ENTRANCE_CLASS, className)} {...fadeUp} transition={{ duration: 0.5, delay }}>
      {children}
    </motion.div>
  )
}
