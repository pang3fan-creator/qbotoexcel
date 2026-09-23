/**
 * Consent for analytics, kept as pure functions so the rules stay testable.
 *
 * The managed list is the common baseline for requiring a choice before analytics
 * cookies are set: the EEA (the EU 27 plus Iceland, Liechtenstein and Norway), the
 * United Kingdom, and Canada. Switzerland is deliberately absent — it exempts
 * analytics cookies that are not used for profiling. Add 'CH' here if that reading
 * ever changes.
 */
export const CONSENT_COOKIE = 'analytics_consent'

/** How long a choice is remembered before the visitor is asked again. */
export const CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 180

const MANAGED_COUNTRIES = [
  // EU 27
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR',
  'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK',
  'SI', 'ES', 'SE',
  // EEA beyond the EU
  'IS', 'LI', 'NO',
  // United Kingdom and Canada
  'GB', 'CA',
]

export type ConsentState = 'granted' | 'denied' | 'undecided'

/**
 * Whether this country requires an explicit opt-in before analytics cookies are set.
 *
 * Only codes that cannot be read at all fall back to the strict side: a missing value, a
 * non-country value such as 'T1' for Tor exits, and Cloudflare's 'XX' for clients it
 * cannot geolocate. Any other two-letter code is judged purely by the list below, so an
 * unlisted one — a country outside the managed regions — is simply not managed.
 */
export function requiresConsent(country: string | undefined | null): boolean {
  const code = (country ?? '').trim().toUpperCase()
  // Cloudflare reports 'XX' for clients it cannot geolocate; that is unknown, not a country.
  if (!/^[A-Z]{2}$/.test(code) || code === 'XX') return true
  return MANAGED_COUNTRIES.includes(code)
}

/**
 * Read the stored choice.
 *
 * Takes the raw `document.cookie` string, or the `cookie` request header on the
 * server, so the same parse serves both sides.
 */
export function readConsentCookie(cookieString: string | null | undefined): ConsentState {
  const found = (cookieString ?? '')
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${CONSENT_COOKIE}=`))
  const value = found?.slice(CONSENT_COOKIE.length + 1)
  return value === 'granted' || value === 'denied' ? value : 'undecided'
}

/** The cookie to write for a choice, ready to assign to `document.cookie`. */
export function consentCookieValue(state: Exclude<ConsentState, 'undecided'>): string {
  const secure = typeof window !== 'undefined' && window.location.protocol === 'https:' ? '; secure' : ''
  return `${CONSENT_COOKIE}=${state}; path=/; max-age=${CONSENT_MAX_AGE_SECONDS}; samesite=lax${secure}`
}

/** Broadcast after a choice is written, so the analytics loader can start or stay idle. */
export const CONSENT_CHANGED_EVENT = 'analytics-consent-changed'
