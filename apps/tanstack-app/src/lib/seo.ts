import { translations, type SupportedLocale, type Translations } from '@libs/i18n'
import { config } from '@config'

interface HeadConfig {
  meta: Array<{ title: string } | { name: string; content: string } | { property: string; content: string }>
  links?: Array<{ rel: string; href: string }>
  scripts?: Array<{ type: string; children: string }>
}

interface SocialOptions {
  /** Page title used for og:title / twitter:title. Defaults to seo.title. */
  ogTitle?: string
  /** Page URL. If omitted, og:url is skipped. */
  url?: string
  /** Type of content, e.g. website, article. Defaults to "website". */
  type?: 'website' | 'article'
  /**
   * Site-wide og:image / og:locale / twitter:card / twitter:image are emitted by
   * the root layout. Page-level social output intentionally omits them so the
   * same tags are never repeated on a page.
   */
}

/**
 * Resolve translations for a given lang param (used in route `head()` functions
 * which run outside of React component context).
 */
export function getTranslations(lang: string): Translations {
  const locale = lang as SupportedLocale
  return (translations[locale] || translations[config.app.i18n.defaultLocale as SupportedLocale]) as Translations
}

/**
 * Build a TanStack Router `head()` return value from i18n metadata keys.
 * Optionally attaches a JSON-LD structured-data script and a self-referencing
 * canonical link, so callers get a type-safe `head()` without hand-building it.
 */
export function seoHead(
  lang: string,
  extract: (t: Translations) => { title: string; description?: string; keywords?: string },
  options?: {
    jsonLd?: object
    canonicalUrl?: string
    /** Emit a robots meta tag for this page, e.g. "index, follow" or "noindex, nofollow". */
    robots?: string
    social?: SocialOptions
  },
): HeadConfig {
  const t = getTranslations(lang)
  const seo = extract(t)
  // Append the brand name as a consistent suffix to every page title so the
  // <title>, og:title and twitter:title all read "<page> | QBOtoExcel".
  const brand = config.app.name
  const pageTitle = seo.title.includes(brand) ? seo.title : `${seo.title} | ${brand}`
  const head: HeadConfig = {
    meta: [
      { title: pageTitle },
      ...(seo.description ? [{ name: 'description', content: seo.description }] : []),
      ...(seo.keywords ? [{ name: 'keywords', content: seo.keywords }] : []),
      ...(options?.robots ? [{ name: 'robots', content: options.robots }] : []),
    ],
  }

  if (options?.jsonLd) {
    head.scripts = [{ type: 'application/ld+json', children: JSON.stringify(options.jsonLd) }]
  }

  if (options?.canonicalUrl) {
    const canonical = new URL(options.canonicalUrl, config.app.baseUrl).href
    head.links = [{ rel: 'canonical', href: canonical }]
  }

  if (options?.social) {
    const social = options.social
    const ogTitle = social.ogTitle ?? pageTitle
    const ogDesc = seo.description
    const type = social.type ?? 'website'
    const absUrl = social.url ? new URL(social.url, config.app.baseUrl).href : undefined
    const socialMeta: HeadConfig['meta'] = []
    if (ogTitle) socialMeta.push({ property: 'og:title', content: ogTitle })
    if (ogDesc) socialMeta.push({ property: 'og:description', content: ogDesc })
    if (absUrl) socialMeta.push({ property: 'og:url', content: absUrl })
    socialMeta.push({ property: 'og:type', content: type })
    if (ogTitle) socialMeta.push({ name: 'twitter:title', content: ogTitle })
    if (ogDesc) socialMeta.push({ name: 'twitter:description', content: ogDesc })
    head.meta.push(...socialMeta)
  }

  return head
}
