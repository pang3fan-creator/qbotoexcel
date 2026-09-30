import { createFileRoute } from '@tanstack/react-router'
import { getTranslations, safeBaseUrl, seoHead } from '@/lib/seo'
import { breadcrumbTrail } from '@/lib/breadcrumbs'
import { pageGraph } from '@/lib/json-ld'
import { FormatPage } from '@/components/qbo/format-page'
import { ofxToCsv } from '@libs/i18n/locales/format-pages/ofx-to-csv'
import { ofxToCsvHead } from '@libs/i18n/locales/format-pages/ofx-to-csv-head'
import { OFX_EXTENSIONS } from '@/lib/qbo/extensions'

function buildJsonLd() {
  const t = getTranslations('en')
  const page = ofxToCsvHead
  return pageGraph({
    siteUrl: safeBaseUrl(),
    path: '/ofx-to-csv',
    title: page.hero.title,
    datePublished: '2026-09-30',
    dateModified: '2026-09-30',
    faqItems: page.faq.items,
    trail: breadcrumbTrail(t, '/ofx-to-csv') ?? [],
  })
}

export const Route = createFileRoute('/(root)/ofx-to-csv')({
  head: () => seoHead('en', () => ofxToCsvHead.metadata, {
    canonicalUrl: '/ofx-to-csv',
    robots: 'index, follow',
    jsonLd: buildJsonLd(),
    social: { url: '/ofx-to-csv', type: 'website' },
  }),
  component: OfxToCsvPage,
})

function OfxToCsvPage() {
  return (
    <FormatPage
      format="ofxToCsv"
      page={ofxToCsv}
      outputFocus="csv"
      extensions={OFX_EXTENSIONS}
      sections={['howTo', 'about', 'format', 'fieldGuide', 'troubleshooting', 'useCases', 'faq']}
    />
  )
}
