import { config } from '@config'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/robots.txt')({
  server: {
    handlers: {
      GET: () => {
        const sitemapUrl = new URL('/sitemap.xml', config.app.baseUrl).href
        const body = [
          'User-agent: *',
          'Allow: /',
          'Disallow: /admin',
          'Disallow: /api',
          'Disallow: /dashboard',
          'Disallow: /signin',
          'Disallow: /signup',
          'Disallow: /forgot-password',
          'Disallow: /reset-password',
          'Disallow: /payment-success',
          'Disallow: /payment-cancel',
          '',
          `Sitemap: ${sitemapUrl}`,
          '',
        ].join('\n')

        return new Response(body, {
          headers: {
            'Cache-Control': 'public, max-age=3600, s-maxage=86400',
            'Content-Type': 'text/plain; charset=utf-8',
          },
        })
      },
    },
  },
})
