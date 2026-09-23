import { createFileRoute } from '@tanstack/react-router'
import { getTranslations, safeBaseUrl, seoHead } from '@/lib/seo'
import { breadcrumbJsonLd, breadcrumbTrail, PAGE_PATHS } from '@/lib/breadcrumbs'
import { organizationNode } from '@/lib/json-ld'
import { PageBreadcrumb } from '@/components/page-breadcrumb'
import { PageEntrance } from '@/components/reveal'
import { useTranslation } from '@/hooks/use-translation'

export const Route = createFileRoute('/(root)/terms')({
  head: () => seoHead('en', (t) => t.legal.terms.metadata, {
    canonicalUrl: '/terms',
    robots: 'index, follow',
    jsonLd: buildJsonLd(),
    social: { url: '/terms', type: 'website' },
  }),
  component: TermsPage,
})

function buildJsonLd() {
  const t = getTranslations('en')
  const siteUrl = safeBaseUrl()
  const trail = breadcrumbTrail(t, '/terms') ?? []
  return {
    '@context': 'https://schema.org',
    // Every public page emits the same Organization node with the same `@id`, so the
    // entity and its `sameAs` links are corroborated no matter which page is crawled.
    '@graph': [
      organizationNode(siteUrl),
      ...(trail.length ? [breadcrumbJsonLd(trail, siteUrl)] : []),
    ],
  }
}

function TermsPage() {
  const { t } = useTranslation()
  const terms = t.legal.terms
  const trail = breadcrumbTrail(t, PAGE_PATHS.terms)

  return (
    <PageEntrance className="container max-w-3xl px-4 py-12 md:px-6 md:py-16">
      <div className="mb-8">
        <PageBreadcrumb trail={trail} />
      </div>
      <h1 className="text-3xl font-bold tracking-tight text-foreground">{terms.title}</h1>
      <p className="mt-3 text-sm text-muted-foreground">{terms.updated}</p>
      <div className="mt-10 space-y-8">
        {terms.sections.map((section: { heading: string; body: string }) => (
          <section key={section.heading}>
            <h2 className="text-xl font-semibold text-foreground">{section.heading}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{section.body}</p>
          </section>
        ))}
      </div>
    </PageEntrance>
  )
}
