import { createFileRoute } from '@tanstack/react-router'
import { getTranslations, safeBaseUrl, seoHead } from '@/lib/seo'
import { breadcrumbTrail } from '@/lib/breadcrumbs'
import { pageGraph } from '@/lib/json-ld'
import { FormatPage } from '@/components/qbo/format-page'
import { parseQif, qifHeaders } from '@/lib/qbo/qif'
import { qifToPdf } from '@libs/i18n/locales/format-pages/qif-to-pdf'
import { qifToPdfHead } from '@libs/i18n/locales/format-pages/qif-to-pdf-head'
import { QIF_EXTENSIONS } from '@/lib/qbo/extensions'
import type { ConversionResult } from '@/components/qbo/qbo-converter'

/**
 * This page's own parse: QIF is not a dialect of the statement formats, so it reads through
 * its own reader, which also decides the columns (QIF's own set: a category, no type, and an
 * account column only when the file names accounts). No meta rides along: QIF carries no
 * statement wrapper, which is why this page's register prints no balance and computes none.
 * The parse's shape mirrors the other QIF pages'.
 */
const parseQifFile = (text: string): ConversionResult => {
  const { transactions, investment } = parseQif(text)
  return { transactions, headers: qifHeaders(transactions), investment }
}

function buildJsonLd() {
  const t = getTranslations('en')
  const page = qifToPdfHead
  return pageGraph({
    siteUrl: safeBaseUrl(),
    path: '/qif-to-pdf',
    title: page.hero.title,
    datePublished: '2026-10-07',
    dateModified: '2026-10-07',
    faqItems: page.faq.items,
    trail: breadcrumbTrail(t, '/qif-to-pdf') ?? [],
  })
}

export const Route = createFileRoute('/(root)/qif-to-pdf')({
  head: () => seoHead('en', () => qifToPdfHead.metadata, {
    canonicalUrl: '/qif-to-pdf',
    robots: 'index, follow',
    jsonLd: buildJsonLd(),
    social: { url: '/qif-to-pdf', type: 'website' },
  }),
  component: QifToPdfPage,
})

function QifToPdfPage() {
  return (
    <FormatPage
      format="qifToPdf"
      page={qifToPdf}
      outputFocus="pdf"
      parse={parseQifFile}
      extensions={QIF_EXTENSIONS}
      sections={['howTo', 'about', 'format', 'useCases', 'troubleshooting', 'faq']}
    />
  )
}
