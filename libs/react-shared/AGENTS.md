# AGENTS.md

## Overview

Shared React component and hooks library consumed by TanStack Start (`apps/tanstack-app`). This is **plain source code** referenced via the `@libs/react-shared` path alias — no workspace package, no separate build step. Vite compiles it directly.

## shadcn/ui Rules (required)

**All front-end UI work in this monorepo is shadcn-first.** The registry component is
already written, already styled, and already speaks the design language — use it. Never
reinvent a wheel the registry ships.

- **Search before writing.** Run `pnpm dlx shadcn@latest search @shadcn -q "<thing>"`
  before building any UI. If a component exists, add it. This covers **page composition,
  not just primitives**: a content page reaches for `Card` instead of a bordered `div`,
  `Table` instead of a raw `<table>`, `Accordion` instead of `<details>`, `Item` /
  `ItemGroup` instead of a hand-styled `<ul>`, and `Empty`, `Badge`, `Separator`, `Alert`,
  `Skeleton`, `Spinner` wherever they fit. Never hand-write buttons, dialogs, sheets,
  cards, badges, separators, skeletons, spinners, empty states, alerts (callouts) or
  toasts.
- **Retrofit, don't grandfather.** Hand-rolled markup that predates this rule is not
  exempt — if the registry already ships what it reinvents, rebuilding it is in scope.
  `/ofx-to-excel` was rebuilt this way (`Card`, `Table`, `Accordion`, `Item`, `Badge`)
  and is the reference for the other content pages.
- **Know what is actually shadcn.** `libs/react-shared/ui/` holds official registry files
  *and* local components side by side. Confirm a file came from the registry before
  citing it as shadcn — `steps.tsx` looks like the official Steps but is a local progress
  stepper with a required `currentStep` prop. Known local files: `steps`, `logo`,
  `file-upload`, `form-error`, `social-button`, `country-select`, `turnstile`.
- **Know the boundary.** shadcn ships no layout primitives. `<section>`, container and
  heading/paragraph markup stay hand-written, as do semantic `<ol>` / `<ul>` / `<li>`
  wrappers around `Card` / `Item` (which render `div`s). A page is never 100% shadcn, and
  that is expected.
- **Official registry only.** Use `@shadcn`. Third-party registries (`@magicui`,
  `@tailark`, `owner/repo`, …) require explicit approval. The existing
  `components/magicui/*` files are **frozen** — do not modify or remove them.
- **Run the CLI from the app.** `cd apps/tanstack-app && pnpm dlx shadcn@latest add <component>`.
  Files land in `libs/react-shared/ui/`; import them as `@libs/react-shared/ui/<kebab-name>`.
- **Upgrade, don't drift.** To update a component use
  `pnpm dlx shadcn@latest add <c> --diff <file>` and merge — never paste upstream
  code by hand. Local customizations (e.g. i18n `label` props, custom `toastOptions`)
  must be re-applied and kept explicit in the diff. Prefer a site-level rule in
  `apps/tanstack-app/src/styles.css` (scoped by `data-surface`) over patching a registry
  file — that keeps upgrades patch-free.
- **Styling:** semantic tokens only (`bg-primary`, `text-muted-foreground`, …), never
  raw colors; `size-*` not `w-* h-*`; `gap-*` not `space-y-*`; `cn()` for conditionals;
  no manual `dark:` color overrides.
- **Icons:** `lucide-react` only. Pass icon components as objects, not string keys.
  Components size their own icons (e.g. `Button` uses `has-[>svg]` / `[&_svg]:size-4`),
  so do not add `size-*` classes to icons placed inside a component.
- **Forms:** compose `FieldGroup` + `Field` (+ `FieldLabel`, `FieldDescription`,
  `FieldError`); never a `div` + `space-y-*` grid.
- **Overlays:** `Dialog`, `Sheet` and `Drawer` always include their `*Title`
  (use `className="sr-only"` when visually hidden).
- **Known deferrals:** `chart` is intentionally NOT installed — the registry version
  requires recharts v3 while `apps/tanstack-app`'s admin dashboard still runs recharts v2.
  Upgrade the library and adopt `chart` together, as one task.
- **i18n:** your own components must take user-facing copy via props — never hardcode it.
  Registry components ship English `sr-only` / `aria-label` defaults (e.g. `"Loading"`,
  `"More"`, `"Previous slide"`); these are accepted while the app is single-locale (`en`).
  When a second locale is added, pass localized props where the component exposes them,
  otherwise patch that component as an explicit local customization.

## Setup Commands

```bash
# No installation needed — imported via path alias.
# Both apps must declare React UI deps in their own package.json:
#   @radix-ui/*, lucide-react, framer-motion, class-variance-authority, etc.
# pnpm deduplicates shared deps on disk.
```

## Code Style

