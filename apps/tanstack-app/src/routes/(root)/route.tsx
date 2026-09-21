import { createFileRoute, Outlet, useRouterState } from '@tanstack/react-router'
import { PublicChrome } from '@/components/public-chrome'

export const Route = createFileRoute('/(root)')({
  component: RootLayout,
})

function RootLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  return (
    <PublicChrome showBadges={pathname === '/'}>
      <Outlet />
    </PublicChrome>
  )
}
