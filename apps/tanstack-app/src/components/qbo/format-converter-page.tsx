import { Check } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@libs/react-shared/ui/accordion'
import { Badge } from '@libs/react-shared/ui/badge'
import { Card, CardDescription, CardHeader, CardTitle } from '@libs/react-shared/ui/card'
import { Item, ItemContent, ItemMedia, ItemTitle } from '@libs/react-shared/ui/item'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@libs/react-shared/ui/table'
import { QboConverter, type QboOutputFocus } from '@/components/qbo/qbo-converter'
import { PageBreadcrumb } from '@/components/page-breadcrumb'
import { CtaSection } from '@/components/cta-section'
import { PageEntrance, Reveal } from '@/components/reveal'
import { ProseLink } from '@/components/prose-link'
import { PAGE_PATHS, breadcrumbTrail } from '@/lib/breadcrumbs'
import { useTranslation } from '@/hooks/use-translation'

export type QboFormatPage = 'qboToCsv' | 'qboToXlsx'

interface FormatPoint {
  title: string
  body: string
}

interface FormatFaqItem {
  question: string
  answer: string
}

interface FieldGuideRow {
  field: string
  description: string
}

interface WorkflowStep {
  title: string
  body: string
}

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

      <section className="border-b border-border bg-muted/40">
        <div className="container px-4 py-14 md:px-6 md:py-20">
          <Reveal className="mx-auto max-w-4xl">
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
            <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {page.howTo.steps.map((step: string, index: number) => (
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
            <p className="mt-6 text-muted-foreground">{page.howTo.closing}</p>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container px-4 py-14 md:px-6 md:py-20">
          <Reveal className="mx-auto max-w-4xl">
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
        </div>
      </section>

      <section className="border-b border-border bg-muted/40">
        <div className="container px-4 py-14 md:px-6 md:py-20">
          <Reveal className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{page.useCases.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{page.useCases.intro}</p>
            <ul className="mt-6 flex flex-col gap-3">
              {page.useCases.items.map((item: string) => (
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
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container px-4 py-14 md:px-6 md:py-20">
          <Reveal className="mx-auto max-w-4xl">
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
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {page.format.points.map((point: FormatPoint) => (
                <Card key={point.title} className="h-full">
                  <CardHeader>
                    <CardTitle>{point.title}</CardTitle>
                    <CardDescription className="leading-relaxed">{point.body}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/*
        CSV and XLSX each contribute exactly two sections here, which is what keeps the
        tint alternation (hero untinted, then alternating, CTA on primary) landing on the
        same rhythm for both pages. Adding or removing a section in one branch alone would
        flip every tint below it on that page only.
      */}
      {isCsv && (
        <>
          <section className="border-b border-border bg-muted/40">
            <div className="container px-4 py-14 md:px-6 md:py-20">
              <Reveal className="mx-auto max-w-4xl">
                <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.formatPages.qboToCsv.troubleshooting.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.formatPages.qboToCsv.troubleshooting.intro}</p>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  {t.formatPages.qboToCsv.troubleshooting.items.map((point: FormatPoint) => (
                    <Card key={point.title} className="h-full">
                      <CardHeader>
                        <CardTitle>{point.title}</CardTitle>
                        <CardDescription className="leading-relaxed">{point.body}</CardDescription>
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              </Reveal>
            </div>
          </section>
          <section className="border-b border-border">
            <div className="container px-4 py-14 md:px-6 md:py-20">
              <Reveal className="mx-auto max-w-4xl">
                <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.formatPages.qboToCsv.scenarios.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.formatPages.qboToCsv.scenarios.intro}</p>
                <div className="mt-6 flex flex-col gap-4">
                  {t.formatPages.qboToCsv.scenarios.items.map((item: string) => (
                    <p key={item} className="text-lg leading-relaxed text-muted-foreground">{item}</p>
                  ))}
                </div>
              </Reveal>
            </div>
          </section>
        </>
      )}

      {isXlsx && (
        <>
          <section className="border-b border-border bg-muted/40">
            <div className="container px-4 py-14 md:px-6 md:py-20">
              <Reveal className="mx-auto max-w-4xl">
                <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.formatPages.qboToXlsx.fieldGuide.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.formatPages.qboToXlsx.fieldGuide.intro}</p>
                <div className="mt-8 border border-border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="px-4 py-3">{t.formatPages.qboToXlsx.fieldGuide.columnLabel}</TableHead>
                        <TableHead className="px-4 py-3">{t.formatPages.qboToXlsx.fieldGuide.valueLabel}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {t.formatPages.qboToXlsx.fieldGuide.rows.map((row: FieldGuideRow) => (
                        <TableRow key={row.field}>
                          <TableCell className="px-4 py-3 font-medium text-foreground">{row.field}</TableCell>
                          <TableCell className="px-4 py-3 whitespace-normal text-muted-foreground">{row.description}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </Reveal>
            </div>
          </section>
          <section className="border-b border-border">
            <div className="container px-4 py-14 md:px-6 md:py-20">
              <Reveal className="mx-auto max-w-4xl">
                <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.formatPages.qboToXlsx.excelWorkflow.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.formatPages.qboToXlsx.excelWorkflow.intro}</p>
                <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {t.formatPages.qboToXlsx.excelWorkflow.steps.map((step: WorkflowStep, index: number) => (
                    <li key={step.title}>
                      <Card className="h-full">
                        <CardHeader>
                          <Badge variant="secondary" className="size-8 p-0 font-mono">{index + 1}</Badge>
                          <CardTitle>{step.title}</CardTitle>
                          <CardDescription className="leading-relaxed">{step.body}</CardDescription>
                        </CardHeader>
                      </Card>
                    </li>
                  ))}
                </ol>
              </Reveal>
            </div>
          </section>
        </>
      )}

      <section className="border-b border-border bg-muted/40">
        <div className="container px-4 py-14 md:px-6 md:py-20">
          <Reveal className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{page.faq.title}</h2>
            {/*
              Every answer starts open, so the whole FAQ is readable without a click — and
              the server renders them all as open, which is what puts the answers in the
              HTML for crawlers. No `forceMount` is needed for that: the SSR state comes
              from `defaultValue`, and Radix marks a collapsed panel with `hidden` itself.
            */}
            <Accordion
              type="multiple"
              defaultValue={page.faq.items.map((_: FormatFaqItem, index: number) => String(index))}
              className="mt-8 border border-border px-5"
            >
              {page.faq.items.map((item: FormatFaqItem, index: number) => (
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

      <CtaSection {...page.cta} />
    </div>
  )
}
