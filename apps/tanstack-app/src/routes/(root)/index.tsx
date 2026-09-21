import { createFileRoute } from '@tanstack/react-router'
import { Check, Database, EyeOff, FileSpreadsheet, Globe, Lock, Minus, Shield, Timer, FileDown } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@libs/react-shared/ui/accordion'
import { Badge } from '@libs/react-shared/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@libs/react-shared/ui/card'
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from '@libs/react-shared/ui/item'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@libs/react-shared/ui/tabs'
import { cn } from '@libs/ui/utils/cn'
import { useTranslation } from '@/hooks/use-translation'
import { getTranslations, safeBaseUrl, seoHead } from '@/lib/seo'
import { config } from '@config'
import { QboConverter } from '@/components/qbo/qbo-converter'
import { BREADCRUMB_ROW_HEIGHT } from '@/components/page-breadcrumb'
import { CtaSection } from '@/components/cta-section'
import { PageEntrance, Reveal } from '@/components/reveal'
import { ProseLink } from '@/components/prose-link'

// 优势卡片图标（8 张）
const iconMap = [Lock, FileSpreadsheet, Database, Shield, Globe, Timer, EyeOff, FileDown]

function buildJsonLd(lang: string) {
  const t = getTranslations(lang).home
  const siteUrl = safeBaseUrl()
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
        url: '/',
        type: 'website',
      },
    }),
  component: HomePage,
})

