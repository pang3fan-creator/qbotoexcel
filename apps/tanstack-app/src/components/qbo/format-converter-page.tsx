import { Link } from '@tanstack/react-router'
import { ArrowRight, Check } from 'lucide-react'
import { Button } from '@libs/react-shared/ui/button'
import { QboConverter, type QboOutputFocus } from '@/components/qbo/qbo-converter'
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
              <QboConverter outputFocus={outputFocus} />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container px-4 py-14 md:px-6 md:py-20">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{page.howTo.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{page.howTo.intro}</p>
            <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {page.howTo.steps.map((step: string, index: number) => (
                <li key={step} className="border border-border p-5">
                  <span className="flex size-8 items-center justify-center rounded-full bg-chart-1 font-mono text-sm font-semibold text-background">{index + 1}</span>
                  <span className="mt-4 block text-sm leading-relaxed text-foreground">{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-muted-foreground">{page.howTo.closing}</p>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-muted/40">
        <div className="container px-4 py-14 md:px-6 md:py-20">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{page.about.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{page.about.body}</p>
            </div>
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{page.useCases.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{page.useCases.intro}</p>
              <ul className="mt-6 space-y-3">
                {page.useCases.items.map((item: string) => (
                  <li key={item} className="flex items-start gap-2.5 text-muted-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-chart-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container px-4 py-14 md:px-6 md:py-20">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{page.format.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{page.format.body}</p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {page.format.points.map((point: FormatPoint) => (
                <div key={point.title} className="border border-border p-6">
                  <h3 className="text-lg font-semibold text-foreground">{point.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{point.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {isCsv && (
        <>
          <section className="border-b border-border">
            <div className="container px-4 py-14 md:px-6 md:py-20">
              <div className="mx-auto max-w-4xl">
                <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.formatPages.qboToCsv.troubleshooting.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.formatPages.qboToCsv.troubleshooting.intro}</p>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  {t.formatPages.qboToCsv.troubleshooting.items.map((point: FormatPoint) => (
                    <div key={point.title} className="border border-border p-6">
                      <h3 className="text-lg font-semibold text-foreground">{point.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{point.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
          <section className="border-b border-border bg-muted/40">
            <div className="container px-4 py-14 md:px-6 md:py-20">
              <div className="mx-auto max-w-4xl">
                <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.formatPages.qboToCsv.scenarios.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.formatPages.qboToCsv.scenarios.intro}</p>
                <div className="mt-6 space-y-4">
                  {t.formatPages.qboToCsv.scenarios.items.map((item: string) => (
                    <p key={item} className="text-lg leading-relaxed text-muted-foreground">{item}</p>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {isXlsx && (
        <>
          <section className="border-b border-border">
            <div className="container px-4 py-14 md:px-6 md:py-20">
              <div className="mx-auto max-w-4xl">
                <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.formatPages.qboToXlsx.fieldGuide.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.formatPages.qboToXlsx.fieldGuide.intro}</p>
                <div className="mt-8 overflow-hidden rounded-lg border border-border">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-muted/40">
                      <tr>
                        <th className="px-4 py-3 font-semibold text-foreground">{t.formatPages.qboToXlsx.fieldGuide.columnLabel}</th>
                        <th className="px-4 py-3 font-semibold text-foreground">{t.formatPages.qboToXlsx.fieldGuide.valueLabel}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {t.formatPages.qboToXlsx.fieldGuide.rows.map((row: FieldGuideRow) => (
                        <tr key={row.field} className="border-t border-border">
                          <td className="px-4 py-3 font-medium text-foreground">{row.field}</td>
                          <td className="px-4 py-3 text-muted-foreground">{row.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>
          <section className="border-b border-border bg-muted/40">
            <div className="container px-4 py-14 md:px-6 md:py-20">
              <div className="mx-auto max-w-4xl">
                <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.formatPages.qboToXlsx.excelWorkflow.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.formatPages.qboToXlsx.excelWorkflow.intro}</p>
                <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {t.formatPages.qboToXlsx.excelWorkflow.steps.map((step: WorkflowStep, index: number) => (
                    <li key={step.title} className="border border-border p-5">
                      <span className="flex size-8 items-center justify-center rounded-full bg-chart-1 font-mono text-sm font-semibold text-background">{index + 1}</span>
                      <span className="mt-4 block text-sm font-semibold text-foreground">{step.title}</span>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        </>
      )}

      <section className="border-b border-border bg-muted/40">
        <div className="container px-4 py-14 md:px-6 md:py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{page.faq.title}</h2>
            <div className="mt-8 space-y-4">
              {page.faq.items.map((item: FormatFaqItem) => (
                <details key={item.question} className="rounded-lg border border-border p-4">
                  <summary className="cursor-pointer font-semibold text-foreground">{item.question}</summary>
                  <p className="mt-2 text-muted-foreground">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container px-4 py-10 md:px-6 md:py-14">
          <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4">
            <p className="font-semibold text-foreground">{page.related.title}</p>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-foreground">{page.related.home}</Link>
              {!isCsv && (
                <Link to="/qbo-to-csv" className="hover:text-foreground">{page.related.csv}</Link>
              )}
              {!isXlsx && (
                <Link to="/qbo-to-xlsx" className="hover:text-foreground">{page.related.xlsx}</Link>
              )}
              <Link to="/ofx-to-excel" className="hover:text-foreground">{page.related.ofx}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="container px-4 py-14 md:px-6 md:py-18">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{page.cta.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-primary-foreground/75">{page.cta.subtitle}</p>
            <div className="mt-8">
              <Button size="lg" variant="secondary" asChild>
                <a href="#converter">{page.cta.button}<ArrowRight className="ml-1 size-4" /></a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
