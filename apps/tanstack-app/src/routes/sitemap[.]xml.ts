import { config } from '@config'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: () => {
        // `lastmod` is hand-maintained: bump a page's date when its content actually
        // changes. Stamping "today" on every build teaches crawlers to ignore the hint.
        // The legal pages stay at their own date — only their chrome (a breadcrumb) has
        // moved since, and that is not worth a recrawl.
        const entries: Array<{ path: string; lastmod: string }> = [
          { path: '/', lastmod: '2026-10-17' },
          { path: '/qbo-to-csv', lastmod: '2026-09-28' },
          { path: '/qbo-to-xlsx', lastmod: '2026-10-20' },
          { path: '/ofx-to-excel', lastmod: '2026-09-21' },
          { path: '/ofx-to-csv', lastmod: '2026-09-30' },
          { path: '/qbo-to-pdf', lastmod: '2026-10-04' },
          { path: '/qfx-to-pdf', lastmod: '2026-10-04' },
          { path: '/qif-to-pdf', lastmod: '2026-10-07' },
          { path: '/ofx-to-xlsx', lastmod: '2026-09-26' },
          { path: '/qfx-to-excel', lastmod: '2026-10-20' },
          { path: '/qif-to-excel', lastmod: '2026-10-20' },
          { path: '/qif-to-csv', lastmod: '2026-09-29' },
          { path: '/csv-to-qif', lastmod: '2026-09-29' },
          { path: '/pricing', lastmod: '2026-09-21' },
          { path: '/about', lastmod: '2026-10-17' },
          { path: '/privacy', lastmod: '2026-09-09' },
          { path: '/terms', lastmod: '2026-09-09' },
        ]
        const body = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...entries.map(
            ({ path, lastmod }) =>
              `  <url>\n    <loc>${new URL(path, config.app.baseUrl).href}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`,
          ),
          '</urlset>',
          '',
        ].join('\n')

        return new Response(body, {
          headers: {
            'Cache-Control': 'public, max-age=3600, s-maxage=86400',
            'Content-Type': 'application/xml; charset=utf-8',
          },
        })
      },
    },
  },
})
