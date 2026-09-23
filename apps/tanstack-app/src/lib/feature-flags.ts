import { createServerFn } from '@tanstack/react-start'

/**
 * Public feature flags resolved from the server runtime.
 *
 * Keeping this server-side lets Workers deployments use the same runtime configuration
 * as every other application, without duplicating a VITE_ flag.
 *
 * It is also the only channel the browser has for the analytics configuration and the
 * consent decision: the ids live in Worker vars the client cannot read, and the
 * visitor's country is knowable only from the request. Resolving both here means the
 * consent banner is already correct in the server HTML, with nothing to correct after
 * hydration.
 */
export const getPublicFeatureFlags = createServerFn({ method: 'GET' }).handler(async () => {
  const { config } = await import('@config')
  const { getRequest } = await import('@tanstack/react-start/server')
  const { readConsentCookie, requiresConsent } = await import('@/lib/consent')

  let country = config.app.analytics.forceCountry
  let consentState: ReturnType<typeof readConsentCookie> = 'undecided'

  try {
    const request = getRequest() as Request & { cf?: { country?: string } }
    country = country || request.cf?.country || ''
    consentState = readConsentCookie(request.headers.get('cookie'))
  } catch {
    // No request context (a build-time render, say). An unknown country counts as
    // managed and an unknown choice as undecided, which is the safe pair.
  }

  return {
    affiliateEnabled: config.affiliate.enabled,
    analytics: {
      gaId: config.app.analytics.gaId,
      clarityId: config.app.analytics.clarityId,
      host: new URL(config.app.baseUrl).hostname,
    },
    consent: {
      required: requiresConsent(country),
      state: consentState,
    },
  }
})
