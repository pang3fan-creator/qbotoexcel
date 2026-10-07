import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { PAGE_PATHS } from '@/lib/breadcrumbs'
import { seoHead } from '@/lib/seo'
import { en } from '@libs/i18n/locales/en'
import { qboToCsvHead } from '@libs/i18n/locales/format-pages/qbo-to-csv-head'
import { qboToXlsxHead } from '@libs/i18n/locales/format-pages/qbo-to-xlsx-head'
import { ofxToExcelHead } from '@libs/i18n/locales/format-pages/ofx-to-excel-head'
import { ofxToCsvHead } from '@libs/i18n/locales/format-pages/ofx-to-csv-head'
import { ofxToXlsxHead } from '@libs/i18n/locales/format-pages/ofx-to-xlsx-head'
import { qfxToExcelHead } from '@libs/i18n/locales/format-pages/qfx-to-excel-head'
import { qifToExcelHead } from '@libs/i18n/locales/format-pages/qif-to-excel-head'
import { qifToCsvHead } from '@libs/i18n/locales/format-pages/qif-to-csv-head'
import { csvToQifHead } from '@libs/i18n/locales/format-pages/csv-to-qif-head'
import { qboToPdf } from '@libs/i18n/locales/format-pages/qbo-to-pdf'
import { qboToPdfHead } from '@libs/i18n/locales/format-pages/qbo-to-pdf-head'
import { qfxToPdf } from '@libs/i18n/locales/format-pages/qfx-to-pdf'
import { qfxToPdfHead } from '@libs/i18n/locales/format-pages/qfx-to-pdf-head'
import { qifToPdf } from '@libs/i18n/locales/format-pages/qif-to-pdf'
import { qifToPdfHead } from '@libs/i18n/locales/format-pages/qif-to-pdf-head'
import { partnersHead } from '@libs/i18n/locales/partners-head'

/**
 * The two length limits, counted as rendered.
 *
 * A meta title — brand suffix included — is **at most 60 characters** and a meta description **at most 160**;
 * both are meant to sit *near* the cap rather than far under it, which is a writing judgement and therefore
 * deliberately not asserted here. There is no lower bound: an earlier version of this file invented 50–55 and
 * 148–157 bands by reading the length of the pages as they happened to stand, and those numbers then blocked
 * edits that were fine and justified one that was not.
 *
 * Google truncates past these two lengths, and it rewrites a title whose tail reads as a phrase on its own —
 * four pages were rewritten that way on 2026-09-30, and one title shipped at 63 characters before this file existed.
 */
const TITLE_MAX = 60
const DESCRIPTION_MAX = 160

type Page = { metadata: { title: string; description: string } }

/** Every format page the router knows. Kept in step by the first test below. */
const formatPages: Array<[string, Page]> = [
  [PAGE_PATHS.qboToCsv, qboToCsvHead],
  [PAGE_PATHS.qboToPdf, qboToPdfHead],
  [PAGE_PATHS.qfxToPdf, qfxToPdfHead],
  [PAGE_PATHS.qifToPdf, qifToPdfHead],
  [PAGE_PATHS.qboToXlsx, qboToXlsxHead],
  [PAGE_PATHS.ofxToExcel, ofxToExcelHead],
  [PAGE_PATHS.ofxToCsv, ofxToCsvHead],
  [PAGE_PATHS.ofxToXlsx, ofxToXlsxHead],
  [PAGE_PATHS.qfxToExcel, qfxToExcelHead],
  [PAGE_PATHS.qifToExcel, qifToExcelHead],
  [PAGE_PATHS.qifToCsv, qifToCsvHead],
  [PAGE_PATHS.csvToQif, csvToQifHead],
]

/** The non-format pages. Add a path here as well when a new one appears — `staticPaths` is what keeps the
 *  coverage check below from demanding a head module for a page that has none. */
const staticPaths: string[] = [PAGE_PATHS.pricing, PAGE_PATHS.about, PAGE_PATHS.privacy, PAGE_PATHS.terms]

const otherPages: Array<[string, Page]> = [
  ['/', en.home],
  [PAGE_PATHS.pricing, en.pricing],
  [PAGE_PATHS.about, en.about],
  [PAGE_PATHS.privacy, en.legal.privacy],
  [PAGE_PATHS.terms, en.legal.terms],
]

/** Pages the router serves that deliberately stay out of `PAGE_PATHS` (no breadcrumb, noindex).
 *  Listed by hand so the length limits below still see them. */
const orphanPages: Array<[string, Page]> = [['/partners', partnersHead]]

describe('page metadata length', () => {
  const originalBaseUrl = process.env.APP_BASE_URL

  beforeEach(() => {
    process.env.APP_BASE_URL = 'https://qbotoexcel.com'
  })

  afterEach(() => {
    if (originalBaseUrl === undefined) delete process.env.APP_BASE_URL
    else process.env.APP_BASE_URL = originalBaseUrl
  })

  /** The title as the head renders it, brand suffix and all — what Google actually reads. */
  function renderedTitle(page: Page): string {
    const head = seoHead('en', () => page.metadata as never, {})
    return (head.meta[0] as { title: string }).title
  }

  it('covers every format page the router lists', () => {
    const fromRouter = (Object.values(PAGE_PATHS) as string[]).filter((path) => !staticPaths.includes(path)).sort()
    expect(formatPages.map(([path]) => path).sort()).toEqual(fromRouter)
  })

  it('keeps every rendered title within 60 characters', () => {
    const out = [...formatPages, ...otherPages, ...orphanPages]
      .map(([path, page]) => ({ path, title: renderedTitle(page) }))
      .filter(({ title }) => title.length > TITLE_MAX)
      .map(({ path, title }) => `${path} — ${title.length} chars: ${title}`)
    expect(out).toEqual([])
  })

  it('keeps every description within 160 characters', () => {
    const out = [...formatPages, ...otherPages, ...orphanPages]
      .map(([path, page]) => ({ path, length: page.metadata.description.length }))
      .filter(({ length }) => length > DESCRIPTION_MAX)
      .map(({ path, length }) => `${path} — ${length} chars`)
    expect(out).toEqual([])
  })

  it('names the PDF download button copy on the one page that renders it', () => {
    // The shared download list branches on outputFocus==='pdf', whose label is an optional
    // ConverterCopy field: only this page supplies it, and without it the button renders
    // textless. Optional-plus-one-page-of-one needs an assertion, or nothing else would
    // spot the gap until a human clicked the button on a shipped page.
    expect(qboToPdf.converter.downloadPdf?.length).toBeGreaterThan(3)
    // The QFX twin renders the same button from the same optional field, and gets the same guard.
    expect(qfxToPdf.converter.downloadPdf?.length).toBeGreaterThan(3)
    // And the QIF page joins them.
    expect(qifToPdf.converter.downloadPdf?.length).toBeGreaterThan(3)
  })
})
