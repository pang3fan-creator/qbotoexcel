# AGENTS.md

## Overview

TanStack Start application — the sole frontend app in this QBOtoExcel Cloudflare Workers edition. Built on TanStack Router + TanStack Start + Vite + Cloudflare Workers. Uses `libs/react-shared` for shared React components and all business logic via `libs/*` and `config/*`.

## Setup Commands

```bash
# Install dependencies (from monorepo root)
pnpm install

# Development (Cloudflare Workers local)
pnpm dev

# Build for Cloudflare Workers
pnpm build

# Preview with wrangler
pnpm preview:cf

# Deploy to Cloudflare Workers
pnpm deploy:cf

# Typecheck
pnpm typecheck
```

## Code Style

- TypeScript strict mode, React 19 JSX
- File-system routing via TanStack Router (`src/routes/`)
- i18n remains enabled, while current English canonical URLs omit the locale prefix
- Route groups: `(auth)` for auth pages, `(root)` for main pages, `admin` for admin
- Server API routes in `src/routes/api/` using `createAPIFileRoute`
- Server functions via `createServerFn` for type-safe RPC
- Shared UI from `@libs/react-shared/ui/*`
- **shadcn-first UI** — every primitive comes from the official shadcn registry. Add from this directory: `pnpm dlx shadcn@latest add <component>`. See `libs/react-shared/AGENTS.md` → "shadcn/ui Rules".
- App-specific components in `src/components/`
- Single `useTranslation` hook in `src/hooks/use-translation.ts`

## Directory Structure

```
apps/tanstack-app/
├── src/
│   ├── routes/                    # TanStack Router file-system routes
│   │   ├── __root.tsx             # Root layout (providers, global header, toaster)
│   │   ├── (root)/                # Main pages with canonical URLs without locale prefix
│   │   ├── (auth)/                # Auth pages with canonical URLs without locale prefix
│   │   ├── admin/                  # Admin pages with canonical URLs without locale prefix
│   │   └── $lang/                  # Legacy locale-prefixed redirects (e.g. /en -> /)
│   │   └── api/                   # Server API routes
│   │       ├── auth/$.ts          # Better Auth catch-all
│   │       ├── chat.ts            # AI chat streaming
│   │       ├── credits/           # Credits balance, status, transactions
│   │       ├── payment/           # Payment initiate, verify, webhook, cancel
│   │       ├── admin/             # Admin API routes
│   │       └── ...
│   ├── components/                # App-specific React components
│   ├── hooks/
│   │   └── use-translation.ts     # i18n hook using TanStack Router params
│   ├── router.tsx                 # Router creation
│   └── routeTree.gen.ts           # Auto-generated route tree
├── public/                        # Static assets (favicon, manifest, logo)
├── vite.config.ts                 # Vite + Cloudflare plugin (always CF mode)
├── tsconfig.json                  # TypeScript config with path aliases
├── wrangler.jsonc                 # Cloudflare Workers config (D1, R2, Hyperdrive)
├── .dev.vars.example              # CF local dev vars template
└── package.json
```

## Adding Pages and Routes

### New Page

```tsx
// src/routes/(root)/my-page.tsx
import { createFileRoute } from '@tanstack/react-router'
import { useTranslation } from '@/hooks/use-translation'

export const Route = createFileRoute('/(root)/my-page')({
  component: MyPage,
})

function MyPage() {
  const { t } = useTranslation()
  return <div>{t.myPage.title}</div>
}
```

### Page Entrance Motion (required)

Every user-facing page animates on load the same way, so the whole site feels identical.
Both primitives live in `@/components/reveal`:

| Block | Component | Trigger |
|-------|-----------|---------|
| The page's **first, above-the-fold** block | `<PageEntrance>` | On mount |
| Every **block below the fold** | `<Reveal>` | When it scrolls into view |

Both animate identically (`opacity 0→1` + `translateY(16px)→0`, 0.5s), and both write
their hidden state **inline** into the server HTML. That is deliberate: a class-based CSS
animation only hides the block once its stylesheet has been applied, so on a slow or
re-evaluated stylesheet the block paints visible first and then snaps back to hidden —
do not swap these for CSS keyframes.

Wrap the **inner content** of a `<section>`, not the `<section>` itself: most sections
carry a background (`bg-muted/40`, `border-b`), and animating the outer element would
fade the colour band in with it.

```tsx
<section className="border-b border-border">
  <div className="container px-4 py-14 md:px-6 md:py-20">
    <Reveal className="mx-auto max-w-4xl">
      <h2>{t.myPage.section.title}</h2>
    </Reveal>
  </div>
</section>
```

```tsx
<PageEntrance className="mx-auto max-w-5xl text-center">…</PageEntrance>
```

Any other element that hides itself with framer-motion should carry the `entrance` class
too, so the no-script fallback in `src/styles.css` covers it. That fallback normally stays
inert: the head script in `__root.tsx` sets `data-js` before hydration and drops it again if
React never mounts, so a bundle that fails to run degrades to a static page, not a blank one.

`/admin` is internal tooling (`noindex, nofollow`) and deliberately opts out of this.

### Square Corners (required)

The public site is drawn with square corners; `/admin` keeps the rounded theme it ships
with. Three rules in `src/styles.css` do it, all scoped to `:root[data-surface="public"]` —
`__root.tsx` sets that attribute from the pathname, so `/admin` never matches.

**Do not add a rounded element without deciding which side it is on.** The
`[class*='rounded']` rule squares anything whose class list mentions `rounded`, which is
the point — but it is silent. A new pill, badge or third-party widget comes out square
and nothing warns you.

Shapes that must stay round live in the same file as `[data-slot='…']` selectors:
functional controls (switch track and thumb, radio dot, slider thumb, progress,
scrollbar thumb), avatars, and the brand logo mark. **To keep one, give the element a
`data-slot` and add it to that list** — the block is the only place exceptions live.

### API Route

```tsx
// src/routes/api/my-endpoint.ts
import { createAPIFileRoute } from '@tanstack/react-start/api'
import { json } from '@tanstack/react-start'

export const APIRoute = createAPIFileRoute('/api/my-endpoint')({
  GET: async ({ request }) => {
    return json({ status: 'ok' })
  },
})
```

## Cloudflare Workers Notes

- Always uses `@cloudflare/vite-plugin` (no Nitro fallback)
- D1 access via `withCfDb()` wrapper in `src/lib/with-request-db.ts`
- R2 uploads use native binding (no AWS SDK)
- No `require()` in any CF-reachable code path
- See `CF-NOTES.md` for known Workers pitfalls

## Testing

```bash
# Typecheck
pnpm typecheck

# Build verification
pnpm build

# Local Workers preview
pnpm preview:cf

```
