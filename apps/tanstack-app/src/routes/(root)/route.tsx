import { createFileRoute, Outlet } from '@tanstack/react-router'
import Header from '@/components/global-header'
import { SiteFooter } from '@/components/site-footer'
import { SharedAppProvider } from '@libs/react-shared/providers/app-context'
import { useTranslation } from '@/hooks/use-translation'

export const Route = createFileRoute('/(root)')({
  component: RootLayout,
})

function RootLayout() {
  const { t, locale } = useTranslation()
  return (
    <SharedAppProvider value={{ t, locale }}>
      <Header />
      <main><Outlet /></main>
      <SiteFooter />
    </SharedAppProvider>
  )
}
