import { createFileRoute, Outlet } from '@tanstack/react-router'
import { SidebarProvider, SidebarTrigger } from '@libs/react-shared/ui/sidebar'
import { AppSidebar } from '@/components/admin/app-sidebar'
import { requireAdmin } from '@/lib/auth-guard'
import { SharedAppProvider } from '@libs/react-shared/providers/app-context'
import { useTranslation } from '@/hooks/use-translation'

export const Route = createFileRoute('/admin')({
  beforeLoad: async () => {
    await requireAdmin()
  },
  head: () => ({
    meta: [{ name: 'robots', content: 'noindex, nofollow' }],
  }),
  component: AdminLayout,
})

function AdminLayout() {
  const { t, locale } = useTranslation()
  return (
    <SharedAppProvider value={{ t, locale }}>
      <SidebarProvider>
        <AppSidebar />
        <main className="flex-grow"><SidebarTrigger /><Outlet /></main>
      </SidebarProvider>
    </SharedAppProvider>
  )
}
