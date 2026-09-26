import { describe, expect, it } from 'vitest'
import { pageGraph } from '../../../apps/tanstack-app/src/lib/json-ld'

const siteUrl = 'https://qbotoexcel.com'
const faqItems = [{ question: 'How do I convert OFX to XLSX?', answer: 'Choose a file and download the workbook.' }]
const trail = [
  { name: 'Home', path: '/' },
  { name: 'OFX to XLSX', path: '/ofx-to-xlsx' },
]

type Json = Record<string, unknown>
type Graph = ReturnType<typeof pageGraph>

function build(path: string, withTrail = true) {
  return pageGraph({
    siteUrl,
    path,
    title: 'OFX to XLSX Converter',
    datePublished: '2026-09-26',
    dateModified: '2026-09-26',
    faqItems,
    ...(withTrail ? { trail } : {}),
  })
}

const nodesOf = (graph: Graph) => graph['@graph'] as Json[]
const nodeByType = (graph: Graph, type: string) => nodesOf(graph).find((node) => node['@type'] === type) as Json

/** Every `{ "@id": … }` that stands alone is a reference the graph has to satisfy. */
function references(value: unknown, refs: string[] = []): string[] {
  if (Array.isArray(value)) {
    for (const item of value) references(item, refs)
    return refs
  }
  if (value && typeof value === 'object') {
    const node = value as Json
    if (typeof node['@id'] === 'string' && Object.keys(node).length === 1) refs.push(node['@id'])
    for (const child of Object.values(node)) references(child, refs)
  }
  return refs
}

describe('pageGraph', () => {
  it('resolves every @id reference within the graph', () => {
    for (const graph of [build('/ofx-to-xlsx'), build('', false)]) {
      const defined = new Set(nodesOf(graph).map((node) => node['@id']).filter(Boolean) as string[])
      const refs = references(graph)
      expect(refs.length).toBeGreaterThan(0)
      for (const ref of refs) expect(defined.has(ref), ref).toBe(true)
    }
  })

  it('links the WebPage to its breadcrumb when the page has a trail', () => {
    const graph = build('/ofx-to-xlsx')
    const page = nodeByType(graph, 'WebPage')
    const crumbs = nodeByType(graph, 'BreadcrumbList')
    expect(crumbs['@id']).toBe(`${siteUrl}/ofx-to-xlsx#breadcrumb`)
    expect(page.breadcrumb).toEqual({ '@id': crumbs['@id'] })
  })

  it('omits the breadcrumb on the homepage, which has none', () => {
    const graph = build('', false)
    expect(nodeByType(graph, 'WebPage').breadcrumb).toBeUndefined()
    expect(nodesOf(graph).some((node) => node['@type'] === 'BreadcrumbList')).toBe(false)
  })

  it('normalizes the homepage URL to the canonical trailing-slash form', () => {
    const graph = build('', false)
    expect(nodeByType(graph, 'WebPage').url).toBe(`${siteUrl}/`)
    expect(nodeByType(graph, 'WebPage')['@id']).toBe(`${siteUrl}/#webpage`)
    expect(nodeByType(graph, 'SoftwareApplication').url).toBe(`${siteUrl}/`)
  })

  it('never emits a fabricated or unearned rich-result type', () => {
    const graph = build('/ofx-to-xlsx')
    const types = new Set(nodesOf(graph).map((node) => node['@type']))
    for (const banned of ['Product', 'Review', 'HowTo', 'SearchAction']) {
      expect(types.has(banned), banned).toBe(false)
    }
    expect(JSON.stringify(graph)).not.toContain('aggregateRating')
  })
})