function HomePage() {
  const { t } = useTranslation()

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Hero: H1 + subtitle + converter tool */}
      <section className="border-b border-border">
        <div className="container px-4 py-12 md:px-6 md:py-16">
          {/*
            Every other public page renders a breadcrumb here. The homepage is the
            root and has none, so this spacer keeps its H1 at the same height as the
            H1 on the pages that do.
          */}
          <div className={cn('mb-8', BREADCRUMB_ROW_HEIGHT)} aria-hidden="true" />
          <PageEntrance className="mx-auto max-w-5xl text-center">
            <h1 className="text-center text-3xl font-bold leading-[1.15] tracking-tight text-foreground md:text-4xl lg:text-5xl">
              {t.home.hero.title}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              {t.home.hero.subtitle}
            </p>
            <div className="mx-auto mt-8 max-w-3xl">
              <QboConverter />
            </div>
          </PageEntrance>
        </div>
      </section>

      {/* How to Convert QBO to Excel */}
      <section className="border-b border-border bg-muted/40">
        <div className="container px-4 py-14 md:px-6 md:py-20">
          <Reveal className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.home.howTo.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.home.howTo.intro}</p>
            <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {t.home.howTo.steps.map((step: string, index: number) => (
                <li key={step}>
                  <Card className="h-full">
                    <CardHeader>
                      <Badge variant="secondary" className="size-8 p-0 font-mono">{index + 1}</Badge>
                      <CardTitle className="text-sm leading-relaxed">{step}</CardTitle>
                    </CardHeader>
                  </Card>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-muted-foreground">{t.home.howTo.closing}</p>
          </Reveal>
        </div>
      </section>

      {/* What is a QBO file */}
      <section className="border-b border-border">
        <div className="container px-4 py-14 md:px-6 md:py-20">
          <Reveal className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.home.whatIsQbo.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              {t.home.whatIsQbo.body}{' '}
              {t.home.whatIsQbo.bodyLink.lead}
              <ProseLink to={t.home.whatIsQbo.bodyLink.to}>{t.home.whatIsQbo.bodyLink.text}</ProseLink>
              {t.home.whatIsQbo.bodyLink.tail}
            </p>
          </Reveal>
        </div>
      </section>

      {/* What data is extracted */}
      <section className="border-b border-border bg-muted/40">
        <div className="container px-4 py-14 md:px-6 md:py-20">
          <Reveal className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.home.dataFields.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.home.dataFields.intro}</p>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {t.home.dataFields.fields.map((field: { name: string; desc: string }) => (
                <Item asChild key={field.name} variant="outline" size="sm">
                  <li>
                    <ItemMedia variant="icon">
                      <Check />
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>{field.name}</ItemTitle>
                      <ItemDescription className="line-clamp-none">{field.desc}</ItemDescription>
                    </ItemContent>
                  </li>
                </Item>
              ))}
            </ul>
            <p className="mt-6 text-muted-foreground">{t.home.dataFields.closing}</p>
          </Reveal>
        </div>
      </section>

      {/* Should I convert */}
      <section className="border-b border-border">
        <div className="container px-4 py-14 md:px-6 md:py-20">
          <Reveal className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.home.shouldConvert.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.home.shouldConvert.intro}</p>
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>{t.home.shouldConvert.whenTitle}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-3">
                    {t.home.shouldConvert.whenItems.map((item: string) => (
                      <Item asChild key={item} size="sm" className="p-0">
                        <li>
                          <ItemMedia variant="icon">
                            <Check />
                          </ItemMedia>
                          <ItemContent>
                            <ItemTitle className="font-normal text-muted-foreground">{item}</ItemTitle>
                          </ItemContent>
                        </li>
                      </Item>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>{t.home.shouldConvert.notTitle}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-3">
                    {t.home.shouldConvert.notItems.map((item: string) => (
                      <Item asChild key={item} size="sm" className="p-0">
                        <li>
                          <ItemMedia variant="icon">
                            <Minus />
                          </ItemMedia>
                          <ItemContent>
                            <ItemTitle className="font-normal text-muted-foreground">{item}</ItemTitle>
                          </ItemContent>
                        </li>
                      </Item>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </Reveal>
        </div>
      </section>

      {/* XLSX vs CSV */}
      <section className="border-b border-border bg-muted/40">
        <div className="container px-4 py-14 md:px-6 md:py-20">
          <Reveal className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.home.formatCompare.title}</h2>
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>{t.home.formatCompare.xlsxTitle}</CardTitle>
                  <CardDescription className="leading-relaxed">
                    {t.home.formatCompare.xlsx}{' '}
                    {t.home.formatCompare.xlsxLink.lead}
                    <ProseLink to={t.home.formatCompare.xlsxLink.to}>{t.home.formatCompare.xlsxLink.text}</ProseLink>
                    {t.home.formatCompare.xlsxLink.tail}
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>{t.home.formatCompare.csvTitle}</CardTitle>
                  <CardDescription className="leading-relaxed">
                    {t.home.formatCompare.csv}{' '}
                    {t.home.formatCompare.csvLink.lead}
                    <ProseLink to={t.home.formatCompare.csvLink.to}>{t.home.formatCompare.csvLink.text}</ProseLink>
                    {t.home.formatCompare.csvLink.tail}
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
            <p className="mt-6 text-muted-foreground">{t.home.formatCompare.judgment}</p>
          </Reveal>
        </div>
      </section>

      {/* Features cards */}
      <section id="features" className="border-b border-border">
        <div className="container px-4 py-16 md:px-6 md:py-24">
          <div className="mx-auto max-w-4xl">
            <Reveal className="mb-10">
              <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.home.features.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.home.features.subtitle}</p>
            </Reveal>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {t.home.features.items.map((feature: { title: string; description: string }, index: number) => {
                const Icon = iconMap[index % iconMap.length]
                return (
                  <Reveal key={feature.title} className="h-full" delay={(index % 2) * 0.08}>
                    <Card className="h-full">
                      <CardHeader>
                        <Icon className="size-6 text-chart-1" />
                        <CardTitle className="leading-relaxed">{feature.title}</CardTitle>
                        <CardDescription className="leading-relaxed">{feature.description}</CardDescription>
                      </CardHeader>
                    </Card>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Application features — interactive */}
      <section className="border-b border-border bg-muted/40">
        <div className="container px-4 py-16 md:px-6 md:py-24">
          <div className="mx-auto max-w-4xl">
            <Reveal className="mb-10">
              <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.home.appFeatures.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.home.appFeatures.subtitle}</p>
            </Reveal>
            {/*
              Every panel is mounted so all four descriptions and highlight lists stay in
              the SSR HTML.

              `data-[state=inactive]:hidden` is what hides the inactive panels. With
              `forceMount`, Radix does not hide them itself — it emits `hidden` in the
              server output and then drops the attribute on hydration. Removing that class
              stacks all four cards visibly.

              `data-[state=active]:block` beats the `hidden` attribute in the server
              output, which would otherwise leave the panel area blank until hydration.
            */}
            <Tabs defaultValue="0" orientation="vertical" className="grid gap-8 lg:grid-cols-12 lg:gap-10">
              <TabsList className="w-full items-stretch lg:col-span-4">
                {t.home.appFeatures.items.map((feature: { title: string }, index: number) => (
                  <TabsTrigger key={feature.title} value={String(index)} className="flex-col items-start py-5 pl-5 text-left">
                    <span className="font-mono text-xs">{String(index + 1).padStart(2, '0')}</span>
                    <span className="mt-1 block font-semibold">{feature.title}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
              {t.home.appFeatures.items.map((feature: { title: string; subtitle: string; description: string; highlights: string[] }, index: number) => (
                <TabsContent key={feature.title} value={String(index)} forceMount className="min-h-[22rem] lg:col-span-8 data-[state=active]:block data-[state=inactive]:hidden">
                  <Card className="h-full">
                    <CardHeader>
                      <p className="font-mono text-sm text-chart-1">{String(index + 1).padStart(2, '0')} — {feature.subtitle}</p>
                      <CardTitle className="text-2xl leading-relaxed">{feature.title}</CardTitle>
                      <CardDescription className="leading-relaxed">{feature.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                        {feature.highlights.map((highlight: string) => (
                          <Item asChild key={highlight} size="sm" className="p-0">
                            <li>
                              <ItemMedia variant="icon">
                                <Check />
                              </ItemMedia>
                              <ItemContent>
                                <ItemTitle className="font-normal">{highlight}</ItemTitle>
                              </ItemContent>
                            </li>
                          </Item>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </div>
      </section>

      {/* Roadmap + formats and features */}
      <section className="border-b border-border">
        <div className="container px-4 py-12 md:px-6 md:py-16">
          <Reveal className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.home.roadmap.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.home.roadmap.body}</p>
          </Reveal>
          {/*
            The chip strip used to be its own section, with a tint and a border, and its
            label was an H3 sitting under no H2. It reads as the tail of this section.
          */}
          <Reveal className="mx-auto mt-10 max-w-4xl">
            <p className="mb-5 text-sm font-medium text-muted-foreground">{t.home.techStack.title}</p>
            <div className="flex flex-wrap gap-2">
              {t.home.techStack.items.map((tech: string) => (
                <Badge key={tech} variant="outline" className="px-3 py-1.5 font-mono text-sm">{tech}</Badge>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-border bg-muted/40">
        <div className="container px-4 py-12 md:px-6 md:py-16">
          <Reveal className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.home.faq.title}</h2>
            {/*
              Every answer starts open, so the whole FAQ is readable without a click — and
              the server renders them all as open, which is what puts the answers in the
              HTML for crawlers. No `forceMount` is needed for that: the SSR state comes
              from `defaultValue`, and Radix marks a collapsed panel with `hidden` itself.
            */}
            <Accordion
              type="multiple"
              defaultValue={t.home.faq.items.map((_: { question: string }, index: number) => String(index))}
              className="mt-8 border border-border px-5"
            >
              {t.home.faq.items.map((item: { question: string; answer: string }, index: number) => (
                <AccordionItem key={index} value={String(index)}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-muted-foreground">{item.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <CtaSection {...t.home.cta} />
    </div>
  )
}
