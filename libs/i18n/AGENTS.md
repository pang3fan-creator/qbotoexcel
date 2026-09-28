# i18n Library

## Overview

Centralized internationalization for the TanStack Start application. Provides translations with React hooks. Currently ships **English `en`** as the single source of truth; the framework is ready to add more locales (e.g. Spanish, French).

> ⚠️ **Translations are not type-checked today.** `Locale` is `Record<string, any>` (`locales/types.ts`), and `en` is annotated with it, so `Translations = typeof en` collapses to `Record<string, any>`: a mistyped or missing key renders `undefined` with no compile error. Check keys against `locales/en.ts` by hand until the type layer is restored (tracked separately).

## Supported Locales

- `en` — English (source of truth, default)

## Adding Translations

1. Add keys to `locales/en.ts` first
2. Register the new locale in `libs/i18n/index.ts` (`locales` array, `localeLabels`, `translations`)
3. Add a `locales/<code>.ts` file mirroring `en.ts`
4. Keys are **not** type-checked today — check them against `locales/en.ts` by hand (see the note at the top)

## Usage in Components

```typescript
import { useTranslation } from '@/hooks/use-translation';

function MyComponent() {
  const { t } = useTranslation();
  return <h1>{t.common.title}</h1>;
}
```

## File Structure

```
libs/i18n/
├── locales/
│   ├── en.ts          # English translations (source of truth)
│   └── index.ts       # Locale barrel export
├── index.ts           # Core i18n utilities (locales, getTranslation)
└── types.ts           # Type definitions
```

## Key Conventions

- **Namespace by feature**: `t.dashboard.title`, `t.auth.signIn`, `t.payment.success`
- **Flat within namespace**: avoid deep nesting beyond 2 levels
- **No hardcoded strings** in components — always use translation keys
- **English key names**: use English for the key path regardless of target language

## Adding a New Locale

```typescript
// locales/index.ts
export * from './en'
export * from './es' // add line for a new locale

// libs/i18n/index.ts
export const locales = ['en', 'es'] as const
export const localeLabels = { en: 'English', es: 'Español' }
export const translations = { en, es }
```
