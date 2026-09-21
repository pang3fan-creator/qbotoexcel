import { createFileRoute } from '@tanstack/react-router'
import { config } from '@config'
import { getTranslations, safeBaseUrl, seoHead } from '@/lib/seo'
import { useTranslation } from '@/hooks/use-translation'
import { QboConverter } from '@/components/qbo/qbo-converter'

const OFX_EXTENSIONS = ['.ofx']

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
  component: OfxToExcelPage,
})

function OfxToExcelPage() {
  const { t } = useTranslation()
  const page = t.formatPages.ofxToExcel

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <section className="border-b border-border">
        <div className="container px-4 py-12 md:px-6 md:py-16">
          <div className="mx-auto max-w-5xl text-center">
            <h1 className="text-3xl font-bold leading-[1.15] tracking-tight text-foreground md:text-4xl lg:text-5xl">
              {page.hero.title}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              {page.hero.subtitle}
            </p>
            <div className="mx-auto mt-8 max-w-3xl text-left">
              <QboConverter
                outputFocus="xlsx"
                accept=".ofx"
                extensions={OFX_EXTENSIONS}
                copy={page.converter}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
