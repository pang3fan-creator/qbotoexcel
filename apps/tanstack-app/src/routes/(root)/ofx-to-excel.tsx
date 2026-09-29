import { createFileRoute } from '@tanstack/react-router'
import { getTranslations, safeBaseUrl, seoHead } from '@/lib/seo'
import { breadcrumbTrail } from '@/lib/breadcrumbs'
import { pageGraph } from '@/lib/json-ld'
import { FormatPage } from '@/components/qbo/format-page'
import { ofxToExcel } from '@libs/i18n/locales/format-pages/ofx-to-excel'
import { ofxToExcelHead } from '@libs/i18n/locales/format-pages/ofx-to-excel-head'
import { OFX_EXTENSIONS } from '@/lib/qbo/extensions'

function buildJsonLd() {
  const t = getTranslations('en')
  const page = ofxToExcelHead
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
  head: () => seoHead('en', () => ofxToExcelHead.metadata, {
    canonicalUrl: '/ofx-to-excel',
    robots: 'index, follow',
    jsonLd: buildJsonLd(),
    social: { url: '/ofx-to-excel', type: 'website' },
  }),
  component: OfxToExcelPage,
})

function OfxToExcelPage() {
  return (
    <FormatPage
      format="ofxToExcel"
      page={ofxToExcel}
      outputFocus="xlsx"
      extensions={OFX_EXTENSIONS}
      sections={['howTo', 'about', 'useCases', 'format', 'fieldGuide', 'excelWorkflow', 'faq']}
      outputSpecsUnder="fieldGuide"
    />
  )
}
