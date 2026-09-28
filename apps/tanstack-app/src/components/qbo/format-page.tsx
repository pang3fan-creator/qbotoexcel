import { QboConverter, type QboOutputFocus } from '@/components/qbo/qbo-converter'
import { PageBreadcrumb } from '@/components/page-breadcrumb'
import { CtaSection } from '@/components/cta-section'
import { PageEntrance, Reveal } from '@/components/reveal'
import { ProseLink } from '@/components/prose-link'
import { CitedSource, FaqAccordion, FieldTable, IconList, NumberedCards, OutputSpecs, PointCards, Section } from '@/components/content-blocks'
import { PAGE_PATHS, breadcrumbTrail } from '@/lib/breadcrumbs'
import type { Translations } from '@libs/i18n'
import { useTranslation } from '@/hooks/use-translation'

/** The format pages this renderer serves. Each keeps its own route and its own copy. */
export type FormatPageKey = 'qboToCsv' | 'qboToXlsx' | 'ofxToExcel' | 'ofxToXlsx' | 'qfxToExcel'

/**
 * The prose blocks a format page can be built from.
 *
 * A page lists the ones it needs, once each, in the order it wants them — that list is
 * the page's outline, and two pages are free to share no structure at all. A listed block
 * with no copy on the page is dropped whole, band and all, so a page can leave a block in
 * the list while it still has nothing to say in it.
 */
export type FormatSection =
  | 'howTo'
  | 'about'
  | 'useCases'
  | 'format'
  | 'fieldGuide'
  | 'excelWorkflow'
  | 'troubleshooting'
  | 'scenarios'
  | 'faq'

/** An inline link carried by a paragraph: `lead` and the anchor, then `tail`. */
export interface ProseLinkSpec {
  lead?: string
  text: string
  tail?: string
  to: string
}

/**
 * A prose paragraph, optionally wrapping one internal link.
 *
 * Every paragraph on these pages renders through here, so any of them can carry a link
 * when the writing calls for one — and none of them has to.
 */
function Prose({ text, link, className }: { text: string; link?: ProseLinkSpec; className?: string }) {
  return (
    <p className={className ?? 'mt-4 text-lg leading-relaxed text-muted-foreground'}>
      {text}
      {link && (
        <>
          {' '}
          {link.lead}
          <ProseLink to={link.to}>{link.text}</ProseLink>
          {link.tail}
        </>
      )}
    </p>
  )
}

const HEADING = 'text-3xl font-bold tracking-tight text-foreground md:text-4xl'

interface FormatPageProps<K extends FormatPageKey> {
  /** Which copy block this page reads. */
  format: K
  outputFocus: QboOutputFocus
  /** This page's own blocks, in this page's own order. Only blocks this page has copy for. */
  sections: readonly PageSections<K>[]
  /** Accepted file extensions; they drive the input, the validation and the download name. */
  extensions?: string[]
  /**
   * Renders the shared output-specs table as an H3 tail under this block, rather than as a
   * band of its own. Which block hosts it is the page's choice, as is leaving it out.
   */
  outputSpecsUnder?: Extract<PageSections<K>, 'format' | 'fieldGuide'>
}

/** The blocks a given page actually has copy for — a route cannot list a block it lacks. */
type PageSections<K extends FormatPageKey> = Extract<keyof Translations['formatPages'][K], FormatSection>

export function FormatPage<K extends FormatPageKey>({ format, outputFocus, sections, extensions, outputSpecsUnder }: FormatPageProps<K>) {
  const { t } = useTranslation()
  const page = t.formatPages[format]
  /*
    The renderer dispatches on a runtime string, so the block lookup itself needs one cast.
    What the cast costs is bounded: `sections` is checked against this page's own keys, and
    every block that comes out is read through the shared Prose/block components.
  */
  const copy = page as Record<string, any>
  const trail = breadcrumbTrail(t, PAGE_PATHS[format])
  const blocks = sections.filter((type) => Boolean(copy[type]))

  function renderSection(type: PageSections<K>) {
    const block = copy[type]
    const specs = outputSpecsUnder === type ? <OutputSpecs {...t.outputSpecs} /> : null

    switch (type) {
      case 'howTo':
        return (
          <>
            <h2 className={HEADING}>{block.title}</h2>
            <Prose text={block.intro} link={block.introLink} />
            <NumberedCards compact items={block.steps.map((step: string) => ({ title: step }))} />
            <p className="mt-6 text-muted-foreground">{block.closing}</p>
          </>
        )

      case 'about':
        return (
          <>
            <h2 className={HEADING}>{block.title}</h2>
            <Prose text={block.body} link={block.bodyLink} />
            {block.citation && <CitedSource {...block.citation} />}
          </>
        )

      case 'useCases':
        return (
          <>
            <h2 className={HEADING}>{block.title}</h2>
            <Prose text={block.intro} link={block.introLink} />
            <IconList className="mt-6" items={block.items} />
          </>
        )

      case 'format':
        return (
          <>
            <h2 className={HEADING}>{block.title}</h2>
            <Prose text={block.body} link={block.bodyLink} />
            <PointCards points={block.points} />
            {block.citation && <CitedSource {...block.citation} />}
            {specs}
          </>
        )

      case 'fieldGuide':
        return (
          <>
            <h2 className={HEADING}>{block.title}</h2>
            <Prose text={block.intro} link={block.introLink} />
            <FieldTable columnLabel={block.columnLabel} valueLabel={block.valueLabel} rows={block.rows} />
            {specs}
          </>
        )

      case 'excelWorkflow':
        return (
          <>
            <h2 className={HEADING}>{block.title}</h2>
            <Prose text={block.intro} link={block.introLink} />
            <NumberedCards columns={2} items={block.steps} />
          </>
        )

      case 'troubleshooting':
        return (
          <>
            <h2 className={HEADING}>{block.title}</h2>
            <Prose text={block.intro} link={block.introLink} />
            <PointCards points={block.items} />
            {block.citation && <CitedSource {...block.citation} />}
          </>
        )

      case 'scenarios':
        return (
          <>
            <h2 className={HEADING}>{block.title}</h2>
            <Prose text={block.intro} link={block.introLink} />
            <div className="mt-6 flex flex-col gap-4">
              {block.items.map((item: string) => (
                <p key={item} className="text-lg leading-relaxed text-muted-foreground">{item}</p>
              ))}
            </div>
          </>
        )

      case 'faq':
        return (
          <>
            <h2 className={HEADING}>{block.title}</h2>
            <FaqAccordion items={block.items} />
          </>
        )
    }
  }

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
              <QboConverter outputFocus={outputFocus} extensions={extensions} copy={copy.converter} />
            </div>
          </PageEntrance>
        </div>
      </section>

      {/* The tint alternates down whatever list the page declared, so adding, dropping or
          reordering a block re-stripes the page by itself. No page has to match another's
          block count for its own rhythm to come out right. */}
      {blocks.map((type, index) => (
        <Section key={type} tint={index % 2 === 0 ? 'muted' : 'plain'}>
          <Reveal>{renderSection(type)}</Reveal>
        </Section>
      ))}

      <CtaSection {...page.cta} />
    </div>
  )
}
