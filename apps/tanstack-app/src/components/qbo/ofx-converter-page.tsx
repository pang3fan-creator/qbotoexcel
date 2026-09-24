import { QboConverter } from '@/components/qbo/qbo-converter'
import { PageBreadcrumb } from '@/components/page-breadcrumb'
import { CtaSection } from '@/components/cta-section'
import { PageEntrance, Reveal } from '@/components/reveal'
import { ProseLink } from '@/components/prose-link'
import { CitedSource, FaqAccordion, FieldTable, IconList, NumberedCards, OutputSpecs, PointCards, Section } from '@/components/content-blocks'
import { PAGE_PATHS, breadcrumbTrail } from '@/lib/breadcrumbs'
import { OFX_EXTENSIONS, acceptAttribute } from '@/lib/qbo/extensions'
import { useTranslation } from '@/hooks/use-translation'

const OFX_ACCEPT = acceptAttribute(OFX_EXTENSIONS)

export function OfxConverterPage() {
  const { t } = useTranslation()
  const page = t.formatPages.ofxToExcel
  const trail = breadcrumbTrail(t, PAGE_PATHS.ofxToExcel)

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
              <QboConverter
                outputFocus="xlsx"
                accept={OFX_ACCEPT}
                extensions={OFX_EXTENSIONS}
                copy={page.converter}
              />
            </div>
          </PageEntrance>
        </div>
      </section>

      <Section tint="muted">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{page.howTo.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {page.howTo.intro}{' '}
            {page.howTo.introLink.lead}
            <ProseLink to={page.howTo.introLink.to}>{page.howTo.introLink.text}</ProseLink>
            {page.howTo.introLink.tail}
          </p>
          <NumberedCards compact items={page.howTo.steps.map((step: string) => ({ title: step }))} />
          <p className="mt-6 text-muted-foreground">{page.howTo.closing}</p>
        </Reveal>
      </Section>

      <Section>
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{page.about.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{page.about.body}</p>
          <CitedSource {...page.about.citation} />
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
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{page.format.body}</p>
          <PointCards points={page.format.points} />
        </Reveal>
      </Section>

      <Section tint="muted">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{page.fieldGuide.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{page.fieldGuide.intro}</p>
          <FieldTable
            columnLabel={page.fieldGuide.columnLabel}
            valueLabel={page.fieldGuide.valueLabel}
            rows={page.fieldGuide.rows}
          />
          <OutputSpecs {...t.outputSpecs} />
        </Reveal>
      </Section>

      <Section>
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{page.excelWorkflow.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{page.excelWorkflow.intro}</p>
          <NumberedCards columns={2} items={page.excelWorkflow.steps} />
        </Reveal>
      </Section>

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
