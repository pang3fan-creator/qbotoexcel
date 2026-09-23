import { describe, expect, it } from 'vitest'
import {
  clarityAllowedOn,
  pageViewAllowedOn,
} from '../../../apps/tanstack-app/src/lib/analytics-scope'

describe('pageViewAllowedOn', () => {
  it('reports the public site and the account area', () => {
    for (const path of ['/', '/qbo-to-csv', '/ofx-to-excel', '/pricing', '/about', '/privacy', '/dashboard']) {
      expect(pageViewAllowedOn(path), path).toBe(true)
    }
  })

  it('skips the internal tooling', () => {
    expect(pageViewAllowedOn('/admin')).toBe(false)
    expect(pageViewAllowedOn('/admin/users')).toBe(false)
  })
})

describe('clarityAllowedOn', () => {
  it('replays the public site', () => {
    for (const path of ['/', '/qbo-to-csv', '/ofx-to-excel', '/pricing', '/about']) {
      expect(clarityAllowedOn(path), path).toBe(true)
    }
  })

  it('never replays the admin or the account area', () => {
    expect(clarityAllowedOn('/admin')).toBe(false)
    expect(clarityAllowedOn('/admin/users')).toBe(false)
    expect(clarityAllowedOn('/dashboard')).toBe(false)
    expect(clarityAllowedOn('/dashboard/subscription')).toBe(false)
  })
})
