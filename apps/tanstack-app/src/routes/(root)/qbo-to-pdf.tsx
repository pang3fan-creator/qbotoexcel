import { createFileRoute } from '@tanstack/react-router'
import { getTranslations, safeBaseUrl, seoHead } from '@/lib/seo'
import { breadcrumbTrail } from '@/lib/breadcrumbs'
import { pageGraph } from '@/lib/json-ld'
import { FormatPage } from '@/components/qbo/format-page'
import { isInvestmentStatement, parseStatementFile, parseStatementMeta } from '@/lib/qbo/converter'
import { qboToPdf } from '@libs/i18n/locales/format-pages/qbo-to-pdf'
import { qboToPdfHead } from '@libs/i18n/locales/format-pages/qbo-to-pdf-head'
import { QBO_EXTENSIONS } from '@/lib/qbo/extensions'

/**
 * This page's own parse: the statement rows plus the wrapper's own facts, which the PDF's
 * header and balance column draw from. The shared converter's default parse returns rows only,
 * so the PDF page brings its own — the prop was built for exactly this.
 */
const parseWithMeta = (text: string) => ({
  transactions: parseStatementFile(text),
  investment: isInvestmentStatement(text),
  meta: parseStatementMeta(text),
})

function buildJsonLd() {
  const t = getTranslations('en')
  const page = qboToPdfHead
  return pageGraph({
    siteUrl: safeBaseUrl(),
    path: '/qbo-to-pdf',
    title: page.hero.title,
    datePublished: '2026-10-04',
    dateModified: '2026-10-04',
    faqItems: page.faq.items,
    trail: breadcrumbTrail(t, '/qbo-to-pdf') ?? [],
  })
}

export const Route = createFileRoute('/(root)/qbo-to-pdf')({
  head: () => seoHead('en', () => qboToPdfHead.metadata, {
    canonicalUrl: '/qbo-to-pdf',
    robots: 'index, follow',
    jsonLd: buildJsonLd(),
    social: { url: '/qbo-to-pdf', type: 'website' },
  }),
  component: QboToPdfPage,
})

function QboToPdfPage() {
  return (
    <FormatPage
      format="qboToPdf"
      page={qboToPdf}
      outputFocus="pdf"
      parse={parseWithMeta}
      extensions={QBO_EXTENSIONS}
      sections={['howTo', 'about', 'format', 'fieldGuide', 'troubleshooting', 'useCases', 'faq']}
    />
  )
}
