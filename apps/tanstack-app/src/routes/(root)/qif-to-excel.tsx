import { createFileRoute } from '@tanstack/react-router'
import { getTranslations, safeBaseUrl, seoHead } from '@/lib/seo'
import { breadcrumbTrail } from '@/lib/breadcrumbs'
import { pageGraph } from '@/lib/json-ld'
import { FormatPage } from '@/components/qbo/format-page'
import { qifToExcel } from '@libs/i18n/locales/format-pages/qif-to-excel'
import { qifToExcelHead } from '@libs/i18n/locales/format-pages/qif-to-excel-head'
import type { ConversionResult } from '@/components/qbo/qbo-converter'
import { QIF_EXTENSIONS } from '@/lib/qbo/extensions'
import { parseQif, qifHeaders } from '@/lib/qbo/qif'

/**
 * How this page reads a file, and which columns it writes.
 *
 * The shared reader handles the OFX family, and a QIF is not one of those, so this page supplies
 * its own. The headers come from the same place for the same reason: QIF has a category and no
 * transaction type, and its account column exists only when the file names an account, so this
 * page writes a set of columns no other page writes.
 */
function parseQifFile(text: string): ConversionResult {
  const { transactions, investment } = parseQif(text)
  return { transactions, headers: qifHeaders(transactions), investment }
}

function buildJsonLd() {
  const t = getTranslations('en')
  const page = qifToExcelHead
  return pageGraph({
    siteUrl: safeBaseUrl(),
    path: '/qif-to-excel',
    title: page.hero.title,
    datePublished: '2026-09-28',
    dateModified: '2026-09-28',
    faqItems: page.faq.items,
    trail: breadcrumbTrail(t, '/qif-to-excel') ?? [],
  })
}

export const Route = createFileRoute('/(root)/qif-to-excel')({
  head: () => seoHead('en', () => qifToExcelHead.metadata, {
    canonicalUrl: '/qif-to-excel',
    robots: 'index, follow',
    jsonLd: buildJsonLd(),
    social: { url: '/qif-to-excel', type: 'website' },
  }),
  component: QifToExcelPage,
})

function QifToExcelPage() {
  return (
    <FormatPage
      format="qifToExcel"
      page={qifToExcel}
      outputFocus="xlsx"
      extensions={QIF_EXTENSIONS}
      parse={parseQifFile}
      sections={['howTo', 'about', 'fieldGuide', 'format', 'useCases', 'troubleshooting', 'faq']}
    />
  )
}
