/**
 * Where analytics is allowed to run.
 *
 * Kept as pure predicates rather than inline checks so the exclusions are testable:
 * the paths that matter most (`/admin`, `/dashboard`) are exactly the ones a browser
 * check cannot reach without an authenticated session.
 */

/** The internal tooling is not part of the public funnel, so it is not reported. */
export function pageViewAllowedOn(pathname: string): boolean {
  return !pathname.startsWith('/admin')
}

/** Session replay is not wanted where the page shows account data. */
export function clarityAllowedOn(pathname: string): boolean {
  return !pathname.startsWith('/admin') && !pathname.startsWith('/dashboard')
}
