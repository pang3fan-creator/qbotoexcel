import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Check, Database, EyeOff, FileSpreadsheet, Globe, Lock, Shield, Timer, FileDown } from 'lucide-react'
import { Button } from '@libs/react-shared/ui/button'
import { cn } from '@libs/ui/utils/cn'
import { useTranslation } from '@/hooks/use-translation'
import { getTranslations, seoHead } from '@/lib/seo'
import { config } from '@config'
import { QboConverter } from '@/components/qbo/qbo-converter'

// 优势卡片图标（8 张）
const iconMap = [Lock, FileSpreadsheet, Database, Shield, Globe, Timer, EyeOff, FileDown]

const fadeUp = { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } } as const

function buildJsonLd(lang: string) {
  const t = getTranslations(lang).home
  const siteUrl = config.app.baseUrl
  const brand = config.app.name
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: brand,
        url: siteUrl,
        logo: { '@type': 'ImageObject', url: `${siteUrl}/logo.svg` },
      },
      {
        '@type': 'SoftwareApplication',
        name: t.hero.title,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Any',
        url: siteUrl,
        datePublished: '2026-09-01',
        dateModified: '2026-09-09',
        publisher: {
          '@type': 'Organization',
          name: brand,
          url: siteUrl,
        },
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      {
        '@type': 'FAQPage',
        mainEntity: t.faq.items.map((item: { question: string; answer: string }) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  }
}

export const Route = createFileRoute('/(root)/')({
  head: () =>
    seoHead('en', (t) => t.home.metadata, {
      jsonLd: buildJsonLd('en'),
      canonicalUrl: '/',
      robots: 'index, follow',
      social: {
        ogTitle: `${getTranslations('en').home.hero.title} | ${config.app.name}`,
        url: `${config.app.baseUrl}/`,
        type: 'website',
      },
    }),
  component: HomePage,
})

function HomePage() {
  const { t } = useTranslation()
  const [activeFeature, setActiveFeature] = useState(0)
  const activeItem = t.home.appFeatures.items[activeFeature]

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Hero: H1 + subtitle + converter tool */}
      <section className="border-b border-border">
        <div className="container px-4 py-12 md:px-6 md:py-16">
          <motion.div
            className="mx-auto max-w-5xl text-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-center text-3xl font-bold leading-[1.15] tracking-tight text-foreground md:text-4xl lg:text-5xl">
              {t.home.hero.title}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              {t.home.hero.subtitle}
            </p>
            <div className="mx-auto mt-8 max-w-3xl">
              <QboConverter />
            </div>
          </motion.div>
        </div>
      </section>

      {/* How to Convert QBO to Excel */}
      <section className="border-b border-border">
        <div className="container px-4 py-14 md:px-6 md:py-20">
          <motion.div className="mx-auto max-w-5xl" {...fadeUp} transition={{ duration: 0.5 }}>
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.home.howTo.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.home.howTo.intro}</p>
            <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {t.home.howTo.steps.map((step: string, index: number) => (
                <li key={step} className="border border-border p-5">
                  <span className="flex size-8 items-center justify-center rounded-full bg-chart-1 font-mono text-sm font-semibold text-background">
                    {index + 1}
                  </span>
                  <span className="mt-4 block text-sm leading-relaxed text-foreground">{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-muted-foreground">{t.home.howTo.closing}</p>
          </motion.div>
        </div>
      </section>

      {/* What is a QBO file + What data is extracted */}
      <section className="border-b border-border bg-muted/40">
        <div className="container px-4 py-14 md:px-6 md:py-20">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16">
            <motion.div {...fadeUp} transition={{ duration: 0.5 }}>
              <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.home.whatIsQbo.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.home.whatIsQbo.body}</p>
            </motion.div>

            <motion.div {...fadeUp} transition={{ duration: 0.5 }}>
              <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.home.dataFields.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.home.dataFields.intro}</p>
              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {t.home.dataFields.fields.map((field: { name: string; desc: string }) => (
                  <li key={field.name} className="flex items-start gap-2.5 rounded-md border border-border p-3">
                    <Check className="mt-0.5 size-4 shrink-0 text-chart-1" />
                    <span className="text-sm text-foreground">
                      <span className="font-semibold">{field.name}</span>
                      <span className="text-muted-foreground"> — {field.desc}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-muted-foreground">{t.home.dataFields.closing}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Should I convert */}
      <section className="border-b border-border">
        <div className="container px-4 py-14 md:px-6 md:py-20">
          <motion.div className="mx-auto max-w-6xl" {...fadeUp} transition={{ duration: 0.5 }}>
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.home.shouldConvert.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.home.shouldConvert.intro}</p>
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="border border-border p-6">
                <h3 className="text-lg font-semibold text-foreground">{t.home.shouldConvert.whenTitle}</h3>
                <ul className="mt-4 space-y-2.5">
                  {t.home.shouldConvert.whenItems.map((item: string) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-chart-1" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border border-border p-6">
                <h3 className="text-lg font-semibold text-foreground">{t.home.shouldConvert.notTitle}</h3>
                <ul className="mt-4 space-y-2.5">
                  {t.home.shouldConvert.notItems.map((item: string) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-0.5 size-4 shrink-0 rounded-full border border-border" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* XLSX vs CSV */}
      <section className="border-b border-border bg-muted/40">
        <div className="container px-4 py-14 md:px-6 md:py-20">
          <motion.div className="mx-auto max-w-6xl" {...fadeUp} transition={{ duration: 0.5 }}>
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.home.formatCompare.title}</h2>
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="border border-border p-6 md:p-8">
                <h3 className="text-lg font-semibold text-foreground">{t.home.formatCompare.xlsxTitle}</h3>
                <p className="mt-2 text-muted-foreground">{t.home.formatCompare.xlsx}</p>
              </div>
              <div className="border border-border p-6 md:p-8">
                <h3 className="text-lg font-semibold text-foreground">{t.home.formatCompare.csvTitle}</h3>
                <p className="mt-2 text-muted-foreground">{t.home.formatCompare.csv}</p>
              </div>
            </div>
            <p className="mt-6 text-muted-foreground">{t.home.formatCompare.judgment}</p>
          </motion.div>
        </div>
      </section>

      {/* Related format pages */}
      <section className="border-b border-border">
        <div className="container px-4 py-10 md:px-6 md:py-14">
          <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4">
            <p className="font-semibold text-foreground">{t.home.related.title}</p>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <Link to="/qbo-to-csv" className="hover:text-foreground">{t.home.related.csv}</Link>
              <Link to="/qbo-to-xlsx" className="hover:text-foreground">{t.home.related.xlsx}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features cards */}
      <section id="features" className="border-b border-border">
        <div className="container px-4 py-16 md:px-6 md:py-24">
          <motion.div className="mb-10 max-w-2xl" {...fadeUp} transition={{ duration: 0.5 }}>
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.home.features.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.home.features.subtitle}</p>
          </motion.div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {t.home.features.items.map((feature: { title: string; description: string }, index: number) => {
              const Icon = iconMap[index % iconMap.length]
              return (
                <motion.div key={feature.title} className="min-h-52 border border-border p-6 transition-colors hover:border-foreground/25 md:p-7" {...fadeUp} transition={{ duration: 0.4, delay: (index % 2) * 0.08 }}>
                  <Icon className="size-6 text-chart-1" />
                  <h3 className="mt-5 text-lg font-semibold text-foreground">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Application features — interactive */}
      <section className="border-b border-border bg-muted/40">
        <div className="container px-4 py-16 md:px-6 md:py-24">
          <motion.div className="mb-10 max-w-2xl" {...fadeUp} transition={{ duration: 0.5 }}>
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.home.appFeatures.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.home.appFeatures.subtitle}</p>
          </motion.div>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="flex flex-col lg:col-span-4">
              {t.home.appFeatures.items.map((feature: { title: string }, index: number) => (
                <button key={feature.title} aria-pressed={activeFeature === index} onClick={() => setActiveFeature(index)} className={cn('border-l-2 py-5 pl-5 pr-3 text-left transition-colors', activeFeature === index ? 'border-chart-1 bg-background' : 'border-border hover:border-foreground/25')}>
                  <span className={cn('font-mono text-xs', activeFeature === index ? 'text-chart-1' : 'text-muted-foreground')}>{String(index + 1).padStart(2, '0')}</span>
                  <span className={cn('mt-1 block font-semibold', activeFeature === index ? 'text-foreground' : 'text-muted-foreground')}>{feature.title}</span>
                </button>
              ))}
            </div>
            <div className="lg:col-span-8">
              <motion.div key={activeFeature} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="min-h-[22rem] border border-border bg-background p-8 md:p-10">
                <p className="font-mono text-sm text-chart-1">{String(activeFeature + 1).padStart(2, '0')} — {activeItem.subtitle}</p>
                <h3 className="mt-3 text-2xl font-bold tracking-tight text-foreground">{activeItem.title}</h3>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{activeItem.description}</p>
                <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                  {activeItem.highlights.map((highlight: string) => (
                    <li key={highlight} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-chart-1" />
                      <span className="text-sm text-foreground">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="border-b border-border">
        <div className="container px-4 py-12 md:px-6 md:py-16">
          <motion.div className="mx-auto max-w-3xl" {...fadeUp} transition={{ duration: 0.5 }}>
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.home.roadmap.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.home.roadmap.body}</p>
          </motion.div>
        </div>
      </section>

      {/* Tech chips */}
      <section className="border-b border-border bg-muted/40">
        <div className="container px-4 py-8 md:px-6 md:py-10">
          <motion.h3 className="mb-5 text-center text-sm font-medium text-muted-foreground" {...fadeUp}>{t.home.techStack.title}</motion.h3>
          <motion.div className="flex flex-wrap justify-center gap-2" {...fadeUp}>
            {t.home.techStack.items.map((tech: string) => (
              <span key={tech} className="border border-border px-3 py-1.5 font-mono text-sm text-foreground">{tech}</span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-border">
        <div className="container px-4 py-12 md:px-6 md:py-16">
          <motion.div className="mx-auto max-w-3xl" {...fadeUp} transition={{ duration: 0.5 }}>
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.home.faq.title}</h2>
            <div className="mt-8 space-y-4">
              {t.home.faq.items.map((item: { question: string; answer: string }) => (
                <details key={item.question} className="rounded-lg border border-border p-4">
                  <summary className="cursor-pointer font-semibold text-foreground">{item.question}</summary>
                  <p className="mt-2 text-muted-foreground">{item.answer}</p>
                </details>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-primary text-primary-foreground">
        <div className="container px-4 py-16 md:px-6 md:py-20">
          <motion.div className="max-w-2xl" {...fadeUp} transition={{ duration: 0.5 }}>
            <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">{t.home.cta.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-primary-foreground/75">{t.home.cta.subtitle}</p>
            <div className="mt-8">
              <Button size="lg" variant="secondary" asChild>
                <a href="#converter">{t.home.cta.button}<ArrowRight className="ml-1 size-4" /></a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
