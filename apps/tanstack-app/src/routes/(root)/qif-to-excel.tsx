import { createFileRoute } from '@tanstack/react-router'
import { getTranslations, safeBaseUrl, seoHead } from '@/lib/seo'
import { breadcrumbTrail } from '@/lib/breadcrumbs'
import { pageGraph } from '@/lib/json-ld'
import { QifToExcelPage } from '@/components/tools/qif-to-excel-page'

function buildJsonLd() {
  const t = getTranslations('en')
  const page = t.qifToExcel
  return pageGraph({
    siteUrl: safeBaseUrl(),
    path: '/qif-to-excel',
    title: page.hero.title,
    datePublished: '2026-09-28',
    dateModified: '2026-09-28',
    trail: breadcrumbTrail(t, '/qif-to-excel') ?? [],
  })
}

export const Route = createFileRoute('/(root)/qif-to-excel')({
  head: () => seoHead('en', (t) => t.qifToExcel.metadata, {
    canonicalUrl: '/qif-to-excel',
    robots: 'index, follow',
    jsonLd: buildJsonLd(),
    social: { url: '/qif-to-excel', type: 'website' },
  }),
  component: QifToExcelPage,
})
