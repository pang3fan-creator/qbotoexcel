# i18n Library

## Overview

Centralized internationalization for the TanStack Start application. Provides type-safe translations for English and Chinese with React hooks.

## Supported Locales

- `en` — English (source of truth)
- `zh-CN` — Simplified Chinese

## Adding Translations

1. Add keys to `locales/en.ts` first
2. Mirror the same structure in `locales/zh-CN.ts`
3. Keys are type-checked — missing translations cause TypeScript errors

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
│   └── zh-CN.ts       # Chinese translations
├── index.ts           # Core i18n utilities
└── types.ts           # Type definitions
```

## Key Conventions

- **Namespace by feature**: `t.dashboard.title`, `t.auth.signIn`, `t.payment.success`
- **Flat within namespace**: avoid deep nesting beyond 2 levels
- **No hardcoded strings** in components — always use translation keys
- **English key names**: use English for the key path regardless of target language

## Adding a New Feature's Translations

```typescript
// locales/en.ts
export default {
  // ... existing
  myFeature: {
    title: 'My Feature',
    description: 'A description of my feature',
    actions: {
      save: 'Save',
      cancel: 'Cancel',
    },
  },
} as const;
```

Then add the same keys in `zh-CN.ts` with Chinese values.
