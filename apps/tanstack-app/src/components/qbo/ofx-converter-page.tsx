import { Check } from 'lucide-react'
import { QboConverter } from '@/components/qbo/qbo-converter'
import { PageBreadcrumb } from '@/components/page-breadcrumb'
import { CtaSection } from '@/components/cta-section'
import { PageEntrance, Reveal } from '@/components/reveal'
import { ProseLink } from '@/components/prose-link'
import { PAGE_PATHS, breadcrumbTrail } from '@/lib/breadcrumbs'
import { useTranslation } from '@/hooks/use-translation'

interface FormatPoint {
  title: string
  body: string
}

interface FormatFaqItem {
  question: string
  answer: string
  /**
   * Optional inline link that closes the answer. `answer` ends exactly where the link
   * starts, so the sentence reads as one piece of prose rather than a link dump. The
   * destination travels with the copy, same as every other body link on the site.
   */
  answerLink?: { text: string; tail?: string; to: string }
}

interface FieldGuideRow {
  field: string
  description: string
}

interface WorkflowStep {
  title: string
  body: string
}

const OFX_EXTENSIONS = ['.ofx']

export function OfxConverterPage() {
  const { t } = useTranslation()
  const page = t.formatPages.ofxToExcel
  const trail = breadcrumbTrail(t, PAGE_PATHS.ofxToExcel)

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
              <QboConverter
                outputFocus="xlsx"
                accept=".ofx"
                extensions={OFX_EXTENSIONS}
                copy={page.converter}
              />
            </div>
          </PageEntrance>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container px-4 py-14 md:px-6 md:py-20">
          <Reveal className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{page.howTo.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              {page.howTo.intro}{' '}
              {page.howTo.introLink.lead}
              <ProseLink to={page.howTo.introLink.to}>{page.howTo.introLink.text}</ProseLink>
              {page.howTo.introLink.tail}
            </p>
            <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {page.howTo.steps.map((step: string, index: number) => (
                <li key={step} className="border border-border p-5">
                  <span className="flex size-8 items-center justify-center rounded-full bg-chart-1 font-mono text-sm font-semibold text-background">{index + 1}</span>
                  <span className="mt-4 block text-sm leading-relaxed text-foreground">{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-muted-foreground">{page.howTo.closing}</p>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border bg-muted/40">
        <div className="container px-4 py-14 md:px-6 md:py-20">
          <Reveal className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16">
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
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container px-4 py-14 md:px-6 md:py-20">
          <Reveal className="mx-auto max-w-4xl">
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
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container px-4 py-14 md:px-6 md:py-20">
          <Reveal className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{page.fieldGuide.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{page.fieldGuide.intro}</p>
            <div className="mt-8 overflow-hidden rounded-lg border border-border">
              <table className="w-full text-left text-sm">
                <thead className="bg-muted/40">
                  <tr>
                    <th className="px-4 py-3 font-semibold text-foreground">{page.fieldGuide.columnLabel}</th>
                    <th className="px-4 py-3 font-semibold text-foreground">{page.fieldGuide.valueLabel}</th>
                  </tr>
                </thead>
                <tbody>
                  {page.fieldGuide.rows.map((row: FieldGuideRow) => (
                    <tr key={row.field} className="border-t border-border">
                      <td className="px-4 py-3 font-medium text-foreground">{row.field}</td>
                      <td className="px-4 py-3 text-muted-foreground">{row.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border bg-muted/40">
        <div className="container px-4 py-14 md:px-6 md:py-20">
          <Reveal className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{page.excelWorkflow.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{page.excelWorkflow.intro}</p>
            <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              {page.excelWorkflow.steps.map((step: WorkflowStep, index: number) => (
                <li key={step.title} className="border border-border p-5">
                  <span className="flex size-8 items-center justify-center rounded-full bg-chart-1 font-mono text-sm font-semibold text-background">{index + 1}</span>
                  <span className="mt-4 block text-sm font-semibold text-foreground">{step.title}</span>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border bg-muted/40">
        <div className="container px-4 py-14 md:px-6 md:py-20">
          <Reveal className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{page.faq.title}</h2>
            <div className="mt-8 space-y-4">
              {page.faq.items.map((item: FormatFaqItem) => (
                <details key={item.question} className="rounded-lg border border-border p-4">
                  <summary className="cursor-pointer font-semibold text-foreground">{item.question}</summary>
                  <p className="mt-2 text-muted-foreground">
                    {item.answer}
                    {item.answerLink && (
                      <>
                        <ProseLink to={item.answerLink.to}>{item.answerLink.text}</ProseLink>
                        {item.answerLink.tail}
                      </>
                    )}
                  </p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaSection {...page.cta} />
    </div>
  )
}
