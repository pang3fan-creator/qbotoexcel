import { createFileRoute } from '@tanstack/react-router'
import { getTranslations, safeBaseUrl, seoHead } from '@/lib/seo'
import { breadcrumbTrail } from '@/lib/breadcrumbs'
import { pageGraph } from '@/lib/json-ld'
import { FormatPage } from '@/components/qbo/format-page'
import { ofxToXlsx } from '@libs/i18n/locales/format-pages/ofx-to-xlsx'
import { ofxToXlsxHead } from '@libs/i18n/locales/format-pages/ofx-to-xlsx-head'
import { OFX_EXTENSIONS } from '@/lib/qbo/extensions'

function buildJsonLd() {
  const t = getTranslations('en')
  const page = ofxToXlsxHead
  return pageGraph({
    siteUrl: safeBaseUrl(),
    path: '/ofx-to-xlsx',
    title: page.hero.title,
    datePublished: '2026-09-26',
    dateModified: '2026-09-26',
    faqItems: page.faq.items,
    trail: breadcrumbTrail(t, '/ofx-to-xlsx') ?? [],
  })
}

export const Route = createFileRoute('/(root)/ofx-to-xlsx')({
  head: () => seoHead('en', () => ofxToXlsxHead.metadata, {
    canonicalUrl: '/ofx-to-xlsx',
    robots: 'index, follow',
    jsonLd: buildJsonLd(),
    social: { url: '/ofx-to-xlsx', type: 'website' },
  }),
  component: OfxToXlsxPage,
})

function OfxToXlsxPage() {
  return (
    <FormatPage
      format="ofxToXlsx"
      page={ofxToXlsx}
      outputFocus="xlsx"
      extensions={OFX_EXTENSIONS}
      sections={['howTo', 'about', 'useCases', 'format', 'fieldGuide', 'excelWorkflow', 'faq']}
      outputSpecsUnder="fieldGuide"
    />
  )
}
