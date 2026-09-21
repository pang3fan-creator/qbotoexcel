import { createFileRoute, notFound, redirect } from '@tanstack/react-router'
import { isValidLocale } from '@libs/i18n'

export const Route = createFileRoute('/$lang/$')({
  beforeLoad: ({ params, location }) => {
    // Only the legacy locale prefix redirects. Every other multi-segment path that
    // reached this catch-all matched no route, so it is a genuine 404.
    if (!isValidLocale(params.lang)) throw notFound()
    const target = `/${params._splat || ''}`
    const query = location.href ? new URL(location.href, 'http://localhost').search : ''
    throw redirect({ href: `${target}${query}` })
  },
})
