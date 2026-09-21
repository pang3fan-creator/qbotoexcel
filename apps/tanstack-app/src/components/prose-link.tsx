import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'

/**
 * A link inside a paragraph of body copy.
 *
 * Body copy lives in the locale files, so a sentence that carries a link is stored as
 * fragments — `lead`, the link text, `tail`, and the path — and stitched together around
 * this component. The path travels with the copy instead of being hardcoded in the
 * renderer: `format-converter-page.tsx` serves both /qbo-to-csv and /qbo-to-xlsx, where a
 * fixed destination would point one of those pages at itself.
 *
 * Keeping the link inside the prose, rather than in a block of its own, is the point of
 * these links — a reader should meet them mid-sentence, where they were already going to
 * look something up.
 */
export function ProseLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="underline underline-offset-4 hover:text-foreground">
      {children}
    </Link>
  )
}
