import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { cn } from '@libs/ui/utils/cn'

interface EntranceProps {
  children: ReactNode
  className?: string
  /** Seconds to wait before animating — used to stagger siblings. */
  delay?: number
}

/**
 * The hidden state for the below-the-fold blocks: inline, never a class.
 *
 * This is what makes a refresh still, and it is the reason the framer-motion entrance
 * rendered its hidden state inline before this. A class-based hidden state only applies
 * once the stylesheet has been parsed, and in dev Vite injects the stylesheet from JS:
 * the block paints, then snaps to hidden, then animates in. That flash is the whole
 * complaint this file exists to answer. Inline styles cannot be late.
 *
 * `styles.css` corresponds by using `!important` for its reduced-motion and no-script
 * fallbacks, because an inline style outranks a plain rule.
 */
/**
 * How far `HIDDEN` pushes a below-the-fold block down while it waits to be revealed.
 * Named because the reveal check has to compensate for it — see `Reveal`.
 */
const ENTRANCE_OFFSET_PX = 16

const HIDDEN = { opacity: 0, transform: `translateY(${ENTRANCE_OFFSET_PX}px)` } as const

/**
 * Entrance for a page's first, above-the-fold block.
 *
 * It renders the block as-is: no hidden state, no animation, inline or otherwise. The LCP
 * element lives in here — the hero's subtitle is the largest thing in the first viewport —
 * so anything that holds the block back either delays the paint until the bundle has
 * hydrated (3.6s of LCP on a throttled phone) or, if it fades up from `opacity: 0`, stops
 * the block being an LCP candidate at all. A refresh has to be still. See `styles.css`.
 *
 * The class is a marker for that contract. It carries no declaration of its own; the only
 * rule that names it is the reduced-motion guard in `styles.css`, which turns the
 * animation off rather than on.
 */
export function PageEntrance({ children, className }: Omit<EntranceProps, 'delay'>) {
  return <div className={cn('entrance-hero', className)}>{children}</div>
}

/**
 * Entrance for the blocks below the fold: the block fades up the first time it scrolls
 * into view. Only the blocks that were *off screen* at load animate — one that was
 * already visible is shown immediately, because animating what the visitor is already
 * looking at is exactly what a refresh moving its content looks like.
 *
 * The observer is the only client-side part; the movement itself is a CSS transition on
 * `is-revealed`.
 */
export function Reveal({ children, className, delay = 0 }: EntranceProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [revealed, setRevealed] = useState(false)
  const [instant, setInstant] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    // Measure where the block will sit, not where the hidden state has temporarily pushed
    // it: the block is rendered ENTRANCE_OFFSET_PX lower than its final position, which is
    // enough to misclassify one that is sitting right at the fold.
    const rect = element.getBoundingClientRect()
    const top = rect.top - ENTRANCE_OFFSET_PX
    const bottom = rect.bottom - ENTRANCE_OFFSET_PX
    const onScreenAtLoad = top < window.innerHeight && bottom > 0
    if (onScreenAtLoad || typeof IntersectionObserver === 'undefined') {
      setInstant(onScreenAtLoad)
      setRevealed(true)
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setRevealed(true)
      observer.disconnect()
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={cn('entrance', revealed && 'is-revealed', instant && 'is-instant', className)}
      style={
        revealed
          ? delay && !instant
            ? { transitionDelay: `${delay}s` }
            : undefined
          : { ...HIDDEN, transitionDelay: delay ? `${delay}s` : undefined }
      }
    >
      {children}
    </div>
  )
}
