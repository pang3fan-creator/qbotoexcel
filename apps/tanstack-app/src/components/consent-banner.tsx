import { useState } from 'react'
import { Link, useLoaderData } from '@tanstack/react-router'
import { Button } from '@libs/react-shared/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@libs/react-shared/ui/card'
import { useTranslation } from '@/hooks/use-translation'
import { CONSENT_CHANGED_EVENT, consentCookieValue, type ConsentState } from '@/lib/consent'
import { useSurface } from '@/lib/surface'

/**
 * The analytics choice, shown only where the law asks for one.
 *
 * Whether it appears is decided on the server (the root loader resolves the visitor's
 * country and reads the stored choice), so it is part of the first HTML and cannot
 * flash in after hydration. Clicking only writes the cookie, updates local state and
 * announces the change — the analytics component listens for that and starts.
 *
 * Both buttons are identical in size and variant on purpose: a refusal has to be as easy
 * as an acceptance, and a banner that emphasises the option it would prefer is exactly
 * the nudge the consent guidance warns about.
 */
export function ConsentBanner() {
  const { t } = useTranslation()
  const analytics = useLoaderData({ from: '__root__', select: (d) => d.analytics })
  const consent = useLoaderData({ from: '__root__', select: (d) => d.consent })
  const surface = useSurface()
  const [state, setState] = useState<ConsentState>(consent.state)

  const configured = Boolean(analytics.gaId || analytics.clarityId)
  if (!configured || !consent.required || state !== 'undecided' || surface === 'admin') return null

  const choose = (next: Exclude<ConsentState, 'undecided'>) => {
    document.cookie = consentCookieValue(next)
    setState(next)
    window.dispatchEvent(new Event(CONSENT_CHANGED_EVENT))
  }

  return (
    <div
      role="region"
      aria-label={t.consent.title}
      className="fixed inset-x-0 bottom-0 z-50 px-4 pb-4 md:px-6 md:pb-6"
    >
      <Card className="mx-auto max-w-3xl shadow-lg">
        <CardHeader>
          <CardTitle>{t.consent.title}</CardTitle>
          <CardDescription>{t.consent.body}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
          <Link
            to="/privacy"
            className="text-sm text-muted-foreground underline underline-offset-2 sm:mr-auto"
          >
            {t.consent.privacy}
          </Link>
          <Button variant="outline" onClick={() => choose('denied')}>
            {t.consent.decline}
          </Button>
          <Button variant="outline" onClick={() => choose('granted')}>
            {t.consent.accept}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
