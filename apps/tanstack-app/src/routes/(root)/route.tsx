import { createFileRoute, Outlet } from '@tanstack/react-router'
import { PublicChrome } from '@/components/public-chrome'

export const Route = createFileRoute('/(root)')({
  component: RootLayout,
})

function RootLayout() {
  return (
    <PublicChrome>
      <Outlet />
    </PublicChrome>
  )
}
