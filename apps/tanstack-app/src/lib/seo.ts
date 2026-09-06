import { translations, type SupportedLocale, type Translations } from '@libs/i18n'
import { config } from '@config'

interface HeadConfig {
  meta: Array<{ title: string } | { name: string; content: string }>
  links?: Array<{ rel: string; href: string }>
  scripts?: Array<{ type: string; children: string }>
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
  options?: { jsonLd?: object; canonicalUrl?: string },
): HeadConfig {
  const t = getTranslations(lang)
  const seo = extract(t)
  const meta: HeadConfig['meta'] = [{ title: seo.title }]
  if (seo.description) meta.push({ name: 'description', content: seo.description })
  if (seo.keywords) meta.push({ name: 'keywords', content: seo.keywords })

  const head: HeadConfig = { meta }

  if (options?.jsonLd) {
    head.scripts = [{ type: 'application/ld+json', children: JSON.stringify(options.jsonLd) }]
  }
  if (options?.canonicalUrl) {
    head.links = [{ rel: 'canonical', href: options.canonicalUrl }]
  }

  return head
}
