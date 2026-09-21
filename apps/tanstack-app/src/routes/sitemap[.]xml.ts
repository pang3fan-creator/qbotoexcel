import { config } from '@config'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: () => {
        const paths = ['/', '/qbo-to-csv', '/qbo-to-xlsx', '/ofx-to-excel', '/pricing', '/privacy', '/terms']
        const body = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...paths.map((p) => `  <url>\n    <loc>${new URL(p, config.app.baseUrl).href}</loc>\n  </url>`),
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
