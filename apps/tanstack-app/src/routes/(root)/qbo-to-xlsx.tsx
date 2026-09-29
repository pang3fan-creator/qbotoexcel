import { createFileRoute } from '@tanstack/react-router'
import { getTranslations, safeBaseUrl, seoHead } from '@/lib/seo'
import { breadcrumbTrail } from '@/lib/breadcrumbs'
import { pageGraph } from '@/lib/json-ld'
import { FormatPage } from '@/components/qbo/format-page'
import { qboToXlsx } from '@libs/i18n/locales/format-pages/qbo-to-xlsx'
import { qboToXlsxHead } from '@libs/i18n/locales/format-pages/qbo-to-xlsx-head'

function buildJsonLd() {
  const t = getTranslations('en')
  const page = qboToXlsxHead
  return pageGraph({
    siteUrl: safeBaseUrl(),
    path: '/qbo-to-xlsx',
    title: page.hero.title,
    datePublished: '2026-09-09',
    dateModified: '2026-09-21',
    faqItems: page.faq.items,
    trail: breadcrumbTrail(t, '/qbo-to-xlsx') ?? [],
  })
}

export const Route = createFileRoute('/(root)/qbo-to-xlsx')({
  head: () => seoHead('en', () => qboToXlsxHead.metadata, {
    canonicalUrl: '/qbo-to-xlsx',
    robots: 'index, follow',
    jsonLd: buildJsonLd(),
    social: { url: '/qbo-to-xlsx', type: 'website' },
  }),
  component: QboToXlsxPage,
})

function QboToXlsxPage() {
  return (
    <FormatPage
      format="qboToXlsx"
      page={qboToXlsx}
      outputFocus="xlsx"
      sections={['howTo', 'about', 'useCases', 'format', 'fieldGuide', 'excelWorkflow', 'faq']}
      outputSpecsUnder="format"
    />
  )
}
