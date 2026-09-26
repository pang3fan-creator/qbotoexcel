import { createFileRoute } from '@tanstack/react-router'
import { getTranslations, safeBaseUrl, seoHead } from '@/lib/seo'
import { breadcrumbTrail } from '@/lib/breadcrumbs'
import { pageGraph } from '@/lib/json-ld'
import { OfxConverterPage } from '@/components/qbo/ofx-converter-page'

function buildJsonLd() {
  const t = getTranslations('en')
  const page = t.formatPages.qfxToExcel
  return pageGraph({
    siteUrl: safeBaseUrl(),
    path: '/qfx-to-excel',
    title: page.hero.title,
    datePublished: '2026-09-26',
    dateModified: '2026-09-26',
    faqItems: page.faq.items,
    trail: breadcrumbTrail(t, '/qfx-to-excel') ?? [],
  })
}

export const Route = createFileRoute('/(root)/qfx-to-excel')({
  head: () => seoHead('en', (t) => t.formatPages.qfxToExcel.metadata, {
    canonicalUrl: '/qfx-to-excel',
    robots: 'index, follow',
    jsonLd: buildJsonLd(),
    social: { url: '/qfx-to-excel', type: 'website' },
  }),
  component: QfxToExcelPage,
})

function QfxToExcelPage() {
  return <OfxConverterPage format="qfxToExcel" />
}
