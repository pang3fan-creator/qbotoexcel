import { useCallback, useEffect, useRef } from 'react'
import { useLoaderData, useRouterState } from '@tanstack/react-router'
import { track, setAnalyticsSink } from '@/lib/analytics-events'
import { clarityAllowedOn, pageViewAllowedOn } from '@/lib/analytics-scope'
import { CONSENT_CHANGED_EVENT, readConsentCookie } from '@/lib/consent'
import { useSurface } from '@/lib/surface'

interface GtagWindow extends Window {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
  clarity?: ((...args: unknown[]) => void) & { q?: unknown[] }
}

function injectGa(id: string): void {
  const w = window as GtagWindow
  w.dataLayer = w.dataLayer || []
  w.gtag = w.gtag || function gtag() {
    // Google's snippet pushes the `arguments` object; the tag loader understands both.
    w.dataLayer!.push(arguments)
  }
  w.gtag('consent', 'default', {
    analytics_storage: 'granted',
    // This site runs no advertising, so every ad signal stays denied.
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  w.gtag('js', new Date())
  // page_view is sent by this component instead, so a client-side navigation cannot be
  // double counted and /admin can be excluded.
  w.gtag('config', id, { send_page_view: false })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
  document.head.appendChild(script)
}

function injectClarity(id: string): void {
  const w = window as GtagWindow
  if (!w.clarity) {
    const queued = function clarity() {
      w.clarity!.q = w.clarity!.q || []
      w.clarity!.q.push(arguments)
    } as GtagWindow['clarity']
    w.clarity = queued
  }
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.clarity.ms/tag/${encodeURIComponent(id)}`
  document.head.appendChild(script)
}

/**
 * Starts GA4 and Microsoft Clarity once, and only where they are allowed.
 *
 * Nothing is injected during SSR. The ids live in Worker vars the browser cannot read,
 * and the project has already been bitten once by a head tag whose value differed
 * between the server and the client — so the tags are created here, after hydration,
 * from configuration the root loader handed over.
 *
 * Every precondition has to hold: an id is configured, the host is the production one
 * (which keeps local runs and preview deployments clean without a GA4 admin filter),
 * the surface is not `/admin`, and — where the visitor's country requires it — consent
 * has been granted.
 *
 * It also waits before it injects anything. GA4 and Clarity are ~200 KiB between them —
 * the second-largest thing on the page after the entry bundle — and Lighthouse's
 * largest-contentful-paint graph counts *every* request that finished before the observed
 * paint, whatever its priority. Started during the paint, they are part of it. So they
 * start on the first interaction, or 2.5 s in, whichever comes first.
 *
 * The cost is deliberate and it is a measurement loss: a visit that ends inside those
 * 2.5 s without a single interaction reaches GA4 as nothing at all. That is the accepted
 * trade for taking ~200 KiB off the critical path of every page view.
 *
 * And the trade is not free in the other direction either: the same move that takes the
 * tags out of the LCP graph puts their main-thread work after the first contentful paint,
 * which is where total blocking time is counted. Before, they ran before it. So this can
 * buy LCP at TBT's expense, and only a re-run of PSI against the deploy says which wins.
 */
export function AnalyticsScripts() {
  const analytics = useLoaderData({ from: '__root__', select: (d) => d.analytics })
  const consent = useLoaderData({ from: '__root__', select: (d) => d.consent })
  const surface = useSurface()
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const started = useRef({ ga: false, clarity: false })
  const lastPageView = useRef<string | null>(null)

  const sendPageView = useCallback((path: string) => {
    if (!started.current.ga) return
    if (!pageViewAllowedOn(path)) return
    if (lastPageView.current === path) return
    lastPageView.current = path
    track('page_view', { page_location: window.location.href, page_title: document.title })
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (surface === 'admin') return
    if (!analytics.gaId && !analytics.clarityId) return
    // Analytics only ever runs on the configured host, so previews stay silent.
    if (window.location.hostname !== analytics.host) {
      console.info('[analytics] skipped: the serving host does not match the configured host')
      return
    }

    const start = () => {
      if (consent.required && readConsentCookie(document.cookie) !== 'granted') return
      if (analytics.gaId && !started.current.ga) {
        injectGa(analytics.gaId)
        started.current.ga = true
        setAnalyticsSink((event, props) => (window as GtagWindow).gtag?.('event', event, props))
        sendPageView(window.location.pathname)
      }
      if (analytics.clarityId && !started.current.clarity && clarityAllowedOn(window.location.pathname)) {
        injectClarity(analytics.clarityId)
        started.current.clarity = true
      }
    }

    window.addEventListener(CONSENT_CHANGED_EVENT, start)

    // Consent, when it is granted, calls `start` directly — it is never deferred.
    let timeoutId: number | undefined
    const events = ['pointerdown', 'keydown', 'touchstart', 'scroll'] as const
    const stopWaiting = () => {
      for (const event of events) window.removeEventListener(event, startOnce)
      if (timeoutId === undefined) return
      window.clearTimeout(timeoutId)
      timeoutId = undefined
    }
    const startOnce = () => {
      stopWaiting()
      start()
    }
    for (const event of events) window.addEventListener(event, startOnce, { once: true, passive: true })
    // Deliberately later than the largest contentful paint of a normal load. Lantern — the
    // model behind the PSI score — counts a request towards the LCP only if it *finished*
    // before the observed paint, so the tags have to start after it to fall outside that
    // window. 2.5 s clears the ~1.3 s paint this page takes with room to spare.
    timeoutId = window.setTimeout(startOnce, 2500)

    return () => {
      stopWaiting()
      window.removeEventListener(CONSENT_CHANGED_EVENT, start)
    }
  }, [analytics.gaId, analytics.clarityId, analytics.host, consent.required, sendPageView, surface])

  // One page_view per navigation, skipping the paths above.
  useEffect(() => {
    sendPageView(pathname)
  }, [pathname, sendPageView])

  // Best effort: if a session that started on a public page walks into account data,
  // ask Clarity to stop before it records anything there. A queued unknown command in
  // the boot snippet is ignored, so this is safe even if the call is unsupported.
  useEffect(() => {
    if (!started.current.clarity || clarityAllowedOn(pathname)) return
    ;(window as GtagWindow).clarity?.('stop')
  }, [pathname])

  return null
}
