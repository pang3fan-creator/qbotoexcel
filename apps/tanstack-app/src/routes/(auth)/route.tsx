import { createFileRoute, Outlet } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'
import { Logo } from '@libs/react-shared/ui/logo'
import { redirectIfAuthenticated } from '@/lib/auth-guard'
import { SharedAppProvider } from '@libs/react-shared/providers/app-context'
import { PageEntrance } from '@/components/reveal'
import { useTranslation } from '@/hooks/use-translation'

export const Route = createFileRoute('/(auth)')({
  beforeLoad: async () => {
    await redirectIfAuthenticated()
  },
  component: AuthLayout,
})

function AuthLayout() {
  const { t, locale } = useTranslation()
  return (
    <SharedAppProvider value={{ t, locale }}>
      <main className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
        <PageEntrance className="flex w-full max-w-sm flex-col gap-6">
          <Link to="/" className="self-center"><Logo size="md" /></Link>
          <Outlet />
        </PageEntrance>
      </main>
    </SharedAppProvider>
  )
}
