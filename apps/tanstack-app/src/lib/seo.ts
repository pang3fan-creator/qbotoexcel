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
 * The meta tag the server writes the base URL into, for the client to read back.
 *
 * Exported so `__root.tsx` cannot drift from the selector in `safeBaseUrl`: renaming
 * one side alone would leave the client reading nothing and silently regress.
 */
export const APP_BASE_URL_META = 'app-base-url'

/**
 * The canonical origin, resolved identically on the server and the client.
 *
 * The server reads `config.app.baseUrl` (the `APP_BASE_URL` Worker var). The client
 * cannot: that getter reads `process.env`, which is absent there — in a production
 * bundle that throws a ReferenceError, and where a shim exists it can silently return
 * the development default instead. So the server writes the value into
 * `<meta name="app-base-url">` (see `__root.tsx`) and the client reads it back.
 *
 * That round trip is what keeps every absolute URL in the head byte-identical across
 * hydration. Without it the client resolves relative paths, the values no longer match
 * the server's, and TanStack appends a second `canonical` / `og:url` / `og:image`
 * instead of replacing the server's — and leaves the previous page's canonical behind
 * after a client-side navigation.
 */
export function safeBaseUrl(): string {
  if (typeof window === 'undefined') return config.app.baseUrl
  const injected = document.querySelector(`meta[name="${APP_BASE_URL_META}"]`)?.getAttribute('content')
  // Falling back to the live origin rather than '' keeps the fallback absolute, and lets
  // the head re-emit the meta, so a lost channel recovers instead of staying lost.
  return injected ?? window.location.origin
}

/**
 * Resolve a page path to an absolute URL when the app base URL is available
 * (server-side), otherwise keep the relative path (client hydration).
 */
function resolveUrl(path: string): string {
  const base = safeBaseUrl()
  return base ? new URL(path, base).href : path
}

/**
 * Build a TanStack Router `head()` return value from i18n metadata keys.
 * Optionally attaches a JSON-LD structured-data script and a self-referencing
 * canonical link, so callers get a type-safe `head()` without hand-building it.
 *
 * Meta keywords are intentionally never emitted; seoHead drops any `keywords`
 * the extractor returns, so the tag can never reach a page.
 */
export function seoHead(
  lang: string,
  extract: (t: Translations) => { title: string; description?: string },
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
      ...(options?.robots ? [{ name: 'robots', content: options.robots }] : []),
    ],
  }

  if (options?.jsonLd) {
    head.scripts = [{ type: 'application/ld+json', children: JSON.stringify(options.jsonLd) }]
  }

  if (options?.canonicalUrl) {
    head.links = [{ rel: 'canonical', href: resolveUrl(options.canonicalUrl) }]
  }

  if (options?.social) {
    const social = options.social
    const ogTitle = social.ogTitle ?? pageTitle
    const ogDesc = seo.description
    const type = social.type ?? 'website'
    const absUrl = social.url ? resolveUrl(social.url) : undefined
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
