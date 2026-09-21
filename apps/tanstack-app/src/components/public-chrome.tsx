import type { ReactNode } from 'react'
import { SharedAppProvider } from '@libs/react-shared/providers/app-context'
import { useTranslation } from '@/hooks/use-translation'
import Header from '@/components/global-header'
import { SiteFooter } from '@/components/site-footer'

/**
 * The public site's frame: marketing header, page body, footer — plus the app context
 * that any shared component inside them reads.
 *
 * Shared by the `(root)` layout and the root `notFoundComponent`. The 404 has to build
 * its own frame because the router hands it the root boundary, which sits outside
 * `(root)`. Owning the provider here rather than in each caller is what makes the two
 * call sites behave identically: a `useSharedApp()` under the frame would otherwise
 * work on the layout path and throw on the 404 path.
 */
export function PublicChrome({ children, showBadges = false }: { children: ReactNode; showBadges?: boolean }) {
  const { t, locale } = useTranslation()
  return (
    <SharedAppProvider value={{ t, locale }}>
      <Header />
      <main className="flex-1">{children}</main>
      <SiteFooter showBadges={showBadges} />
    </SharedAppProvider>
  )
}
