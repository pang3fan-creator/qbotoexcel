import { describe, expect, it } from 'vitest'
import {
  CONSENT_COOKIE,
  CONSENT_MAX_AGE_SECONDS,
  consentCookieValue,
  readConsentCookie,
  requiresConsent,
} from '../../../apps/tanstack-app/src/lib/consent'

describe('requiresConsent', () => {
  it('asks for a choice across the EEA, the UK and Canada', () => {
    for (const country of ['DE', 'FR', 'IE', 'SE', 'IS', 'LI', 'NO', 'GB', 'CA']) {
      expect(requiresConsent(country), country).toBe(true)
    }
  })

  it('leaves the rest of the world without a banner', () => {
    for (const country of ['US', 'JP', 'BR', 'AU', 'IN', 'SG', 'CH']) {
      expect(requiresConsent(country), country).toBe(false)
    }
  })

  it('treats a country it cannot read as managed', () => {
    expect(requiresConsent('')).toBe(true)
    expect(requiresConsent(undefined)).toBe(true)
    expect(requiresConsent(null)).toBe(true)
    // Cloudflare reports 'T1' for Tor exits: not a country code, so treat it strictly.
    expect(requiresConsent('T1')).toBe(true)
    // Cloudflare reports 'XX' for clients it cannot geolocate, same as an unknown.
    expect(requiresConsent('XX')).toBe(true)
  })

  it('does not manage a two-letter code that is simply not on the list', () => {
    expect(requiresConsent('ZZ')).toBe(false)
    expect(requiresConsent('NL')).toBe(true)
  })

  it('ignores case and surrounding whitespace', () => {
    expect(requiresConsent(' de ')).toBe(true)
    expect(requiresConsent('us')).toBe(false)
  })
})

describe('consent cookie', () => {
  it('reads a stored choice wherever it sits in the string', () => {
    expect(readConsentCookie(`${CONSENT_COOKIE}=granted`)).toBe('granted')
    expect(readConsentCookie(`theme=dark; ${CONSENT_COOKIE}=denied; other=1`)).toBe('denied')
  })

  it('treats anything else as undecided', () => {
    expect(readConsentCookie('')).toBe('undecided')
    expect(readConsentCookie(null)).toBe('undecided')
    expect(readConsentCookie(undefined)).toBe('undecided')
    expect(readConsentCookie(`${CONSENT_COOKIE}=maybe`)).toBe('undecided')
    // A cookie whose name merely starts the same way must not be mistaken for it.
    expect(readConsentCookie('analytics_consent_extra=granted')).toBe('undecided')
  })

  it('writes a cookie that parses back to the same choice', () => {
    for (const state of ['granted', 'denied'] as const) {
      const written = consentCookieValue(state)
      expect(written).toContain('path=/')
      expect(written).toContain(`max-age=${CONSENT_MAX_AGE_SECONDS}`)
      expect(written).toContain('samesite=lax')
      expect(readConsentCookie(written.split(';')[0].trim())).toBe(state)
    }
  })
})
