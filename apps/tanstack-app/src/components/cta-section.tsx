import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from '@libs/react-shared/ui/button'
import { fadeUp } from '@/lib/motion'

interface CtaSectionProps {
  title: string
  subtitle: string
  button: string
  /** Opt into the homepage's scroll-in animation. Every other page renders it statically. */
  animated?: boolean
}

/**
 * The closing call-to-action band.
 *
 * Every page renders this exact block — the layout, spacing, colours and button
 * are defined once here, and only the copy differs (passed in as props, so this
 * component hardcodes no user-facing text). The button anchors to `#converter`,
 * the id the converter card renders on every page that has one.
 */
export function CtaSection({ title, subtitle, button, animated = false }: CtaSectionProps) {
  const body = (
    <>
      <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      <p className="mt-4 text-lg leading-relaxed text-primary-foreground/75">{subtitle}</p>
      <div className="mt-8">
        <Button size="lg" variant="secondary" asChild>
          <a href="#converter">
            {button}
            <ArrowRight className="ml-1 size-4" />
          </a>
        </Button>
      </div>
    </>
  )

  return (
    <section className="bg-primary text-primary-foreground">
      <div className="container px-4 py-14 md:px-6 md:py-18">
        {animated ? (
          <motion.div className="mx-auto max-w-3xl" {...fadeUp} transition={{ duration: 0.5 }}>
            {body}
          </motion.div>
        ) : (
          <div className="mx-auto max-w-3xl">{body}</div>
        )}
      </div>
    </section>
  )
}
