'use client'

import { useNavigate } from '@tanstack/react-router'
import { translations, type SupportedLocale, locales, type Translations } from '@libs/i18n'
import { createNextTranslationFunction } from '@libs/validators/translation'
import { config } from '@config'

export function useTranslation() {
  const navigate = useNavigate()
  const locale = config.app.i18n.defaultLocale as SupportedLocale
  const t = translations[locale] as Translations

  const tWithParams = createNextTranslationFunction(t)

  const changeLocale = (newLocale: SupportedLocale) => {
    if (newLocale !== locale) return
    navigate({ to: '/' })
    document.cookie = `${config.app.i18n.cookieKey}=${newLocale}; path=/; max-age=31536000`
  }

  return {
    t,
    tWithParams,
    locale,
    locales,
    defaultLocale: config.app.i18n.defaultLocale,
    changeLocale,
    isDefaultLocale: locale === config.app.i18n.defaultLocale,
  } as const
}
