import { createElement } from 'react'
import { readFileSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { PageEntrance, Reveal } from '../../../apps/tanstack-app/src/components/reveal'

/**
 * The entrance components decide whether the largest contentful paint can be painted
 * with the first frame. Both of these assertions are regression guards for that: a
 * hidden state that comes back, in any form, puts LCP back behind the bundle download.
 */
describe('entrance animations', () => {
  it('renders the first block with no hidden state of its own', () => {
    const html = renderToStaticMarkup(createElement(PageEntrance, { className: 'mx-auto' }, 'hero'))
    expect(html).toContain('entrance-hero')
    expect(html).toContain('mx-auto')
    // The whole point: nothing inline may hide it, or the browser cannot paint LCP.
    expect(html).not.toContain('opacity')
    expect(html).not.toContain('transform')
  })

  it('hides the below-the-fold blocks inline, before the stylesheet can matter', () => {
    const html = renderToStaticMarkup(createElement(Reveal, null, 'block'))
    expect(html).toContain('entrance')
    expect(html).not.toContain('is-revealed')
    // Inline, not a class. A class-based hidden state applies only once the stylesheet
    // has been parsed — injected from JS in dev — so the block paints and then snaps
    // back to hidden. That flash is what this mechanism must never reintroduce.
    expect(html).toContain('opacity:0')
    expect(html).toContain('translateY(16px)')
  })

  it('passes a stagger delay through as a transition delay', () => {
    const html = renderToStaticMarkup(createElement(Reveal, { delay: 0.2 }, 'block'))
    expect(html).toContain('transition-delay:0.2s')
  })

  it('serves no webfont, so a font can never swap in mid-flight', () => {
    const css = readFileSync(new URL('../../../apps/tanstack-app/src/styles.css', import.meta.url), 'utf8')
    // Measured: Geist and the fallback have different metrics, and one swap moved 627
    // elements on a dev refresh. The site dropped its webfonts over that — and over the
    // 115 KiB they cost on the mobile critical path. A system stack has nothing to swap.
    expect(css).not.toMatch(/@font-face\s*\{/)
    expect(css).toMatch(/--font-sans:\s*ui-sans-serif/)
    expect(css).toMatch(/--font-mono:\s*ui-monospace/)
  })
})

/**
 * Measured in a mobile viewport, a fade up from `opacity: 0` kept the hero paragraph out
 * of the LCP candidate list entirely, and with the animation disabled it was the candidate
 * at the first paint. Measured on a desktop viewport, the inline `opacity: 0` framer-motion
 * rendered held the paint until after hydration, and a slide with no fade then moved the
 * headline 16px on every refresh. Hence: no entrance at all for the first block, and the
 * class is the marker for that.
 */
describe('the first block entrance', () => {
  const css = readFileSync(new URL('../../../apps/tanstack-app/src/styles.css', import.meta.url), 'utf8')

  it('leaves the first block to be painted as it is', () => {
    // No standalone declaration block: an animation, a transition or a hidden state declared
    // directly on the class is a regression, in one direction or the other. See the comment
    // in styles.css. The reduced-motion guard is exempt — it turns the animation *off*, and
    // its selector list (`.entrance-hero,` on its own line) does not match the pattern below.
    expect(css).toMatch(/\.entrance-hero/)
    expect(css).not.toMatch(/\.entrance-hero\s*\{[^}]*[a-z-]+\s*:/)
  })

  it('shows blocks that were already on screen without animating them', () => {
    expect(css).toMatch(/\.entrance\.is-instant\s*\{[^}]*transition:\s*none/)
  })

  it('does not hide anything above the fold behind a script', () => {
    // The `data-js` fallback is for the below-the-fold blocks; the first block must never
    // depend on it, because that is the same wait-for-JS problem in another shape.
    expect(css).toContain('html:not([data-js]) .entrance {')
    expect(css).not.toContain('html:not([data-js]) .entrance-hero')
  })
})
