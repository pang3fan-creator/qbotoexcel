# Product marketing context: QBOtoExcel

Document version: v2 · Last updated: 2026-10-03

> Read by the marketing skills (`analytics`, `attribution`, `ab-testing`, …) before they
> ask anything. Keep it factual — if a claim is not verifiable against the live site, it
> does not belong here.

## What it is

A browser-based converter that turns QuickBooks `.qbo` files and bank `.ofx` / `.qfx`
statements into Excel (`.xlsx`) or CSV. The conversion runs entirely in the visitor's
browser: no upload, no account, no per-file fee. Seven fields per row — date, type,
amount, name, memo, transaction id, account.

## Who it is for

People who exported bank or QuickBooks activity and need it in a spreadsheet:

- small-business owners doing monthly reconciliation without accounting software;
- bookkeepers and accountants receiving a client's statement as a `.qbo` or `.ofx`;
- anyone whose bank only offers OFX exports and whose spreadsheet refuses to open them.

They arrive from search ("qbo to excel", "qbo to csv", "ofx to excel") or from a
directory listing. Most need one file converted, once.

## Positioning

- **Privacy is the differentiator, and it is structural.** The file never leaves the
  device; there is no upload step to trust. Everything else on the market uploads.
- **Free and account-free for single files.** Free is not a trial: there is no file
  limit, no watermark, no signup wall.
- Speed and legibility beat features: one file in, a sortable table out.

## The funnel

| Stage | Where | Tracked as |
| --- | --- | --- |
| Land | homepage, three tool pages, from search or a directory | `page_view` |
| Choose a file | the converter widget | (GA4 `file_download` / no custom event) |
| Convert | the same widget | `file_converted`, or `conversion_failed` |
| Download | the same widget | — |
| Pro interest | pricing page, waitlist mailto | `cta_clicked` |

Primary conversion today: **`file_converted`**. Nothing is sold on the public converter,
so there is no revenue event yet.

## Pricing

- **Free** — $0, available now: single-file conversions, unlimited.
- **Pro** — $10/mo planned, not available yet: batch conversion, early access, priority
  support. The waitlist is a `mailto:` link.

Copy for both lives in `libs/i18n/locales/en.ts` (`pricing.*`), which is also where the
`llms.txt` route reads it from. Never restate a price anywhere else by hand.

## Compliance constraints that shape marketing

- Cookie consent is required in the EEA, the UK and Canada. Analytics is strict-mode
  there: nothing loads before an explicit accept. See `docs/analytics/tracking-plan.md`.
- No PII in analytics properties, ever — not a file name, not a row count.
- Every user-visible string comes from `libs/i18n/locales/en.ts`; nothing is hardcoded.
- Never state a number, price, limit or capability that cannot be verified against the
  site's own facts.
- `meta keywords` is never emitted anywhere.

## Channels in use

Search (primary), directory listings (exchange badges kept on an unlinked, `noindex`
`/partners` page — all `nofollow`, absent from the sitemap and linked from nowhere), and
AI answer surfaces via `llms.txt`. New exchange badges go on `/partners`, never the
homepage. Social and email are not running yet.

## Changelog

- v2 · 2026-10-03 — directory badges moved off the homepage to an unlinked, `noindex`
  `/partners` page (`nofollow`, absent from the sitemap): the wall no longer sits on any
  crawlable path, and new exchange badges are added there.
- v1 · 2026-09-23 — first version. Product, audience, positioning, funnel, pricing, compliance constraints and channels, each checked against the live site or the code.
