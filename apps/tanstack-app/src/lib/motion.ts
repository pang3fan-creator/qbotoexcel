/**
 * The scroll-in animation shared by every page's below-the-fold blocks.
 * Consumed through `<Reveal>`; kept here so it cannot drift from `pageEnter`.
 */
export const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
} as const

/**
 * The entrance for a page's first block. Consumed through `<PageEntrance>`.
 *
 * Runs on mount rather than on scroll, and — deliberately — the hidden state is
 * rendered inline into the server HTML by framer-motion. That matters: a class-based
 * CSS animation only hides the block once its stylesheet has been applied, so on a
 * slow or re-evaluated stylesheet (dev servers, HMR) the block paints visible first
 * and then snaps back to hidden. Inline styles cannot be late.
 */
export const pageEnter = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
} as const
