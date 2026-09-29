import { createFileRoute } from '@tanstack/react-router'
import { getTranslations, safeBaseUrl, seoHead } from '@/lib/seo'
import { breadcrumbTrail } from '@/lib/breadcrumbs'
import { pageGraph } from '@/lib/json-ld'
import { FormatPage } from '@/components/qbo/format-page'
import { qifToCsv } from '@libs/i18n/locales/format-pages/qif-to-csv'
import { qifToCsvHead } from '@libs/i18n/locales/format-pages/qif-to-csv-head'
import type { ConversionResult } from '@/components/qbo/qbo-converter'
import { QIF_EXTENSIONS } from '@/lib/qbo/extensions'
import { parseQif, qifHeaders } from '@/lib/qbo/qif'

/**
 * How this page reads a file, and which columns it writes.
 *
 * The shared reader handles the OFX family, and a QIF is not one of those, so this page supplies
 * its own. The headers come from the same place for the same reason: QIF has a category and no
 * transaction type, and its account column exists only when the file names an account, so this
 * page writes a set of columns no other page writes. That set is the same one /qif-to-excel
 * writes; what differs between them is the file the reader ends up with, not the columns in it.
 */
function parseQifFile(text: string): ConversionResult {
  const { transactions, investment } = parseQif(text)
  return { transactions, headers: qifHeaders(transactions), investment }
}

function buildJsonLd() {
  const t = getTranslations('en')
  const page = qifToCsvHead
  return pageGraph({
    siteUrl: safeBaseUrl(),
    path: '/qif-to-csv',
    title: page.hero.title,
    datePublished: '2026-09-29',
    dateModified: '2026-09-29',
    faqItems: page.faq.items,
    trail: breadcrumbTrail(t, '/qif-to-csv') ?? [],
  })
}

export const Route = createFileRoute('/(root)/qif-to-csv')({
  head: () => seoHead('en', () => qifToCsvHead.metadata, {
    canonicalUrl: '/qif-to-csv',
    robots: 'index, follow',
    jsonLd: buildJsonLd(),
    social: { url: '/qif-to-csv', type: 'website' },
  }),
  component: QifToCsvPage,
})

function QifToCsvPage() {
  return (
    <FormatPage
      format="qifToCsv"
      page={qifToCsv}
      outputFocus="csv"
      extensions={QIF_EXTENSIONS}
      parse={parseQifFile}
      sections={['howTo', 'format', 'fieldGuide', 'troubleshooting', 'excelWorkflow', 'useCases', 'about', 'faq']}
    />
  )
}
