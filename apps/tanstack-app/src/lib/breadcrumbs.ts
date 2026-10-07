import type { Translations } from '@libs/i18n'

export interface Crumb {
  name: string
  path: string
}

/**
 * Public content pages that carry a breadcrumb: i18n key -> pathname.
 *
 * A pathname that is not listed here renders no breadcrumb. The homepage (it is
 * the root), the auth pages, `/dashboard`, the payment result pages, every
 * `/admin` route and any unknown path all fall through to `null` on purpose.
 */
export const PAGE_PATHS = {
  qboToCsv: '/qbo-to-csv',
  qboToXlsx: '/qbo-to-xlsx',
  qboToPdf: '/qbo-to-pdf',
  qfxToPdf: '/qfx-to-pdf',
  qifToPdf: '/qif-to-pdf',
  ofxToExcel: '/ofx-to-excel',
  ofxToCsv: '/ofx-to-csv',
  ofxToXlsx: '/ofx-to-xlsx',
  qfxToExcel: '/qfx-to-excel',
  qifToExcel: '/qif-to-excel',
  qifToCsv: '/qif-to-csv',
  csvToQif: '/csv-to-qif',
  pricing: '/pricing',
  about: '/about',
  privacy: '/privacy',
  terms: '/terms',
} as const

export type BreadcrumbPage = keyof typeof PAGE_PATHS

const PATH_TO_PAGE = Object.fromEntries(
  Object.entries(PAGE_PATHS).map(([page, path]) => [path, page as BreadcrumbPage]),
) as Record<string, BreadcrumbPage>

/**
 * The trail for a path, or `null` when the page should not show one.
 *
 * The site is flat, so every trail is two levels: `Home` plus the current page.
 * Both the visible breadcrumb and the `BreadcrumbList` JSON-LD are built from
 * this one function, so the two can never drift apart.
 */
export function breadcrumbTrail(t: Translations, pathname: string): Crumb[] | null {
  const page = PATH_TO_PAGE[pathname]
  if (!page) return null
  return [
    { name: t.breadcrumbs.home, path: '/' },
    { name: t.breadcrumbs[page], path: pathname },
  ]
}

/** A schema.org `BreadcrumbList` node, ready to drop into a JSON-LD `@graph`. */
export function breadcrumbJsonLd(crumbs: Crumb[], siteUrl: string): object {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: `${siteUrl}${crumb.path}`,
    })),
  }
}
