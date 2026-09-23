import { config } from '@config'
import { breadcrumbJsonLd, type Crumb } from '@/lib/breadcrumbs'

/**
 * The JSON-LD graph every public page emits.
 *
 * Each page used to assemble this by hand, which is why the inner pages described the
 * publisher as an inline Organization while the homepage described it as a top-level
 * node — four lookalike entities instead of one. Now every page emits the same
 * Organization with the same `@id`, and the SoftwareApplication points at it.
 */

/** The one Organization entity, referenced by `@id` from every page. */
export function organizationNode(siteUrl: string) {
  return {
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: config.app.name,
    url: siteUrl,
    // A raster logo: Google's logo guidance ignores SVG, so point at the 512px PNG icon.
    logo: { '@type': 'ImageObject', url: `${siteUrl}/android-chrome-512x512.png` },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: 'hello@qbotoexcel.com',
    },
    // Public listings that identify this exact product, taken from the footer badge
    // strip. Each is the product's own page on that directory — not the directory's
    // homepage, which would identify nothing. All were confirmed reachable.
    sameAs: [
      'https://www.saashub.com/qbotoexcel',
      'https://altern.ai/ai/qbo-to-excel-converter',
      'https://nextlaunch.io/projects/qbotoexcel',
      'https://newtool.site/item/qbotoexcel',
      'https://tinyhunt.dev/projects/qbotoexcel',
      'https://launched.tools/tools/qbotoexcel',
      'https://aiagentsdirectory.com/agent/qbotoexcel',
      'https://toolhunter.ai/ai-tool/qbo-to-excel',
    ],
  }
}

export function softwareApplicationNode({ siteUrl, path, title, datePublished, dateModified }: {
  siteUrl: string
  path: string
  title: string
  datePublished: string
  dateModified: string
}) {
  return {
    '@type': 'SoftwareApplication',
    name: title,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any',
    url: `${siteUrl}${path}`,
    datePublished,
    dateModified,
    // The organization authored the app. `author` and `publisher` resolve to the same
    // `@id`, which is deliberate: nothing here attributes the app to a named person.
    author: { '@id': `${siteUrl}/#organization` },
    publisher: { '@id': `${siteUrl}/#organization` },
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  }
}

export function faqPageNode(items: Array<{ question: string; answer: string; answerLink?: { text: string; tail?: string } }>) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        // A few answers are split around an inline link, so the schema text has to stitch
        // the fragments back together — `answer` alone stops mid-sentence. The fragments
        // carry their own spacing, so they join with no separator, matching the rendered
        // paragraph exactly.
        text: [item.answer, item.answerLink?.text, item.answerLink?.tail].filter(Boolean).join(''),
      },
    })),
  }
}

/** The whole graph for one page. `trail` is omitted on the homepage, which has no breadcrumb. */
export function pageGraph({ siteUrl, path, title, datePublished, dateModified, faqItems, trail }: {
  siteUrl: string
  path: string
  title: string
  datePublished: string
  dateModified: string
  faqItems: Array<{ question: string; answer: string; answerLink?: { text: string; tail?: string } }>
  trail?: Crumb[]
}) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationNode(siteUrl),
      softwareApplicationNode({ siteUrl, path, title, datePublished, dateModified }),
      faqPageNode(faqItems),
      ...(trail && trail.length ? [breadcrumbJsonLd(trail, siteUrl)] : []),
    ],
  }
}
