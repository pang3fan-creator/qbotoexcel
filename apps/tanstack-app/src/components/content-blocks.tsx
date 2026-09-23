import { Check, type LucideIcon } from 'lucide-react'
import type { ComponentProps } from 'react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@libs/react-shared/ui/accordion'
import { Badge } from '@libs/react-shared/ui/badge'
import { Card, CardDescription, CardHeader, CardTitle } from '@libs/react-shared/ui/card'
import { Item, ItemContent, ItemMedia, ItemTitle } from '@libs/react-shared/ui/item'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@libs/react-shared/ui/table'
import { cn } from '@libs/ui/utils/cn'
import { ProseLink } from '@/components/prose-link'

/**
 * The blocks the public content pages share.
 *
 * These were copy-pasted per page until the copies drifted — the FAQ comment alone
 * existed in three files, and the FAQ width had to be changed in two of them by hand.
 * Everything here has at least two call sites. The homepage's one-off blocks
 * (dataFields, the shouldConvert and formatCompare card pairs, the feature grid, the
 * Tabs section) stay in index.tsx.
 */

/**
 * One section of a content page: the bottom border, an optional tint, the vertical
 * padding, and the 896px column every content section uses.
 *
 * The hero does not use this — it is wider and its padding is what positions the H1.
 */
export function Section({ tint = 'plain', className, children, ...props }: ComponentProps<'section'> & { tint?: 'plain' | 'muted' }) {
  return (
    <section className={cn('border-b border-border', tint === 'muted' && 'bg-muted/40', className)} {...props}>
      <div className="container px-4 py-14 md:px-6 md:py-20">
        <div className="mx-auto max-w-4xl">{children}</div>
      </div>
    </section>
  )
}

/** Numbered step cards. `compact` keeps the title at body size when it is the whole card. */
export function NumberedCards({ items, columns = 3, compact = false }: {
  items: Array<{ title: string; body?: string }>
  columns?: 2 | 3
  compact?: boolean
}) {
  return (
    <ol className={cn('mt-8 grid grid-cols-1 gap-4', columns === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3')}>
      {items.map((item, index) => (
        <li key={item.title}>
          <Card className="h-full">
            <CardHeader>
              <Badge variant="secondary" className="size-8 p-0 font-mono">{index + 1}</Badge>
              <CardTitle className={cn('leading-relaxed', compact && 'text-sm')}>{item.title}</CardTitle>
              {item.body && <CardDescription className="leading-relaxed">{item.body}</CardDescription>}
            </CardHeader>
          </Card>
        </li>
      ))}
    </ol>
  )
}

/** A checklist. `columns={2}` lays the items out in a two-column grid. */
export function IconList({ items, icon: Icon = Check, columns = 1, className, emphasis = false }: {
  items: string[]
  icon?: LucideIcon
  columns?: 1 | 2
  className?: string
  /**
   * Keep the icon in the accent colour and the label at full contrast, instead of the
   * muted boxed-icon treatment. Use it where the list itself is the selling point — the
   * pricing cards — rather than supporting detail.
   */
  emphasis?: boolean
}) {
  return (
    <ul className={cn(columns === 2 ? 'grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2' : 'flex flex-col gap-3', className)}>
      {items.map((item) => (
        <Item asChild key={item} size="sm" className="p-0">
          <li>
            <ItemMedia variant={emphasis ? 'default' : 'icon'} className={cn(emphasis && 'text-chart-1')}>
              <Icon />
            </ItemMedia>
            <ItemContent>
              <ItemTitle className={cn('font-normal', !emphasis && 'text-muted-foreground')}>{item}</ItemTitle>
            </ItemContent>
          </li>
        </Item>
      ))}
    </ul>
  )
}

/** Title-and-body cards in a two-column grid. */
export function PointCards({ points, className }: {
  points: Array<{ title: string; body: string }>
  className?: string
}) {
  return (
    <div className={cn('mt-8 grid gap-4 md:grid-cols-2', className)}>
      {points.map((point) => (
        <Card key={point.title} className="h-full">
          <CardHeader>
            <CardTitle>{point.title}</CardTitle>
            <CardDescription className="leading-relaxed">{point.body}</CardDescription>
          </CardHeader>
        </Card>
      ))}
    </div>
  )
}

/** The field guide table. `whitespace-normal` on the description cell keeps a phone from scrolling sideways. */
export function FieldTable({ columnLabel, valueLabel, rows }: {
  columnLabel: string
  valueLabel: string
  rows: Array<{ field: string; description: string }>
}) {
  return (
    <div className="mt-8 border border-border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="px-4 py-3">{columnLabel}</TableHead>
            <TableHead className="px-4 py-3">{valueLabel}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.field}>
              <TableCell className="px-4 py-3 font-medium text-foreground">{row.field}</TableCell>
              <TableCell className="px-4 py-3 whitespace-normal text-muted-foreground">{row.description}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

/**
 * An attributed source note: prose that wraps one outbound link, rendered as the tail of
 * the section or table whose claim it supports.
 *
 * The link is deliberately followed rather than `nofollow`-ed — it is an editorial
 * citation to the source of a claim, not a paid placement or a directory badge.
 */
export function CitedSource({ lead, text, tail, href }: {
  lead: string
  text: string
  tail: string
  href: string
}) {
  return (
    <p className="mt-4 text-sm text-muted-foreground">
      {lead}
      <a
        href={href}
        target="_blank"
        rel="noopener"
        className="underline underline-offset-4 transition-colors hover:text-foreground"
      >
        {text}
      </a>
      {tail}
    </p>
  )
}

/**
 * The output figures the tool pages share, rendered as the tail of the section that
 * describes the output rather than as a section of its own.
 *
 * That placement is deliberate: every page alternates its section tints, so inserting a
 * new `<Section>` would flip the tint of every section below it. An H3 under the
 * existing H2 keeps one heading level per section and changes no tint.
 */
export function OutputSpecs({ title, intro, columnLabel, valueLabel, rows, source }: {
  title: string
  intro: string
  columnLabel: string
  valueLabel: string
  rows: Array<{ field: string; description: string }>
  source: { lead: string; text: string; tail: string; href: string }
}) {
  return (
    <>
      <h3 className="mt-12 text-xl font-semibold text-foreground">{title}</h3>
      <p className="mt-3 leading-relaxed text-muted-foreground">{intro}</p>
      <FieldTable columnLabel={columnLabel} valueLabel={valueLabel} rows={rows} />
      <CitedSource {...source} />
    </>
  )
}

/** The FAQ, with every answer open. */
export function FaqAccordion({ items, className }: {
  items: Array<{ question: string; answer: string; answerLink?: { text: string; tail?: string; to: string } }>
  className?: string
}) {
  return (
    /*
      Every answer starts open, so the whole FAQ is readable without a click — and the
      server renders them all as open, which is what puts the answers in the HTML for
      crawlers. No `forceMount` is needed for that: the SSR state comes from
      `defaultValue`, and Radix marks a collapsed panel with `hidden` itself.
    */
    <Accordion
      type="multiple"
      defaultValue={items.map((_, index) => String(index))}
      className={cn('mt-8 border border-border px-5', className)}
    >
      {items.map((item, index) => (
        <AccordionItem key={index} value={String(index)}>
          <AccordionTrigger>{item.question}</AccordionTrigger>
          <AccordionContent>
            <p className="text-muted-foreground">
              {item.answer}
              {item.answerLink && (
                <>
                  <ProseLink to={item.answerLink.to}>{item.answerLink.text}</ProseLink>
                  {item.answerLink.tail}
                </>
              )}
            </p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
