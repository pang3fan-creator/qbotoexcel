import { describe, expect, it, beforeEach, afterEach, vi } from 'vitest'
import { APP_BASE_URL_META, safeBaseUrl, seoHead } from '../../../apps/tanstack-app/src/lib/seo'

// The extractor may supply `keywords`; seoHead must still drop it.
const extract = (t: any) => ({ title: t.title, description: t.description, keywords: t.keywords })
const t = { title: 'Page Title', description: 'A description', keywords: 'a, b' }

function canonical(hrefs: Array<{ rel: string; href: string }> | undefined): string | undefined {
  return hrefs?.find((h) => h.rel === 'canonical')?.href
}

function metaByName(meta: Array<{ name?: string; property?: string; content: string }>, name: string) {
  return meta.filter((m) => m.name === name || m.property === name).map((m) => m.content)
}

describe('seoHead', () => {
  const originalBaseUrl = process.env.APP_BASE_URL

  beforeEach(() => {
    process.env.APP_BASE_URL = 'https://qbotoexcel.com'
  })

  afterEach(() => {
    if (originalBaseUrl === undefined) delete process.env.APP_BASE_URL
    else process.env.APP_BASE_URL = originalBaseUrl
  })

  it('normalizes a root-relative canonical URL to an absolute URL', () => {
    const head = seoHead('en', () => extract(t), { canonicalUrl: '/privacy' })
    expect(canonical(head.links)).toBe('https://qbotoexcel.com/privacy')
  })

  it('keeps an already-absolute canonical URL unchanged', () => {
    const head = seoHead('en', () => extract(t), { canonicalUrl: 'https://qbotoexcel.com/terms' })
    expect(canonical(head.links)).toBe('https://qbotoexcel.com/terms')
  })

  it('handles a base URL with a trailing slash', () => {
    process.env.APP_BASE_URL = 'https://qbotoexcel.com/'
    const head = seoHead('en', () => extract(t), { canonicalUrl: '/privacy' })
    expect(canonical(head.links)).toBe('https://qbotoexcel.com/privacy')
  })

  it('requires APP_BASE_URL in non-development environments', () => {
    delete process.env.APP_BASE_URL
    delete process.env.NODE_ENV
    expect(() => seoHead('en', () => extract(t), { canonicalUrl: '/' })).toThrow(/APP_BASE_URL/)
  })

  it('emits a robots meta when provided and omits it otherwise', () => {
    const withRobots = seoHead('en', () => extract(t), { robots: 'noindex, nofollow' })
    expect(metaByName(withRobots.meta, 'robots')).toEqual(['noindex, nofollow'])

    const withoutRobots = seoHead('en', () => extract(t), {})
    expect(metaByName(withoutRobots.meta, 'robots')).toEqual([])
  })

  it('emits the base meta tags and never emits meta keywords', () => {
    const head = seoHead('en', () => extract(t), {})
    expect(head.meta[0]).toEqual({ title: 'Page Title | QBOtoExcel' })
    expect(metaByName(head.meta, 'description')).toEqual(['A description'])
    // Meta keywords are deliberately unsupported, even when the metadata has them.
    expect(metaByName(head.meta, 'keywords')).toEqual([])
  })

  it('normalizes a relative og:url to an absolute URL and does not repeat site-wide tags', () => {
    const head = seoHead('en', () => extract(t), { social: { url: '/privacy', type: 'website' } })
    expect(metaByName(head.meta, 'og:url')).toEqual(['https://qbotoexcel.com/privacy'])
    expect(metaByName(head.meta, 'og:type')).toEqual(['website'])
    // site-wide tags must not be repeated at page level
    expect(metaByName(head.meta, 'og:image')).toEqual([])
    expect(metaByName(head.meta, 'twitter:card')).toEqual([])
    expect(metaByName(head.meta, 'twitter:image')).toEqual([])
  })

  it('attaches a JSON-LD script when provided', () => {
    const head = seoHead('en', () => extract(t), { jsonLd: { '@type': 'SoftwareApplication' } })
    expect(head.scripts).toEqual([{ type: 'application/ld+json', children: '{"@type":"SoftwareApplication"}' }])
  })
})

/**
 * `safeBaseUrl` is the single switch behind canonical correctness: the head's absolute
 * URLs only stay byte-identical across hydration if the client resolves the same origin
 * the server did. These tests run under the node environment, so the client branch needs
 * `window`/`document` stubbed by hand.
 */
describe('safeBaseUrl', () => {
  const originalBaseUrl = process.env.APP_BASE_URL

  beforeEach(() => {
    process.env.APP_BASE_URL = 'https://qbotoexcel.com'
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    if (originalBaseUrl === undefined) delete process.env.APP_BASE_URL
    else process.env.APP_BASE_URL = originalBaseUrl
  })

  /** Put the module on its client branch: `window` exists, `document` answers the lookup. */
  function onClient(injected: string | null, origin = 'https://preview.example') {
    vi.stubGlobal('window', { location: { origin } })
    vi.stubGlobal('document', {
      querySelector: (selector: string) =>
        selector === `meta[name="${APP_BASE_URL_META}"]` && injected !== null
          ? { getAttribute: () => injected }
          : null,
    })
  }

  it('reads APP_BASE_URL on the server', () => {
    expect(safeBaseUrl()).toBe('https://qbotoexcel.com')
  })

  it('reads the server-rendered meta back on the client', () => {
    onClient('https://qbotoexcel.com')
    expect(safeBaseUrl()).toBe('https://qbotoexcel.com')
  })

  it('resolves the client canonical exactly as the server does', () => {
    onClient('https://qbotoexcel.com')
    const head = seoHead('en', () => extract(t), { canonicalUrl: '/privacy' })
    expect(canonical(head.links)).toBe('https://qbotoexcel.com/privacy')
  })

  it('falls back to the live origin, never an empty string, when the meta is missing', () => {
    onClient(null, 'https://preview.example')
    expect(safeBaseUrl()).toBe('https://preview.example')
    const head = seoHead('en', () => extract(t), { canonicalUrl: '/privacy' })
    // A relative canonical would stop the head replacing the server's absolute one, which
    // leaves the previous page's canonical in place after a client-side navigation.
    expect(canonical(head.links)).toBe('https://preview.example/privacy')
  })
})
