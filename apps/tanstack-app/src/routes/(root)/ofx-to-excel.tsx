import { createFileRoute } from '@tanstack/react-router'
import { getTranslations, safeBaseUrl, seoHead } from '@/lib/seo'
import { breadcrumbTrail } from '@/lib/breadcrumbs'
import { pageGraph } from '@/lib/json-ld'
import { OfxConverterPage } from '@/components/qbo/ofx-converter-page'

function buildJsonLd() {
  const t = getTranslations('en')
  const page = t.formatPages.ofxToExcel
  return pageGraph({
    siteUrl: safeBaseUrl(),
    path: '/ofx-to-excel',
    title: page.hero.title,
    datePublished: '2026-09-21',
    dateModified: '2026-09-21',
    faqItems: page.faq.items,
    trail: breadcrumbTrail(t, '/ofx-to-excel') ?? [],
  })
}

export const Route = createFileRoute('/(root)/ofx-to-excel')({
  head: () => seoHead('en', (t) => t.formatPages.ofxToExcel.metadata, {
    canonicalUrl: '/ofx-to-excel',
    robots: 'index, follow',
    jsonLd: buildJsonLd(),
    social: { url: '/ofx-to-excel', type: 'website' },
  }),
  component: OfxToExcelPage,
})

function OfxToExcelPage() {
  return <OfxConverterPage format="ofxToExcel" />
}
