import { createFileRoute } from '@tanstack/react-router'
import { getTranslations, safeBaseUrl, seoHead } from '@/lib/seo'
import { breadcrumbTrail } from '@/lib/breadcrumbs'
import { pageGraph } from '@/lib/json-ld'
import { FormatPage } from '@/components/qbo/format-page'
import { csvToQif } from '@libs/i18n/locales/format-pages/csv-to-qif'
import { csvToQifHead } from '@libs/i18n/locales/format-pages/csv-to-qif-head'
import { CsvToQifTool } from '@/components/tools/csv-to-qif-tool'
import { useTranslation } from '@/hooks/use-translation'

function buildJsonLd() {
  const t = getTranslations('en')
  const page = csvToQifHead
  return pageGraph({
    siteUrl: safeBaseUrl(),
    path: '/csv-to-qif',
    title: page.hero.title,
    datePublished: '2026-09-28',
    dateModified: '2026-09-28',
    faqItems: page.faq.items,
    trail: breadcrumbTrail(t, '/csv-to-qif') ?? [],
  })
}

export const Route = createFileRoute('/(root)/csv-to-qif')({
  head: () => seoHead('en', () => csvToQifHead.metadata, {
    canonicalUrl: '/csv-to-qif',
    robots: 'index, follow',
    jsonLd: buildJsonLd(),
    social: { url: '/csv-to-qif', type: 'website' },
  }),
  component: CsvToQifPage,
})

/**
 * The one page here that runs the other way, so it is the one page that brings its own tool.
 *
 * Its section list is its own: no use-cases block, and the column table sits second rather than
 * after an explanation of the format. The order is the order this page's reader needs, which is
 * not the order a page about reading a QIF needs.
 */
function CsvToQifPage() {
  const { t } = useTranslation()
  return (
    <FormatPage
      format="csvToQif"
      page={csvToQif}
      sections={['howTo', 'fieldGuide', 'about', 'format', 'troubleshooting', 'faq']}
      converter={<CsvToQifTool copy={t.csvToQif.tool} />}
    />
  )
}
