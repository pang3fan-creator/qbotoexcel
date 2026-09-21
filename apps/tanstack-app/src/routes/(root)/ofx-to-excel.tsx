import { createFileRoute } from '@tanstack/react-router'
import { config } from '@config'
import { getTranslations, safeBaseUrl, seoHead } from '@/lib/seo'
import { OfxConverterPage } from '@/components/qbo/ofx-converter-page'

function buildJsonLd() {
  const page = getTranslations('en').formatPages.ofxToExcel
  const siteUrl = safeBaseUrl()
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: page.hero.title,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Any',
        url: `${siteUrl}/ofx-to-excel`,
        datePublished: '2026-09-21',
        dateModified: '2026-09-21',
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
    ],
  }
}

export const Route = createFileRoute('/(root)/ofx-to-excel')({
  head: () => seoHead('en', (t) => t.formatPages.ofxToExcel.metadata, {
    canonicalUrl: '/ofx-to-excel',
    robots: 'index, follow',
    jsonLd: buildJsonLd(),
    social: { url: '/ofx-to-excel', type: 'website' },
  }),
  component: OfxConverterPage,
})
