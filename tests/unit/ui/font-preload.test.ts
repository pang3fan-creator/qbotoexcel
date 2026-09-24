import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { AboveTheFoldFontPreload } from '../../../apps/tanstack-app/src/components/font-preload'

/**
 * The preload is what keeps the font off the critical path's tail. The `@font-face` in
 * styles.css only makes the font discoverable once the stylesheet has been parsed, which
 * lands it behind the script preloads; a swap that arrives after the first paint is then
 * what decides the largest contentful paint.
 */
describe('above-the-fold font preload', () => {
  it('links the font with the attributes a font preload needs', () => {
    const html = renderToStaticMarkup(createElement(AboveTheFoldFontPreload))
    expect(html).toContain('rel="preload"')
    expect(html).toContain('as="font"')
    expect(html).toContain('type="font/woff2"')
    // CORS mode: without this the preload does not match the real request and the
    // browser downloads the font twice.
    expect(html).toContain('crossorigin')
    expect(html).toContain('.woff2')
  })
})
