import { QboConverter, type QboOutputFocus } from '@/components/qbo/qbo-converter'
import { PageBreadcrumb } from '@/components/page-breadcrumb'
import { CtaSection } from '@/components/cta-section'
import { PageEntrance, Reveal } from '@/components/reveal'
import { ProseLink } from '@/components/prose-link'
import { CitedSource, FaqAccordion, FieldTable, IconList, NumberedCards, OutputSpecs, PointCards, Section } from '@/components/content-blocks'
import { PAGE_PATHS, breadcrumbTrail } from '@/lib/breadcrumbs'
import { useTranslation } from '@/hooks/use-translation'

export type QboFormatPage = 'qboToCsv' | 'qboToXlsx'

interface FormatPageProps {
  format: QboFormatPage
  outputFocus: QboOutputFocus
}

export function FormatConverterPage({ format, outputFocus }: FormatPageProps) {
  const { t } = useTranslation()
  const page = t.formatPages[format]
  const isCsv = format === 'qboToCsv'
  const isXlsx = format === 'qboToXlsx'
  const trail = breadcrumbTrail(t, PAGE_PATHS[format])

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* The hero stays hand-written: it is wider than a content section, and its padding
          is what positions the H1 to match every other page. */}
      <section className="border-b border-border">
        <div className="container px-4 py-12 md:px-6 md:py-16">
          <PageEntrance className="mx-auto max-w-5xl text-center">
            <div className="mb-8">
              <PageBreadcrumb trail={trail} className="justify-center" />
            </div>
            <h1 className="text-3xl font-bold leading-[1.15] tracking-tight text-foreground md:text-4xl lg:text-5xl">
              {page.hero.title}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              {page.hero.subtitle}
            </p>
            <div className="mx-auto mt-8 max-w-3xl text-left">
              <QboConverter outputFocus={outputFocus} />
            </div>
          </PageEntrance>
        </div>
      </section>

      <Section tint="muted">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{page.howTo.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {page.howTo.intro}{' '}
            {page.howTo.introLink && (
              <>
                {page.howTo.introLink.lead}
                <ProseLink to={page.howTo.introLink.to}>{page.howTo.introLink.text}</ProseLink>
                {page.howTo.introLink.tail}
              </>
            )}
          </p>
          <NumberedCards compact items={page.howTo.steps.map((step: string) => ({ title: step }))} />
          <p className="mt-6 text-muted-foreground">{page.howTo.closing}</p>
        </Reveal>
      </Section>

      <Section>
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{page.about.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {page.about.body}{' '}
            {page.about.bodyLink && (
              <>
                {page.about.bodyLink.lead}
                <ProseLink to={page.about.bodyLink.to}>{page.about.bodyLink.text}</ProseLink>
                {page.about.bodyLink.tail}
              </>
            )}
          </p>
        </Reveal>
      </Section>

      <Section tint="muted">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{page.useCases.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{page.useCases.intro}</p>
          <IconList className="mt-6" items={page.useCases.items} />
        </Reveal>
      </Section>

      <Section>
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{page.format.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {page.format.body}{' '}
            {page.format.bodyLink && (
              <>
                {page.format.bodyLink.lead}
                <ProseLink to={page.format.bodyLink.to}>{page.format.bodyLink.text}</ProseLink>
                {page.format.bodyLink.tail}
              </>
            )}
          </p>
          <PointCards points={page.format.points} />
          {/* The xlsx-only citation for the container format. It lives inside this shared
              section so both branches still contribute the same number of sections. */}
          {isXlsx && <CitedSource {...t.formatPages.qboToXlsx.citation} />}
          <OutputSpecs {...t.outputSpecs} />
        </Reveal>
      </Section>

      {/*
        CSV and XLSX each contribute exactly two sections here, which is what keeps the
        tint alternation (hero untinted, then alternating, CTA on primary) landing on the
        same rhythm for both pages. Adding or removing a section in one branch alone would
        flip every tint below it on that page only.
      */}
      {isCsv && (
        <>
          <Section tint="muted">
            <Reveal>
              <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.formatPages.qboToCsv.troubleshooting.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.formatPages.qboToCsv.troubleshooting.intro}</p>
              <PointCards points={t.formatPages.qboToCsv.troubleshooting.items} />
              <CitedSource {...t.formatPages.qboToCsv.troubleshooting.citation} />
            </Reveal>
          </Section>
          <Section>
            <Reveal>
              <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.formatPages.qboToCsv.scenarios.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.formatPages.qboToCsv.scenarios.intro}</p>
              <div className="mt-6 flex flex-col gap-4">
                {t.formatPages.qboToCsv.scenarios.items.map((item: string) => (
                  <p key={item} className="text-lg leading-relaxed text-muted-foreground">{item}</p>
                ))}
              </div>
            </Reveal>
          </Section>
        </>
      )}

      {isXlsx && (
        <>
          <Section tint="muted">
            <Reveal>
              <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.formatPages.qboToXlsx.fieldGuide.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.formatPages.qboToXlsx.fieldGuide.intro}</p>
              <FieldTable
                columnLabel={t.formatPages.qboToXlsx.fieldGuide.columnLabel}
                valueLabel={t.formatPages.qboToXlsx.fieldGuide.valueLabel}
                rows={t.formatPages.qboToXlsx.fieldGuide.rows}
              />
            </Reveal>
          </Section>
          <Section>
            <Reveal>
              <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.formatPages.qboToXlsx.excelWorkflow.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.formatPages.qboToXlsx.excelWorkflow.intro}</p>
              <NumberedCards columns={2} items={t.formatPages.qboToXlsx.excelWorkflow.steps} />
            </Reveal>
          </Section>
        </>
      )}

      <Section tint="muted">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{page.faq.title}</h2>
          <FaqAccordion items={page.faq.items} />
        </Reveal>
      </Section>

      <CtaSection {...page.cta} />
    </div>
  )
}
