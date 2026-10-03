import { createFileRoute } from '@tanstack/react-router'
import { seoHead } from '@/lib/seo'
import { partners } from '@libs/i18n/locales/partners'
import { partnersHead } from '@libs/i18n/locales/partners-head'
import { PartnersBadges } from '@/components/partners-badges'

export const Route = createFileRoute('/(root)/partners')({
  head: () =>
    seoHead('en', () => partnersHead.metadata, {
      robots: 'noindex, nofollow',
    }),
  component: PartnersPage,
})

/**
 * The badge wall lives here, off the homepage and out of the sitemap. The page is
 * intentionally unlinked (orphan) and noindex; do not add navigation or footer
 * entries pointing at it.
 */
function PartnersPage() {
  return (
    <div className="container px-4 md:px-6 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-bold tracking-tight">{partners.title}</h1>
        <p className="text-muted-foreground mt-3">{partners.description}</p>
      </div>
      <div className="mt-12">
        <PartnersBadges />
      </div>
    </div>
  )
}
