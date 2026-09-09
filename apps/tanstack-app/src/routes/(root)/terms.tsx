import { createFileRoute } from '@tanstack/react-router'
import { seoHead } from '@/lib/seo'
import { useTranslation } from '@/hooks/use-translation'

export const Route = createFileRoute('/(root)/terms')({
  head: () => seoHead('en', (t) => t.legal.terms.metadata, {
    canonicalUrl: '/terms',
    robots: 'index, follow',
    social: { url: '/terms', type: 'website' },
  }),
  component: TermsPage,
})

function TermsPage() {
  const { t } = useTranslation()
  const terms = t.legal.terms

  return (
    <div className="container max-w-3xl px-4 py-16 md:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">{terms.title}</h1>
      <p className="mt-3 text-sm text-muted-foreground">{terms.updated}</p>
      <div className="mt-10 space-y-8">
        {terms.sections.map((section: { heading: string; body: string }) => (
          <section key={section.heading}>
            <h2 className="text-xl font-semibold text-foreground">{section.heading}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{section.body}</p>
          </section>
        ))}
      </div>
    </div>
  )
}
