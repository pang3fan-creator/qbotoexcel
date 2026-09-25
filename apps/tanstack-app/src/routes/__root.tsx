/// <reference types="vite/client" />
import { useEffect, type ReactNode } from 'react'
import {
  Link,
  Outlet,
  createRootRoute,
  HeadContent,
  Scripts,
  useLoaderData,
  useRouterState,
} from '@tanstack/react-router'
import { config } from '@config'
import { APP_BASE_URL_META, safeBaseUrl } from '@/lib/seo'
import { getPublicFeatureFlags } from '@/lib/feature-flags'
import { useSurface } from '@/lib/surface'
import { locales } from '@libs/i18n'
import { ThemeProvider } from '@libs/react-shared/hooks/use-theme'
import { ThemeScript } from '@libs/react-shared/components/theme-script'
import { Toaster } from '@libs/react-shared/ui/sonner'
import { Button } from '@libs/react-shared/ui/button'
import { useTranslation } from '@/hooks/use-translation'
import { PublicChrome } from '@/components/public-chrome'
import { PageEntrance } from '@/components/reveal'
import { AnalyticsScripts } from '@/components/analytics'
import { ConsentBanner } from '@/components/consent-banner'
import '../styles.css'

/**
 * Ceiling on how long the below-the-fold entrance wrappers may stay hidden if the app
 * never hydrates. The first block is no longer part of this: it is painted with the
 * first frame and never hidden.
 *
 * Not a promise of "instant" — it is the point at which we stop waiting for a bundle
 * that is probably never coming. A healthy load hydrates in ~0.2s locally, and only a
 * connection slow enough to make the wait worse than the missing animation will reach
 * this value, so in practice it fires only on genuine failure.
 *
 * Deliberately not shorter: once the mark is dropped it is never restored, because
 * re-adding it after hydration would snap already-visible content back to `opacity:0`
 * and flash. So a false positive costs the entrance animations for the rest of the
 * session, not just for one page load.
 */
const HYDRATION_FALLBACK_MS = 5000

export const Route = createRootRoute({
  loader: () => getPublicFeatureFlags(),
  head: () => {
    const base = safeBaseUrl()
    const image = base ? `${base}/og-image.png` : '/og-image.png'
    return {
      meta: [
        { charSet: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        // The channel `safeBaseUrl()` reads on the client so it can rebuild the same
        // absolute URLs the server emitted. See the note on that function.
        ...(base ? [{ name: APP_BASE_URL_META, content: base }] : []),
        { title: config.app.name },
        { property: 'og:site_name', content: config.app.name },
        { property: 'og:locale', content: config.app.i18n.ogLocale },
        { property: 'og:image', content: image },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: image },
      ],
      links: [
        { rel: 'icon', href: '/favicon.ico' },
      ],
    }
  },
  component: RootComponent,
  notFoundComponent: NotFoundPage,
})

export function useAffiliateEnabled() {
  return useLoaderData({
    from: '__root__',
    select: (data) => data.affiliateEnabled,
  })
}

function useReferralCapture() {
  useEffect(() => {
    const url = new URL(window.location.href)
    const ref = url.searchParams.get('ref')
    if (!ref) return
    const referralCookieName = config.affiliate.cookie.name
    const existing = document.cookie.split(';').some(c => c.trim().startsWith(`${referralCookieName}=`))
    if (!existing) {
      const expires = new Date(
        Date.now() + config.affiliate.cookie.expiryDays * 24 * 60 * 60 * 1000,
      ).toUTCString()
      document.cookie = `${referralCookieName}=${encodeURIComponent(ref)}; path=/; expires=${expires}; samesite=lax`
    }
    url.searchParams.delete('ref')
    window.history.replaceState({}, '', url.pathname + url.search + url.hash)
  }, [])
}

function RootComponent() {
  useReferralCapture()
  useMarkHydrated()
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  )
}

/**
 * The 404 for every path that matches no route.
 *
 * `/$lang/$` throws `notFound()` for anything that is not a legacy locale prefix, and
 * the router hands the boundary to the root route. That matters twice over: the page
 * renders inside `RootDocument`, so the `<html>` shell and the theme survive, and it
 * renders *outside* `(root)`, which is why it frames itself with `PublicChrome`.
 * The router also sets the HTTP status to 404, so no `noindex` is needed.
 *
 * One shared page on purpose: a typo under `/admin` or `/signin` gets this same public
 * 404 rather than a region-specific one.
 */
function NotFoundPage() {
  const { t } = useTranslation()
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PublicChrome>
        <PageEntrance className="container max-w-2xl py-20 text-center">
          <p className="font-mono text-sm text-muted-foreground">404</p>
          <h1 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {t.notFound.title}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {t.notFound.description}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Button asChild>
              <Link to="/">{t.notFound.homeCta}</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/" hash="converter">{t.notFound.convertCta}</Link>
            </Button>
          </div>
        </PageEntrance>
      </PublicChrome>
    </div>
  )
}

/**
 * Releases the head script's fallback timer: once React has mounted, the entrance
 * animations are alive and must keep owning their hidden state.
 */
function useMarkHydrated() {
  useEffect(() => {
    document.documentElement.dataset.hydrated = '1'
  }, [])
}

function useHtmlLang(): string {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const segment = pathname.split('/')[1] ?? ''
  if ((locales as readonly string[]).includes(segment)) {
    return segment
  }
  return 'en'
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  const lang = useHtmlLang()
  const surface = useSurface()
  return (
    <html lang={lang} data-surface={surface} suppressHydrationWarning>
      <head>
        <HeadContent />
        <ThemeScript />
        {/*
          Marks the document as scripted, before React hydrates, so the CSS fallback
          for the entrance animations knows to stay out of the way.

          The timer is the safety net for the opposite failure: if the JS bundle never
          runs (stale chunk, CSP, parse error), hydration never marks the document and
          the entrance wrappers would keep their server-rendered `opacity:0` forever.
          Dropping the mark hands the page back to the plain-CSS fallback — the load
          loses its animations, but it shows its content.

          Deliberately not a <noscript>: browsers parse that element's contents as
          plain text, so a nested <style> never matches what React expects to hydrate.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.dataset.js='1';" +
              `setTimeout(function(){if(!document.documentElement.dataset.hydrated)` +
              `delete document.documentElement.dataset.js},${HYDRATION_FALLBACK_MS})`,
          }}
          suppressHydrationWarning={true}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          {children}
          <AnalyticsScripts />
          <ConsentBanner />
          {/*
            Eager on purpose, and not a candidate for `lazy()`.

            sonner's `Toaster` subscribes in an effect and never replays the toasts raised
            before it mounted, so a host that is not there on the first frame silently drops
            them — `useReferralClaim` raises one from the request it fires on mount. The only
            version that cannot drop a toast is one that is already mounted, and by then the
            chunk has been requested during hydration anyway, so nothing is saved on the
            critical path.
          */}
          <Toaster />
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  )
}
