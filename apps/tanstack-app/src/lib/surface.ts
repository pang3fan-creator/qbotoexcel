import { useRouterState } from '@tanstack/react-router'

/**
 * Which surface the page wears.
 *
 * Read by the radius rules in `src/styles.css` (the public site is square, `/admin`
 * keeps the shipped theme) and by the analytics components, which stay off the internal
 * tooling entirely.
 *
 * Derived from the pathname so it is already correct in the server HTML — nothing flips
 * after hydration, so nothing flashes.
 */
export function useSurface(): 'public' | 'admin' {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  return pathname.startsWith('/admin') ? 'admin' : 'public'
}
