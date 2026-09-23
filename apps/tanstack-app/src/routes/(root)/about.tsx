import { createFileRoute } from '@tanstack/react-router'
import { getTranslations, safeBaseUrl, seoHead } from '@/lib/seo'
import { breadcrumbJsonLd, breadcrumbTrail, PAGE_PATHS } from '@/lib/breadcrumbs'
import { organizationNode } from '@/lib/json-ld'
import { PageBreadcrumb } from '@/components/page-breadcrumb'
import { PageEntrance } from '@/components/reveal'
import { Button } from '@libs/react-shared/ui/button'
import { useTranslation } from '@/hooks/use-translation'

/**
 * `/about` — the static page describing what the converter is and why it exists.
 *
 * Mirrors `/privacy`: same breadcrumb source, same container. It additionally emits the
 * shared Organization node (privacy and terms do not), because this is the page that
 * describes the entity itself. It carries no `#converter`, so it deliberately does not
 * render the closing `CtaSection` the tool pages use.
 */
export const Route = createFileRoute('/(root)/about')({
  head: () => seoHead('en', (t) => t.about.metadata, {
    canonicalUrl: '/about',
    robots: 'index, follow',
    jsonLd: buildJsonLd(),
    social: { url: '/about', type: 'website' },
  }),
  component: AboutPage,
})

function buildJsonLd() {
  const t = getTranslations('en')
  const siteUrl = safeBaseUrl()
  const trail = breadcrumbTrail(t, '/about') ?? []
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationNode(siteUrl),
      ...(trail.length ? [breadcrumbJsonLd(trail, siteUrl)] : []),
    ],
  }
}

function AboutPage() {
  const { t } = useTranslation()
  const about = t.about
  const trail = breadcrumbTrail(t, PAGE_PATHS.about)

  return (
    <PageEntrance className="container max-w-3xl px-4 py-12 md:px-6 md:py-16">
      <div className="mb-8">
        <PageBreadcrumb trail={trail} />
      </div>
      <h1 className="text-3xl font-bold tracking-tight text-foreground">{about.title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{about.intro}</p>
      <div className="mt-10 flex flex-col gap-8">
        {about.sections.map((section: { heading: string; body: string }) => (
          <section key={section.heading}>
            <h2 className="text-xl font-semibold text-foreground">{section.heading}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{section.body}</p>
          </section>
        ))}
      </div>
      <div className="mt-12 border-t border-border pt-8">
        <h2 className="text-xl font-semibold text-foreground">{about.contact.heading}</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">{about.contact.body}</p>
        <Button size="lg" className="mt-6" asChild>
          <a href="mailto:hello@qbotoexcel.com">{about.contact.cta}</a>
        </Button>
      </div>
    </PageEntrance>
  )
}
