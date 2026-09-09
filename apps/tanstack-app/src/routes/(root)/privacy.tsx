import { createFileRoute } from '@tanstack/react-router'
import { seoHead } from '@/lib/seo'
import { useTranslation } from '@/hooks/use-translation'

export const Route = createFileRoute('/(root)/privacy')({
  head: () => seoHead('en', (t) => t.legal.privacy.metadata, {
    canonicalUrl: '/privacy',
    robots: 'index, follow',
    social: { url: '/privacy', type: 'website' },
  }),
  component: PrivacyPage,
})

function PrivacyPage() {
  const { t } = useTranslation()
  const privacy = t.legal.privacy

  return (
    <div className="container max-w-3xl px-4 py-16 md:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">{privacy.title}</h1>
      <p className="mt-3 text-sm text-muted-foreground">{privacy.updated}</p>
      <div className="mt-10 space-y-8">
        {privacy.sections.map((section: { heading: string; body: string }) => (
          <section key={section.heading}>
            <h2 className="text-xl font-semibold text-foreground">{section.heading}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{section.body}</p>
          </section>
        ))}
      </div>
    </div>
  )
}
