import { createFileRoute, notFound, redirect } from '@tanstack/react-router'
import { isValidLocale } from '@libs/i18n'

export const Route = createFileRoute('/$lang/')({
  beforeLoad: ({ params }) => {
    // A valid locale is a legacy prefix and belongs at the root. Any other single
    // segment matched no route, so it is a genuine 404 rather than a trip home.
    if (isValidLocale(params.lang)) throw redirect({ to: '/' })
    throw notFound()
  },
})
