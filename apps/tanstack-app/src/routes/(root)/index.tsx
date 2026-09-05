import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Bot, Brain, Check, Cloud, Database, Globe, Layers, Shield, Unplug } from 'lucide-react'
import { Button } from '@libs/react-shared/ui/button'
import { cn } from '@libs/ui/utils/cn'
import { useTranslation } from '@/hooks/use-translation'
import { seoHead } from '@/lib/seo'
import { QboConverter } from '@/components/qbo/qbo-converter'

export const Route = createFileRoute('/(root)/')({
  head: () => seoHead('en', (t) => t.home.metadata),
  component: HomePage,
})

const iconMap = [Layers, Shield, Globe, Database, Unplug, Bot, Brain, Cloud]
const fadeUp = { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } } as const

function HomePage() {
  const { t } = useTranslation()
  const [activeFeature, setActiveFeature] = useState(0)
  const applicationFeature = t.home.applicationFeatures.items[activeFeature]

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <section className="border-b border-border">
        <div className="container px-4 py-10 md:px-6 md:py-14">
          <motion.div className="mx-auto max-w-3xl" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="text-center">
              <h1 className="mx-auto w-fit text-3xl font-bold leading-[1.15] tracking-tight text-foreground md:text-4xl lg:text-5xl xl:whitespace-nowrap">{t.home.hero.titlePrefix}<span className="text-chart-1">{t.home.hero.titleHighlight}</span>{t.home.hero.titleSuffix}</h1>
              <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">{t.home.hero.subtitle}</p>
            </div>
            <div className="mt-8"><QboConverter /></div>
            <p className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground"><Check className="size-4 text-chart-1" /><span>{t.home.hero.features.lifetime}</span></p>
          </motion.div>
        </div>
      </section>

      <section id="features" className="border-b border-border"><div className="container px-4 py-20 md:px-6 md:py-28">
        <motion.div className="mb-14 max-w-2xl" {...fadeUp} transition={{ duration: 0.5 }}><h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.home.features.title}</h2><p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.home.features.subtitle}</p></motion.div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">{t.home.features.items.map((feature: { title: string; description: string }, index: number) => { const Icon = iconMap[index]; return <motion.div key={feature.title} className="border border-border p-8 transition-colors hover:border-foreground/25" {...fadeUp} transition={{ duration: 0.4, delay: (index % 2) * 0.08 }}><Icon className="size-6 text-chart-1" /><h3 className="mt-5 text-lg font-semibold text-foreground">{feature.title}</h3><p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">{feature.description}</p></motion.div> })}</div>
        <motion.div className="mt-16" {...fadeUp} transition={{ duration: 0.5 }}><h3 className="mb-5 text-sm font-medium text-muted-foreground">{t.home.features.techStack.title}</h3><div className="flex flex-wrap gap-2">{t.home.features.techStack.items.map((tech: string) => <span key={tech} className="border border-border px-3 py-1.5 font-mono text-sm text-foreground">{tech}</span>)}</div></motion.div>
      </div></section>

      <section className="border-b border-border bg-muted/40"><div className="container px-4 py-20 md:px-6 md:py-28">
        <motion.div className="mb-14 max-w-2xl" {...fadeUp} transition={{ duration: 0.5 }}><h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{t.home.applicationFeatures.title}</h2><p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.home.applicationFeatures.subtitle}</p></motion.div>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12"><div className="flex flex-col lg:col-span-4">{t.home.applicationFeatures.items.map((feature: any, index: number) => <button key={feature.title} onClick={() => setActiveFeature(index)} className={cn('border-l-2 py-5 pl-5 pr-3 text-left transition-colors', activeFeature === index ? 'border-chart-1 bg-background' : 'border-border hover:border-foreground/25')}><span className={cn('font-mono text-xs', activeFeature === index ? 'text-chart-1' : 'text-muted-foreground')}>{String(index + 1).padStart(2, '0')}</span><span className={cn('mt-1 block font-semibold', activeFeature === index ? 'text-foreground' : 'text-muted-foreground')}>{feature.title}</span></button>)}</div>
          <div className="lg:col-span-8"><motion.div key={activeFeature} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="min-h-[22rem] border border-border bg-background p-8 md:p-10"><p className="font-mono text-sm text-chart-1">{String(activeFeature + 1).padStart(2, '0')} — {applicationFeature.imageTitle}</p><h3 className="mt-3 text-2xl font-bold tracking-tight text-foreground">{applicationFeature.subtitle}</h3><p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{applicationFeature.description}</p><ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">{applicationFeature.highlights.map((highlight: string) => <li key={highlight} className="flex items-start gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-chart-1" /><span className="text-sm text-foreground">{highlight}</span></li>)}</ul></motion.div></div>
        </div>
      </div></section>

      <section className="bg-primary text-primary-foreground"><div className="container px-4 py-20 md:px-6 md:py-28"><motion.div className="max-w-2xl" {...fadeUp} transition={{ duration: 0.5 }}><h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">{t.home.finalCta.title}</h2><p className="mt-4 text-lg leading-relaxed text-primary-foreground/75">{t.home.finalCta.subtitle}</p><div className="mt-8 flex flex-col gap-3 sm:flex-row"><Button size="lg" variant="secondary" asChild><a href="#converter">{t.home.finalCta.buttons.purchase}<ArrowRight className="ml-1 size-4" /></a></Button><Button size="lg" variant="outline" className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground" asChild><a href="#features">{t.home.finalCta.buttons.demo}</a></Button></div></motion.div></div></section>
    </div>
  )
}
