import { createFileRoute } from '@tanstack/react-router'
import { getTranslations, safeBaseUrl, seoHead } from '@/lib/seo'
import { breadcrumbJsonLd, breadcrumbTrail, PAGE_PATHS } from '@/lib/breadcrumbs'
import { PageBreadcrumb } from '@/components/page-breadcrumb'
import { PageEntrance, Reveal } from '@/components/reveal'
import { useTranslation } from '@/hooks/use-translation'
import { Check, ArrowRight } from 'lucide-react'
import { Button } from '@libs/react-shared/ui/button'
import { cn } from '@libs/ui/utils/cn'

interface PricingFaqItem {
  question: string
  answer: string
}

interface PlanFeatureBlock {
  name: string
  tagline: string
  price: string
  features: string[]
  cta: string
  disabled?: boolean
}

function buildJsonLd() {
  const t = getTranslations('en')
  const trail = breadcrumbTrail(t, '/pricing') ?? []
  return {
    '@context': 'https://schema.org',
    '@graph': trail.length ? [breadcrumbJsonLd(trail, safeBaseUrl())] : [],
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
  const { t } = useTranslation()
  return (
    <div className={cn(
      'relative flex flex-col border bg-background p-7 transition-colors',
      recommended ? 'border-2 border-chart-1' : 'border-border hover:border-foreground/25'
    )}>
      {badge && (
        <span className="absolute -top-px right-6 bg-chart-1 px-2.5 py-1 text-xs font-medium text-white">
          {badge}
        </span>
      )}
      <div className="min-h-14">
        <h2 className="text-lg font-semibold text-foreground">{plan.name}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{plan.tagline}</p>
      </div>
      <div className="mt-5 border-y border-border py-5 flex items-baseline gap-2">
        <span className="font-mono text-4xl font-semibold text-foreground tabular-nums">{plan.price}</span>
      </div>
      <ul className="mt-6 flex-1 space-y-3">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <Check className="mt-0.5 size-4 shrink-0 text-chart-1" />
            <span className="text-sm leading-6 text-foreground">{feature}</span>
          </li>
        ))}
      </ul>
      <Button
        size="lg"
        variant={recommended ? 'default' : 'outline'}
        disabled={disabled}
        className="mt-8 w-full"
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
    </div>
  )
}

function PricingPage() {
  const { t } = useTranslation()
  const free = t.pricing.free
  const pro = t.pricing.pro
  const trail = breadcrumbTrail(t, PAGE_PATHS.pricing)

  return (
    <div className="min-h-screen bg-background">
      {/* Header — left aligned, plain type */}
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

      {/* Plans */}
      <section className="border-b border-border">
        <div className="container px-4 py-16 md:px-6 md:py-24">
          <Reveal className="mx-auto grid max-w-3xl items-stretch gap-5 md:grid-cols-2">
            <PlanCard plan={free} recommended href="/#converter" />
            <PlanCard plan={pro} badge={t.pricing.pro.badge} href="mailto:hello@qbotoexcel.com?subject=QBO to Excel Pro waitlist" />
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-border bg-muted/40">
        <div className="container px-4 py-14 md:px-6 md:py-20">
          <Reveal className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.pricing.faq.title}</h2>
            <div className="mt-8 space-y-4">
              {t.pricing.faq.items.map((item: PricingFaqItem) => (
                <details key={item.question} className="rounded-lg border border-border p-4">
                  <summary className="cursor-pointer font-semibold text-foreground">{item.question}</summary>
                  <p className="mt-2 text-muted-foreground">{item.answer}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
