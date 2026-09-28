import type { ReactNode } from 'react'
import { PageBreadcrumb } from '@/components/page-breadcrumb'
import { PageEntrance } from '@/components/reveal'
import type { Crumb } from '@/lib/breadcrumbs'

/**
 * The top of every tool page: breadcrumb, H1, optional subtitle, then the tool itself.
 *
 * Shared rather than copied, because this band is what makes the tool pages read as one
 * product — and its padding is what positions the H1 identically from page to page. What sits
 * *below* the hero is each page's own business.
 *
 * The tool arrives as children rather than being named here: these pages share a place to put
 * a converter, not a converter. A page whose tool needs a wider column or a subtitle can say
 * so without touching another page.
 */
export function ToolHero({ trail, title, subtitle, children }: {
  trail: Crumb[] | null
  title: string
  subtitle?: string
  children: ReactNode
}) {
  return (
    <section className="border-b border-border">
      <div className="container px-4 py-12 md:px-6 md:py-16">
        <PageEntrance className="mx-auto max-w-5xl text-center">
          <div className="mb-8">
            <PageBreadcrumb trail={trail} className="justify-center" />
          </div>
          <h1 className="text-3xl font-bold leading-[1.15] tracking-tight text-foreground md:text-4xl lg:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              {subtitle}
            </p>
          )}
          {/*
            No `text-left` here: the card is centred inside this band, the way the homepage's
            hero already centred the converter sitting in its own. The pages disagreed about
            this until the two were put side by side.
          */}
          <div className="mx-auto mt-8 max-w-3xl">{children}</div>
        </PageEntrance>
      </div>
    </section>
  )
}
