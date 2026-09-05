import { createFileRoute, redirect } from '@tanstack/react-router'
import { isValidLocale } from '@libs/i18n'

export const Route = createFileRoute('/$lang/')({
  beforeLoad: ({ params }) => {
    if (!isValidLocale(params.lang)) throw redirect({ to: '/' })
    throw redirect({ to: '/' })
  },
})
