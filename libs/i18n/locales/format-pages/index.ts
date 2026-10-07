/**
 * Types only, and deliberately so.
 *
 * There is no runtime map here. A value map would mean that one `import { formatPages }` — a
 * plausible thing to reach for — links all eight pages' prose into whatever asked for it, which
 * is the one thing this directory is arranged to prevent. Every entry below is a `typeof` query
 * on a module that only its own route imports, so this file emits nothing at runtime and cannot
 * be imported for a value at all.
 *
 * A route imports its prose module directly:
 *
 *   import { qboToXlsx } from '@libs/i18n/locales/format-pages/qbo-to-xlsx'
 */

/** Every page's copy, under the name its route passes to `FormatPage`. */
type FormatPageMap = {
  qboToCsv: typeof import('./qbo-to-csv')['qboToCsv']
  qboToPdf: typeof import('./qbo-to-pdf')['qboToPdf']
  qfxToPdf: typeof import('./qfx-to-pdf')['qfxToPdf']
  qifToPdf: typeof import('./qif-to-pdf')['qifToPdf']
  qboToXlsx: typeof import('./qbo-to-xlsx')['qboToXlsx']
  ofxToExcel: typeof import('./ofx-to-excel')['ofxToExcel']
  ofxToCsv: typeof import('./ofx-to-csv')['ofxToCsv']
  ofxToXlsx: typeof import('./ofx-to-xlsx')['ofxToXlsx']
  qfxToExcel: typeof import('./qfx-to-excel')['qfxToExcel']
  qifToExcel: typeof import('./qif-to-excel')['qifToExcel']
  qifToCsv: typeof import('./qif-to-csv')['qifToCsv']
  csvToQif: typeof import('./csv-to-qif')['csvToQif']
}

/** The pages the site has, named the way their routes name them. */
export type FormatPageKey = keyof FormatPageMap

/** One page's copy — what a route hands to `FormatPage`, and what its `sections` are checked against. */
export type FormatPageCopy<K extends FormatPageKey> = FormatPageMap[K]
