import { createFileRoute } from '@tanstack/react-router'
import { config } from '@config'
import { getTranslations, safeBaseUrl, seoHead } from '@/lib/seo'
import { breadcrumbJsonLd, breadcrumbTrail } from '@/lib/breadcrumbs'
import { FormatConverterPage } from '@/components/qbo/format-converter-page'

function buildJsonLd() {
  const t = getTranslations('en')
  const page = t.formatPages.qboToXlsx
  const siteUrl = safeBaseUrl()
  const trail = breadcrumbTrail(t, '/qbo-to-xlsx') ?? []
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: page.hero.title,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Any',
        url: `${siteUrl}/qbo-to-xlsx`,
        datePublished: '2026-09-09',
        dateModified: '2026-09-09',
        publisher: { '@type': 'Organization', name: config.app.name, url: siteUrl },
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faq.items.map((item: { question: string; answer: string }) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
      ...(trail.length ? [breadcrumbJsonLd(trail, siteUrl)] : []),
    ],
  }
}

export const Route = createFileRoute('/(root)/qbo-to-xlsx')({
  head: () => seoHead('en', (t) => t.formatPages.qboToXlsx.metadata, {
    canonicalUrl: '/qbo-to-xlsx',
    robots: 'index, follow',
    jsonLd: buildJsonLd(),
    social: { url: '/qbo-to-xlsx', type: 'website' },
  }),
  component: QboToXlsxPage,
})

function QboToXlsxPage() {
  return <FormatConverterPage format="qboToXlsx" outputFocus="xlsx" />
}
