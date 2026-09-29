import { createFileRoute } from '@tanstack/react-router'
import { getTranslations, safeBaseUrl, seoHead } from '@/lib/seo'
import { breadcrumbTrail } from '@/lib/breadcrumbs'
import { pageGraph } from '@/lib/json-ld'
import { FormatPage } from '@/components/qbo/format-page'
import { qboToCsv } from '@libs/i18n/locales/format-pages/qbo-to-csv'
import { qboToCsvHead } from '@libs/i18n/locales/format-pages/qbo-to-csv-head'

function buildJsonLd() {
  const t = getTranslations('en')
  const page = qboToCsvHead
  return pageGraph({
    siteUrl: safeBaseUrl(),
    path: '/qbo-to-csv',
    title: page.hero.title,
    datePublished: '2026-09-09',
    dateModified: '2026-09-21',
    faqItems: page.faq.items,
    trail: breadcrumbTrail(t, '/qbo-to-csv') ?? [],
  })
}

export const Route = createFileRoute('/(root)/qbo-to-csv')({
  head: () => seoHead('en', () => qboToCsvHead.metadata, {
    canonicalUrl: '/qbo-to-csv',
    robots: 'index, follow',
    jsonLd: buildJsonLd(),
    social: { url: '/qbo-to-csv', type: 'website' },
  }),
  component: QboToCsvPage,
})

function QboToCsvPage() {
  return (
    <FormatPage
      format="qboToCsv"
      page={qboToCsv}
      outputFocus="csv"
      sections={['howTo', 'about', 'useCases', 'format', 'troubleshooting', 'scenarios', 'faq']}
      outputSpecsUnder="format"
    />
  )
}
