import { createFileRoute, redirect } from '@tanstack/react-router'
import { isValidLocale } from '@libs/i18n'

export const Route = createFileRoute('/$lang/$')({
  beforeLoad: ({ params, location }) => {
    if (!isValidLocale(params.lang)) throw redirect({ to: '/' })
    const target = `/${params._splat || ''}`
    const query = location.href ? new URL(location.href, 'http://localhost').search : ''
    throw redirect({ href: `${target}${query}` })
  },
})
