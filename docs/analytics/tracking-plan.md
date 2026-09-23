# QBOtoExcel Tracking Plan

> Owned by the `analytics` skill. Read this before adding an event; update it in the same
> commit as any change to `apps/tanstack-app/src/lib/analytics-events.ts`.

## Overview

| | |
| --- | --- |
| Tools | Google Analytics 4 (gtag.js, no GTM), Microsoft Clarity (session replay) |
| Measurement ID | `GA_MEASUREMENT_ID` Worker var (empty = analytics fully off) |
| Clarity project ID | `CLARITY_PROJECT_ID` Worker var (empty = replay off) |
| Code | `src/lib/analytics-events.ts` (names + properties), `src/components/analytics.tsx` (loading), `src/lib/consent.ts` (consent), `src/components/consent-banner.tsx` (banner) |
| Consent | Strict, region-scoped. See below. |
| Last updated | 2026-09-23 |

Nothing is injected during SSR and nothing loads off the production host: the ids are
Worker vars the browser cannot read, and the tags are created after hydration from the
configuration the root loader hands over. Local runs and preview deployments therefore
stay silent without a GA4 filter.

## Decisions this data has to serve

1. Which pages bring people who actually convert a file (not just land and leave)?
2. Where does the converter funnel break — a file that never parses, or a parse that
   produces nothing?
3. Which statement formats and output formats people actually use (QBO vs OFX, XLSX vs CSV).
4. Do the closing CTAs earn clicks on each page?

Anything that does not inform one of those is not tracked.

## Events

| Event Name | Description | Properties | Trigger |
| --- | --- | --- | --- |
| `page_view` | Page seen, including client-side navigations | `page_location`, `page_title` | Mount, and every route change except `/admin` |
| `file_converted` | A statement was parsed and a file was produced | `source_format`, `output_format`, `row_band` | Successful conversion |
| `conversion_failed` | A conversion attempt did not produce rows | `reason` | Decode error, empty result, or an unexpected failure |
| `cta_clicked` | The closing call-to-action was clicked | `cta_location` | Click on the shared `CtaSection` button |

Property values:

| Property | Values |
| --- | --- |
| `source_format` | `qbo`, `ofx`, `qfx` |
| `output_format` | `xlsx`, `csv`, `both` |
| `row_band` | `1-10`, `11-100`, `101-1000`, `1000+` |
| `reason` | `decode_error`, `empty_result`, `unknown` |
| `cta_location` | the pathname the CTA was clicked on |

Automatic GA4 enhanced-measurement events are left on and deliberately not duplicated
by hand: `scroll`, `outbound_click`, `file_download`. **Turn off "Page changes based on
browser history events"** in the GA4 data stream, or client-side navigations will be
counted twice.

## Custom dimensions

Register these in GA4 Admin → Data display → Custom definitions (event scope) or they
cannot be used in reports:

| Name | Scope | Parameter |
| --- | --- | --- |
| Source format | Event | `source_format` |
| Output format | Event | `output_format` |
| Row band | Event | `row_band` |
| Failure reason | Event | `reason` |
| CTA location | Event | `cta_location` |

## Conversions

| Conversion | Event | Counting |
| --- | --- | --- |
| File converted | `file_converted` | Every event |

Mark it in GA4 Admin → Events. No conversion value is set: nothing is sold on the
public converter yet.

## Privacy

- **No PII, ever.** The only keys that reach the data layer are the ones in the table
  above; `track()` forwards nothing else, so even a mis-typed call cannot leak a file
  name, an exact row count or an account id. A unit test asserts this.
- `row_band` exists so reports can separate a small statement from a large one without
  the exact count leaving the browser.
- Clarity records sessions, so the converters carry `data-clarity-mask="true"`: the
  file name a visitor picked is never captured. Clarity is not loaded on `/admin` or
  `/dashboard`, and a session that navigates into either is asked to stop.
- Ad signals (`ad_storage`, `ad_user_data`, `ad_personalization`) stay denied — this
  site runs no advertising.

## Consent

- Managed regions: the EEA (EU 27 + Iceland, Liechtenstein, Norway), the United Kingdom
  and Canada. Everywhere else is measured without a banner.
- Strict mode: in a managed region **nothing loads until the visitor accepts** (no
  cookieless pings). Declining loads nothing at all.
- The choice lives in the `analytics_consent` cookie for 180 days. There is no
  in-page way to change it; clearing cookies is the withdrawal path (owner decision).
- The banner links to the privacy policy, which names both providers, the cookie and
  the 180-day lifetime.
- The banner is rendered in the server HTML — the root loader resolves the country and
  reads the stored choice — so it never flashes in after hydration.
- `requiresConsent()` treats a missing or non-country value (`''`, `T1` for Tor, `XX`
  for an ungeolocatable client) as managed.

## UTM conventions

Lowercase, underscored, always set on anything we publish:

| Parameter | Convention | Example |
| --- | --- | --- |
| `utm_source` | the site or platform | `producthunt`, `newsletter`, `saashub` |
| `utm_medium` | the channel type | `listing`, `email`, `social` |
| `utm_campaign` | the push, `yyyy-mm-topic` | `2026-10-launch` |
| `utm_content` | the asset when several point to one page | `hero_cta`, `footer_link` |

Never tag internal links, and never mix a `?ref=` referral with a UTM on the same URL.

## Phase 2 (planned, not implemented)

Account and revenue events, once the Pro plan is live: `sign_up`, `login`,
`purchase_completed`, `subscription_cancelled`, and attribution reconciliation across
GA4 and the payment provider. Add them here first, then implement.
