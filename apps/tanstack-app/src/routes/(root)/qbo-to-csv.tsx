import { createFileRoute } from '@tanstack/react-router'
import { getTranslations, safeBaseUrl, seoHead } from '@/lib/seo'
import { breadcrumbTrail } from '@/lib/breadcrumbs'
import { pageGraph } from '@/lib/json-ld'
import { FormatConverterPage } from '@/components/qbo/format-converter-page'

function buildJsonLd() {
  const t = getTranslations('en')
  const page = t.formatPages.qboToCsv
  return pageGraph({
    siteUrl: safeBaseUrl(),
    path: '/qbo-to-csv',
    title: page.hero.title,
    datePublished: '2026-09-09',
    dateModified: '2026-09-09',
    faqItems: page.faq.items,
    trail: breadcrumbTrail(t, '/qbo-to-csv') ?? [],
  })
}

export const Route = createFileRoute('/(root)/qbo-to-csv')({
  head: () => seoHead('en', (t) => t.formatPages.qboToCsv.metadata, {
    canonicalUrl: '/qbo-to-csv',
    robots: 'index, follow',
    jsonLd: buildJsonLd(),
    social: { url: '/qbo-to-csv', type: 'website' },
  }),
  component: QboToCsvPage,
})

function QboToCsvPage() {
  return <FormatConverterPage format="qboToCsv" outputFocus="csv" />
}
