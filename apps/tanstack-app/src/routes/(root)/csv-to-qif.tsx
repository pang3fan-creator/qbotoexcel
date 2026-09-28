import { createFileRoute } from '@tanstack/react-router'
import { getTranslations, safeBaseUrl, seoHead } from '@/lib/seo'
import { breadcrumbTrail } from '@/lib/breadcrumbs'
import { pageGraph } from '@/lib/json-ld'
import { CsvToQifPage } from '@/components/tools/csv-to-qif-page'

function buildJsonLd() {
  const t = getTranslations('en')
  const page = t.csvToQif
  return pageGraph({
    siteUrl: safeBaseUrl(),
    path: '/csv-to-qif',
    title: page.hero.title,
    datePublished: '2026-09-28',
    dateModified: '2026-09-28',
    trail: breadcrumbTrail(t, '/csv-to-qif') ?? [],
  })
}

export const Route = createFileRoute('/(root)/csv-to-qif')({
  head: () => seoHead('en', (t) => t.csvToQif.metadata, {
    canonicalUrl: '/csv-to-qif',
    robots: 'index, follow',
    jsonLd: buildJsonLd(),
    social: { url: '/csv-to-qif', type: 'website' },
  }),
  component: CsvToQifPage,
})
