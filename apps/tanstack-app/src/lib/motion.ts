/**
 * The scroll-in animation used by the homepage's sections and the closing CTA.
 * Kept in one module so the two never drift apart.
 */
export const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
} as const
