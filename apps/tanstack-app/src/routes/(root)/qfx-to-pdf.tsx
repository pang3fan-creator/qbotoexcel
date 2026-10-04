import { createFileRoute } from '@tanstack/react-router'
import { getTranslations, safeBaseUrl, seoHead } from '@/lib/seo'
import { breadcrumbTrail } from '@/lib/breadcrumbs'
import { pageGraph } from '@/lib/json-ld'
import { FormatPage } from '@/components/qbo/format-page'
import { isInvestmentStatement, parseStatementFile, parseStatementMeta } from '@/lib/qbo/converter'
import { qfxToPdf } from '@libs/i18n/locales/format-pages/qfx-to-pdf'
import { qfxToPdfHead } from '@libs/i18n/locales/format-pages/qfx-to-pdf-head'
import { OFX_EXTENSIONS } from '@/lib/qbo/extensions'

/**
 * This page's own parse: the statement rows plus the wrapper's own facts, which the PDF's
 * header and balance column draw from. The shared converter's default parse returns rows only,
 * so the PDF pages bring their own — the prop was built for exactly this. A QFX file reads
 * through the same statement parser as an OFX or QBO file: it is Intuit's dialect of the
 * format, so the records are the same.
 */
const parseWithMeta = (text: string) => ({
  transactions: parseStatementFile(text),
  investment: isInvestmentStatement(text),
  meta: parseStatementMeta(text),
})

function buildJsonLd() {
  const t = getTranslations('en')
  const page = qfxToPdfHead
  return pageGraph({
    siteUrl: safeBaseUrl(),
    path: '/qfx-to-pdf',
    title: page.hero.title,
    datePublished: '2026-10-04',
    dateModified: '2026-10-04',
    faqItems: page.faq.items,
    trail: breadcrumbTrail(t, '/qfx-to-pdf') ?? [],
  })
}

export const Route = createFileRoute('/(root)/qfx-to-pdf')({
  head: () => seoHead('en', () => qfxToPdfHead.metadata, {
    canonicalUrl: '/qfx-to-pdf',
    robots: 'index, follow',
    jsonLd: buildJsonLd(),
    social: { url: '/qfx-to-pdf', type: 'website' },
  }),
  component: QfxToPdfPage,
})

function QfxToPdfPage() {
  return (
    <FormatPage
      format="qfxToPdf"
      page={qfxToPdf}
      outputFocus="pdf"
      parse={parseWithMeta}
      extensions={OFX_EXTENSIONS}
      sections={['howTo', 'about', 'format', 'useCases', 'troubleshooting', 'faq']}
    />
  )
}