- All components are React 19 compatible, written in TypeScript + JSX
- **shadcn-first** for every UI primitive — see [shadcn/ui Rules](#shadcnui-rules-required)
- Use `cn()` for class merging — registry components import it from the `cn` package;
everything else imports `@libs/ui/utils/cn`, which re-exports the same implementation
- Primitives come from the unified `radix-ui` package (not per-primitive `@radix-ui/react-*`)
- Components must be **framework-agnostic** — no `next/link`, `next/image`, `next/navigation`, `next/dynamic`
- Router-dependent behavior uses the `SharedAppProvider` context, not direct router imports
- File naming: kebab-case for files, PascalCase for components

## Directory Structure

```
libs/react-shared/
├── index.ts                 # Public exports (SharedAppProvider, useTheme, useIsMobile)
├── ui/                      # shadcn/Radix UI primitives
│   ├── button.tsx
│   ├── card.tsx
│   ├── dialog.tsx
│   ├── select.tsx
│   ├── table.tsx
│   ├── sidebar.tsx
│   └── ... (~25 components)
├── hooks/                   # Shared React hooks
│   ├── use-mobile.ts
│   ├── use-theme.tsx
│   ├── use-lazy-ref.ts
│   ├── use-as-ref.ts
│   └── use-isomorphic-layout-effect.ts
├── providers/               # Context providers
│   └── app-context.tsx      # SharedAppProvider (translation, locale, router adapter)
└── components/              # Feature components
    ├── ai-elements/         # AI chat UI (Conversation, Message, PromptInput, Response, Loader)
    ├── magicui/             # MagicUI effects (BentoGrid, AnimatedBeam)
    └── theme-script.tsx     # SSR-safe theme initialization script
```

## Usage Examples

### Import UI Components

```tsx
import { Button } from '@libs/react-shared/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@libs/react-shared/ui/card'
import { Dialog, DialogContent, DialogTrigger } from '@libs/react-shared/ui/dialog'
```

### Import Hooks

```tsx
import { useIsMobile } from '@libs/react-shared/hooks/use-mobile'
import { useTheme } from '@libs/react-shared/hooks/use-theme'
```

### Import AI Elements

```tsx
import { Conversation } from '@libs/react-shared/components/ai-elements/conversation'
import { Message } from '@libs/react-shared/components/ai-elements/message'
import { PromptInput } from '@libs/react-shared/components/ai-elements/prompt-input'
```

### SharedAppProvider Setup

Each app wraps its root layout with `SharedAppProvider`, injecting framework-specific translation and locale:

```tsx
// In TanStack __root.tsx
import { SharedAppProvider } from '@libs/react-shared'

<SharedAppProvider translation={t} locale={locale}>
  {children}
</SharedAppProvider>
```

## Common Tasks

### Add a New UI Component

1. Search the official registry first — `pnpm dlx shadcn@latest search @shadcn -q "<thing>"`.
2. If it exists: `cd apps/tanstack-app && pnpm dlx shadcn@latest add <component>`. The CLI writes to `libs/react-shared/ui/` and installs any npm deps into the app.
3. Only if nothing in the registry fits: create `libs/react-shared/ui/my-component.tsx` following the [shadcn/ui Rules](#shadcnui-rules-required).
4. Import from consuming apps as `@libs/react-shared/ui/my-component`.

### Add a New Hook

1. Create `libs/react-shared/hooks/use-my-hook.ts`
2. Ensure it's framework-agnostic — no TanStack Router imports (keep framework-agnostic)
3. If it needs router/locale context, use `useSharedApp()` from `providers/app-context`

### Move a Component from an App to Shared

1. Remove any `next/*` or `@tanstack/react-router` imports
2. Replace router-specific calls with `SharedAppProvider` context
3. Move file to the appropriate `libs/react-shared/` subdirectory
4. Update imports in both apps
5. Verify TanStack Start build passes

## Testing Instructions

```bash
# Verify shared components compile in both apps
pnpm --filter @qbotoexcel/tanstack-app typecheck

pnpm build
pnpm --filter @qbotoexcel/tanstack-app build
```

## Troubleshooting

### Module Not Found

- Verify path aliases are configured in `tsconfig.json` of both apps: `"@libs/*": ["../../libs/*"]`
- Ensure the file path is correct (kebab-case)

### Missing Primitive Dependency

- Radix primitives come from the unified **`radix-ui`** package, declared in the app's `package.json`. `shadcn add` installs it automatically — do not reintroduce per-primitive `@radix-ui/react-*` packages.

### Component Uses Next.js API

- If you see `next/link`, `next/image`, or `next/navigation` in a shared component, it must be refactored to be framework-agnostic before placement here.

## Architecture Notes

- **No Build Step**: Plain `.tsx` source compiled by each app's bundler
- **Path Alias**: `@libs/react-shared` resolves to `../../libs/react-shared` in both apps
- **Dependency Strategy**: React UI deps (`@radix-ui/*`, `lucide-react`, etc.) are declared in each app's `package.json`, not at root. pnpm deduplicates on disk.
- **Router Abstraction**: `SharedAppProvider` context provides translation, locale, and optional router utilities so components stay framework-agnostic
- **React 19**: All components are compatible with React 19 concurrent features
- **Consumed by**: `apps/tanstack-app` only
