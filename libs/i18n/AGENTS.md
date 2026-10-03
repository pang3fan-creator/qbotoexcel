# i18n Library

## Overview

Centralized internationalization for the TanStack Start application. Provides type-checked translations with React hooks. Currently ships **English `en`** as the single source of truth; the framework is ready to add more locales (e.g. Spanish, French).

`Translations` is `typeof en`, and `en` carries no annotation, so every key is checked where it is read: a wrong or missing key is a compile error rather than a silent `undefined`. Keep it that way — annotating a locale file with a wide type erases the checks, and `as const` on it only buys readonly arrays that consumers then have to widen.

## Supported Locales

- `en` — English (source of truth, default)

## Adding Translations

1. Add keys to `locales/en.ts` first — unless they are one route's page copy, which goes in that page's own module: `locales/format-pages/` for a format page, or a sibling module such as `locales/partners.ts` (see below)
2. Register the new locale in `libs/i18n/index.ts` (`locales` array, `localeLabels`, `translations`)
3. Add a `locales/<code>.ts` file mirroring `en.ts`, checked with `satisfies Translations` — never with a `: SomeType` annotation, which would erase every check
4. Keys are type-checked — a wrong or missing key is a TypeScript error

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
│   ├── en.ts               # English translations (source of truth)
│   ├── partners-head.ts    # what that page's `head` reads
│   ├── partners.ts         # Copy for the /partners page — one route reads it
│   ├── format-pages/       # The eight format pages, split so one page carries one page's prose
│   │   ├── index.ts        # Name → copy map, for its types
│   │   ├── <page>-head.ts  # metadata + hero + faq — what that page's `head` reads
│   │   └── <page>.ts       # the rest of that page's prose
│   └── index.ts            # Locale barrel export
├── index.ts                # Core i18n utilities (locales, getTranslation)
└── types.ts                # Type definitions
```

### Page copy that one route reads

Everything `en.ts` holds is downloaded by every visitor, so a block that only one page renders
is paid for by everyone — including the ones who never open that page. The eight format pages'
copy (~80 kB) is exactly that, so each page is two modules:

```
locales/format-pages/qbo-to-xlsx-head.ts   metadata + hero + faq   ← read by `head`
locales/format-pages/qbo-to-xlsx.ts        the prose              ← read by the component only
```

The split follows what **`head` reads**. The router splits a route by option, and `head` is not
one of the options it lazy-loads: it stays in the eager config, while `component` — and `loader`,
`errorComponent`, `pendingComponent`, `notFoundComponent`, when a route has them — goes into the
page's own fetch. Each part carries only the imports it uses. So the route imports both,
`head`/`buildJsonLd` take their values from the `-head` module, and the prose module stays
reachable only from the component:

```tsx
// routes/(root)/qbo-to-xlsx.tsx
import { qboToXlsx } from '@libs/i18n/locales/format-pages/qbo-to-xlsx'
import { qboToXlsxHead } from '@libs/i18n/locales/format-pages/qbo-to-xlsx-head'

head: () => seoHead('en', () => qboToXlsxHead.metadata, { jsonLd: buildJsonLd() }),  // hero.title + faq.items here too
<FormatPage format="qboToXlsx" page={qboToXlsx} sections={[...]} />
```

**`head` must read a small, independent export.** Reaching for a key of the prose object —
`seoHead('en', () => qboToXlsx.metadata)` — makes the whole object part of the config's module,
and the prose rides in the entry chunk again. That is precisely how the first attempt at this
split ended up 1.7 kB *larger* than before it. The same rule governs a block that gains a
reader: **the moment `head` reads a block, move it into the `-head` module.**

You can re-check the split with a side effect: a `globalThis.__probe = 1` at the top of a
`-head` module lands in the entry chunk, and the same line in the prose module lands in that
page's own chunk.

Both modules carry **no annotation** and follow the same rules as `en.ts`, so every key is
still checked where the page reads it — the check moves from "against the shape of `en`" to
"against this page's own shape", and `FormatPage`'s `sections` are checked against it too.
This is for **route-level** copy. Shared copy — the header, the footer, a button label used in
two places — stays in `en.ts`, where it is downloaded once and used everywhere. If a second
reader appears, move it back.

A route whose whole page copy is small still gets its own module rather than living in
`en.ts`: `/partners` keeps its intro and badge labels in `locales/partners.ts`. The
`head`/prose split applies to it too — its metadata sits in `locales/partners-head.ts`,
because anything `head` reads rides in the entry chunk regardless of how small the block
is. The dividing line is what `head` reads, not the size of the copy. (That page is
English-only — `noindex`, orphan — so `partners.ts` is not part of the locale mirror.)

`locales/format-pages/index.ts` is **types only** — a `typeof import(...)` map with no runtime
value behind it, so there is nothing there to import by accident and drag eight pages of prose
along with it.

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
