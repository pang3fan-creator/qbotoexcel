import type { ReactNode } from 'react'
import { QboConverter, type ConversionResult, type QboOutputFocus } from '@/components/qbo/qbo-converter'
import { CtaSection } from '@/components/cta-section'
import { Reveal } from '@/components/reveal'
import { ProseLink } from '@/components/prose-link'
import { CitedSource, FaqAccordion, FieldTable, IconList, NumberedCards, OutputSpecs, PointCards, Section } from '@/components/content-blocks'
import { ToolHero } from '@/components/tool-hero'
import { PAGE_PATHS, breadcrumbTrail } from '@/lib/breadcrumbs'
import type { FormatPageCopy, FormatPageKey } from '@libs/i18n/locales/format-pages'
import { useTranslation } from '@/hooks/use-translation'

/** The prose blocks a format page can be built from.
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
  /** Which page this is. Names the breadcrumb path, and pins `page` to this page's copy. */
  format: K
  /**
   * This page's own copy, imported by the route from `@libs/i18n/locales/format-pages`.
   *
   * It arrives as a prop rather than being read off `t` so that a page carries its own prose
   * and only its own: the eight pages' copy is 80 kB, and the entry chunk used to carry all
   * of it for every visitor, including the ones who never open a format page.
   */
  page: FormatPageCopy<K>
  /**
   * What the shared converter should offer to download. A page that brings its own tool leaves
   * this out, since the shared converter is then not rendered at all.
   */
  outputFocus?: QboOutputFocus
  /** This page's own blocks, in this page's own order. Only blocks this page has copy for. */
  sections: readonly PageSections<K>[]
  /** Accepted file extensions; they drive the input, the validation and the download name. */
  extensions?: string[]
  /**
   * How to read the file, when it is not an OFX/QBO statement.
   *
   * The default reader handles the OFX family; a page whose input is a different format
   * supplies its own. It also decides the output's columns, through the headers it returns —
   * which is how the QIF page writes a set of columns no other page writes.
   */
  parse?: (text: string) => ConversionResult
  /**
   * This page's own tool, when the shared converter is the wrong one for its direction.
   *
   * Every page that turns a statement into a table uses the shared converter. A page that goes
   * the other way has a different set of controls and supplies its own here; everything else on
   * the page, the hero and the sections around it, stays the same.
   */
  converter?: ReactNode
  /**
   * Renders the shared output-specs table as an H3 tail under this block, rather than as a
   * band of its own. Which block hosts it is the page's choice, as is leaving it out.
   */
  outputSpecsUnder?: Extract<PageSections<K>, 'format' | 'fieldGuide'>
}

/** The blocks a given page actually has copy for — a route cannot list a block it lacks. */
type PageSections<K extends FormatPageKey> = Extract<keyof FormatPageCopy<K>, FormatSection>

export function FormatPage<K extends FormatPageKey>({ format, page, outputFocus, sections, extensions, parse, converter, outputSpecsUnder }: FormatPageProps<K>) {
  const { t } = useTranslation()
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
      <ToolHero trail={trail} title={page.hero.title} subtitle={page.hero.subtitle}>
        {converter ?? <QboConverter outputFocus={outputFocus} extensions={extensions} copy={copy.converter} parse={parse} />}
      </ToolHero>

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
