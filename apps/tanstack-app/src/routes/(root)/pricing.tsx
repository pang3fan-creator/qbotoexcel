import { createFileRoute } from '@tanstack/react-router'
import { getTranslations, safeBaseUrl, seoHead } from '@/lib/seo'
import { breadcrumbJsonLd, breadcrumbTrail, PAGE_PATHS } from '@/lib/breadcrumbs'
import { faqPageNode, organizationNode } from '@/lib/json-ld'
import { PageBreadcrumb } from '@/components/page-breadcrumb'
import { PageEntrance, Reveal } from '@/components/reveal'
import { FaqAccordion, IconList, Section } from '@/components/content-blocks'
import { useTranslation } from '@/hooks/use-translation'
import { ArrowRight } from 'lucide-react'
import { Badge } from '@libs/react-shared/ui/badge'
import { Button } from '@libs/react-shared/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@libs/react-shared/ui/card'
import { cn } from '@libs/ui/utils/cn'

interface PlanFeatureBlock {
  name: string
  /** Free carries a tagline; Pro carries a badge instead, so this one is optional. */
  tagline?: string
  price: string
  features: string[]
  cta: string
  disabled?: boolean
}

function buildJsonLd() {
  const t = getTranslations('en')
  const siteUrl = safeBaseUrl()
  const trail = breadcrumbTrail(t, '/pricing') ?? []
  return {
    '@context': 'https://schema.org',
    // No SoftwareApplication here — pricing is not the app. The Organization carries the
    // same `@id` as on every other page, so the entity is shared rather than duplicated.
    '@graph': [
      organizationNode(siteUrl),
      faqPageNode(t.pricing.faq.items),
      ...(trail.length ? [breadcrumbJsonLd(trail, siteUrl)] : []),
    ],
  }
}

export const Route = createFileRoute('/(root)/pricing')({
  head: () => seoHead('en', (t) => t.pricing.metadata, {
    canonicalUrl: '/pricing',
    robots: 'index, follow',
    jsonLd: buildJsonLd(),
    social: { url: '/pricing', type: 'website' },
  }),
  component: PricingPage,
})

function PlanCard({ plan, href, recommended, badge, disabled }: { plan: PlanFeatureBlock; href?: string; recommended?: boolean; badge?: string; disabled?: boolean }) {
  return (
    <Card className={cn('relative flex flex-col', recommended ? 'border-2 border-chart-1' : 'hover:border-foreground/25')}>
      {badge && (
        <Badge className="absolute -top-px right-6 bg-chart-1 px-2.5 py-1 text-xs font-medium text-white">
          {badge}
        </Badge>
      )}
      <CardHeader className="min-h-14">
        {/*
          `CardTitle` renders a div, so the plan name would otherwise drop out of the
          heading tree entirely. `role`/`aria-level` put it back for screen readers
          without changing the markup or the look.
        */}
        <CardTitle className="text-lg" role="heading" aria-level={3}>{plan.name}</CardTitle>
        <CardDescription>{plan.tagline}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col">
        <div className="flex items-baseline gap-2 border-y border-border py-5">
          <span className="font-mono text-4xl font-semibold tabular-nums text-foreground">{plan.price}</span>
        </div>
        <IconList className="mt-6 flex-1" emphasis items={plan.features} />
      </CardContent>
      <CardFooter>
        <Button
          size="lg"
          variant={recommended ? 'default' : 'outline'}
          disabled={disabled}
          className="w-full"
          asChild={!disabled}
        >
          {disabled ? (
            <span className="flex items-center justify-center gap-2">
              <span>{plan.cta}</span>
            </span>
          ) : (
            <a href={href} className="flex items-center justify-center gap-2">
              <span>{plan.cta}</span>
              <ArrowRight className="size-4" />
            </a>
          )}
        </Button>
      </CardFooter>
    </Card>
  )
}

function PricingPage() {
  const { t } = useTranslation()
  const free = t.pricing.free
  const pro = t.pricing.pro
  const trail = breadcrumbTrail(t, PAGE_PATHS.pricing)

  return (
    <div className="min-h-screen bg-background">
      {/* The hero stays hand-written: it is wider than a content section, and its padding
          is what positions the H1 to match every other page. */}
      <section className="border-b border-border">
        <div className="container px-4 py-12 md:px-6 md:py-16">
          <PageEntrance className="mx-auto max-w-2xl text-center">
            <div className="mb-8">
              <PageBreadcrumb trail={trail} className="justify-center" />
            </div>
            <h1 className="text-balance text-center text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
              {t.pricing.hero.title}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {t.pricing.hero.subtitle}
            </p>
          </PageEntrance>
        </div>
      </section>

      <Section tint="muted">
        <Reveal>
          {/*
            The plan names are card titles now, so the section needs its own heading to
            stay at one H2 per section. It is visually hidden — the two cards carry the
            meaning on screen.
          */}
          <h2 className="sr-only">{t.pricing.title}</h2>
          <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2">
            <PlanCard plan={free} recommended href="/#converter" />
            <PlanCard plan={pro} badge={t.pricing.pro.badge} href="mailto:hello@qbotoexcel.com?subject=QBO to Excel Pro waitlist" />
          </div>
        </Reveal>
      </Section>

      <Section>
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.pricing.faq.title}</h2>
          <FaqAccordion items={t.pricing.faq.items} />
        </Reveal>
      </Section>
    </div>
  )
}
