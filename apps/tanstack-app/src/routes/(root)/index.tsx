import { createFileRoute, Link } from '@tanstack/react-router'
import { Check, Database, EyeOff, FileSpreadsheet, Globe, Lock, Minus, Shield, Timer, FileDown } from 'lucide-react'
import { Badge } from '@libs/react-shared/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@libs/react-shared/ui/card'
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from '@libs/react-shared/ui/item'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@libs/react-shared/ui/tabs'
import { cn } from '@libs/ui/utils/cn'
import { useTranslation } from '@/hooks/use-translation'
import { getTranslations, safeBaseUrl, seoHead } from '@/lib/seo'
import { PAGE_PATHS } from '@/lib/breadcrumbs'
import { pageGraph } from '@/lib/json-ld'
import { config } from '@config'
import { QboConverter } from '@/components/qbo/qbo-converter'
import { BREADCRUMB_ROW_HEIGHT } from '@/components/page-breadcrumb'
import { CtaSection } from '@/components/cta-section'
import { PageEntrance, Reveal } from '@/components/reveal'
import { ProseLink } from '@/components/prose-link'
import { CitedSource, FaqAccordion, IconList, NumberedCards, OutputSpecs, Section } from '@/components/content-blocks'

// 优势卡片图标（8 张）
const iconMap = [Lock, FileSpreadsheet, Database, Shield, Globe, Timer, EyeOff, FileDown]

/** The tools index: family order (QBO, OFX, QFX, QIF, CSV), every non-home converter page.
 *  Paths reuse PAGE_PATHS (the site's one path table), checked by `satisfies` so a bad key
 *  fails at compile time instead of 404ing at runtime. */
const toolIndexOrder = [
  'qboToCsv', 'qboToXlsx', 'qboToPdf',
  'ofxToExcel', 'ofxToCsv', 'ofxToXlsx',
  'qfxToExcel', 'qfxToPdf',
  'qifToExcel', 'qifToCsv', 'qifToPdf',
  'csvToQif',
] as const satisfies readonly (keyof typeof PAGE_PATHS)[]

function buildJsonLd(lang: string) {
  const t = getTranslations(lang).home
  return pageGraph({
    siteUrl: safeBaseUrl(),
    path: '',
    title: t.hero.title,
    datePublished: '2026-09-01',
    dateModified: '2026-10-17',
    faqItems: t.faq.items,
  })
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
      {/* The hero stays hand-written: it is wider than a content section, and its padding
          is what positions the H1 to match every other page. */}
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

      <Section tint="muted">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.home.howTo.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.home.howTo.intro}</p>
          <NumberedCards compact items={t.home.howTo.steps.map((step: string) => ({ title: step }))} />
          <p className="mt-6 text-muted-foreground">{t.home.howTo.closing}</p>
        </Reveal>
      </Section>

      <Section>
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.home.whatIsQbo.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {t.home.whatIsQbo.body}{' '}
            {t.home.whatIsQbo.bodyLink.lead}
            <ProseLink to={t.home.whatIsQbo.bodyLink.to}>{t.home.whatIsQbo.bodyLink.text}</ProseLink>
            {t.home.whatIsQbo.bodyLink.tail}
          </p>
          <CitedSource {...t.home.whatIsQbo.citation} />
        </Reveal>
      </Section>

      <Section tint="muted">
        <Reveal>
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
          <OutputSpecs {...t.outputSpecs} />
        </Reveal>
      </Section>

      <Section>
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.home.shouldConvert.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.home.shouldConvert.intro}</p>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            <Card className="h-full">
              <CardHeader>
                <CardTitle>{t.home.shouldConvert.whenTitle}</CardTitle>
              </CardHeader>
              <CardContent>
                <IconList items={t.home.shouldConvert.whenItems} />
              </CardContent>
            </Card>
            <Card className="h-full">
              <CardHeader>
                <CardTitle>{t.home.shouldConvert.notTitle}</CardTitle>
              </CardHeader>
              <CardContent>
                <IconList icon={Minus} items={t.home.shouldConvert.notItems} />
              </CardContent>
            </Card>
          </div>
        </Reveal>
      </Section>

      <Section tint="muted">
        <Reveal>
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
      </Section>

      <Section id="features">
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
      </Section>

      <Section tint="muted">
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
                  <IconList columns={2} items={feature.highlights} />
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </Section>

      <Section>
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.home.roadmap.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.home.roadmap.body}</p>
        </Reveal>
        {/*
          The chip strip used to be its own section, with a tint and a border, and its
          label was an H3 sitting under no H2. It reads as the tail of this section.
        */}
        <Reveal className="mt-10">
          <p className="mb-5 text-sm font-medium text-muted-foreground">{t.home.techStack.title}</p>
          <div className="flex flex-wrap gap-2">
            {t.home.techStack.items.map((tech: string) => (
              <Badge key={tech} variant="outline" className="px-3 py-1.5 font-mono text-sm">{tech}</Badge>
            ))}
          </div>
        </Reveal>
      </Section>

      <Section tint="muted">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.home.faq.title}</h2>
          <FaqAccordion items={t.home.faq.items} />
        </Reveal>
      </Section>

      {/*
        The tools index: one card per converter, the whole card an anchor, each carrying its
        own one-line description (content-profile's homepage-ceiling exception, 2026-10-17).
        It sits between the FAQ and the CTA on a plain band — the CTA keeps the bottom, and
        the chrome links in the footer and header name the pages; this block is the one that
        recommends them.
      */}
      <Section>
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.home.toolsIndex.title}</h2>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {toolIndexOrder.map((key) => {
              const item = t.home.toolsIndex.items[key]
              return (
                <Item key={key} asChild variant="outline" size="sm" className="hover:border-primary/50 hover:bg-accent/30">
                  <Link to={PAGE_PATHS[key]}>
                    <ItemContent>
                      <ItemTitle className="font-semibold group-hover/item:text-primary">{t.breadcrumbs[key]}</ItemTitle>
                      <ItemDescription>{item}</ItemDescription>
                    </ItemContent>
                  </Link>
                </Item>
              )
            })}
          </div>
        </Reveal>
      </Section>

      <CtaSection {...t.home.cta} />
    </div>
  )
}
