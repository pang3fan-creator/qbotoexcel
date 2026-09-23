import { ArrowRight } from 'lucide-react'
import { useRouterState } from '@tanstack/react-router'
import { Button } from '@libs/react-shared/ui/button'
import { Reveal } from '@/components/reveal'
import { track } from '@/lib/analytics-events'

interface CtaSectionProps {
  title: string
  subtitle: string
  button: string
}

/**
 * The closing call-to-action band.
 *
 * Every page renders this exact block — the layout, spacing, colours and button
 * are defined once here, and only the copy differs (passed in as props, so this
 * component hardcodes no user-facing text). The button anchors to `#converter`,
 * the id the converter card renders on every page that has one.
 */
export function CtaSection({ title, subtitle, button }: CtaSectionProps) {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="container px-4 py-14 md:px-6 md:py-20">
        <Reveal className="mx-auto max-w-4xl">
          <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-primary-foreground/75">{subtitle}</p>
          <div className="mt-8">
            <Button size="lg" variant="secondary" asChild>
              <a
                href="#converter"
                onClick={() => track('cta_clicked', { cta_location: pathname })}
              >
                {button}
                <ArrowRight className="ml-1 size-4" />
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
