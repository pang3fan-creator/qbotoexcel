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
├── public/                        # Static assets (favicon, manifest, logo, _headers)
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

Every block below the fold animates the same way, so the whole site feels identical. One primitive does it, in `@/components/reveal`:

| Block | Component | Behaviour |
|-------|-----------|-----------------|
| The page's **first, above-the-fold** block | `<PageEntrance>` | **No animation at all.** Painted, in place, with the first frame |
| Every **block below the fold** | `<Reveal>` | Fades up **once**, when it scrolls into view |

**The first block must never animate.** The LCP element lives inside it (on these pages, the hero subtitle), and every way of holding it back costs something measured:

- an inline `opacity: 0` holds the paint until the bundle has hydrated — 3.6s of LCP on a throttled phone;
- a CSS fade up from `opacity: 0` is worse than it looks: the block stops being an LCP candidate *at all*, so the reported paint becomes some small piece of the header;
- a slide with no fade is fully visible while it moves, and a refresh that shoves the headline 16px upwards reads as a jitter.

So `<PageEntrance>` renders nothing but the class marker `entrance-hero`, and that class carries no declaration of its own. A test asserts it stays that way. The only rule that names it is the reduced-motion guard, which turns the animation *off* rather than on.

**Below-the-fold hidden states go inline, never in a class.** `Reveal` renders `style="opacity:0;transform:translateY(16px)"` into the server HTML. A class-based hidden state only applies once the stylesheet has been parsed, and in dev Vite injects the stylesheet from JS: the block paints, then snaps to hidden, then animates in. Inline styles cannot be late. This is why `styles.css` uses `!important` for its reduced-motion and no-script fallbacks — an inline style outranks a plain rule.

The blocks that were **already on screen** at load are revealed without the transition (`is-instant`): animating something the visitor is already looking at is what makes a refresh look like it moved. Scroll reveals still animate. The check measures the block's *final* position, subtracting the 16px the hidden state pushes it down by — otherwise blocks sitting within 16px of the fold are classified the wrong way.

Wrap the **inner content** of a `<section>`, not the `<section>` itself: most sections carry a background (`bg-muted/40`, `border-b`), and animating the outer element would fade the colour band in with it.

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

The no-script fallback in `src/styles.css` covers the below-the-fold blocks. It normally stays inert: the head script in `__root.tsx` sets `data-js` before hydration and drops it again if React never mounts, so a bundle that fails to run degrades to a static page, not a blank one. The first block no longer depends on it, because it is never hidden.

`/admin` is internal tooling (`noindex, nofollow`) and deliberately opts out of this.

### Refresh Stability (required)

**A refresh must be still: after the first paint, nothing on the page may move, resize, change opacity, or change font metrics.** Four separate regressions produced exactly that symptom, so the rules below are not stylistic preferences — each one was measured.

1. **No webfont, so no mid-flight font swap.** The site used to serve Geist behind `font-display: optional`. Only the sans face was preloaded (`components/font-preload.tsx`); the mono face was fetched because the initial HTML renders `font-mono` spans — below the fold, but in the first document, which is enough. Both landed before the observed paint, measured on the PSI mobile trace as Geist 59,232 B at High priority and Geist Mono 58,814 B at VeryHigh, and Lighthouse's LCP graph counts every request that lands before the observed paint, whatever its priority — so 115 KiB rode the critical path of the largest contentful paint. A cold mobile visit almost never gets a font inside `optional`'s 100 ms block window, so most of that was paid for returning visitors only. The system stack (`--font-sans` / `--font-mono` in `styles.css`) removes the bytes and the swap together: there is nothing left to swap. A test pins the absence of an `@font-face` rule.
2. **If a webfont is ever reintroduced**, do not let it swap: measure a metric-matched fallback face so the swap is invisible instead of impossible. Measured on macOS against `local("Arial")` — `size-adjust` **105.37%** at weight 400, **107.27%** at 500, and **101.03%** for 600–700 using `src: local("Arial Bold")`; with `ascent-override` **106%** and `descent-override` **34%** for the 400 face. Divide those overrides by the size-adjust factor: the browser applies `size-adjust` to them as well. Not in use, and per-platform guesswork by nature.
3. **Nothing above the fold may change width when async state resolves.** The header's session slot is a placeholder until `useSession()` returns, so its row needs a `min-w` floor: without it the row grew 199px → 368px and shoved the nav **85px** sideways on every page load for every signed-out visitor. The placeholder is also static rather than `animate-pulse`.
4. **The signed-in row has to fit inside that same floor**, or it reintroduces the shift from the other direction: 368 − 36 (theme toggle) − 99 (language selector) − 2×16 (gaps) leaves 201px for the session slot, and a 34px bordered avatar + 8px gap + a `max-w-[9rem]` name is 186px. Longer names truncate instead of moving the nav.
5. **The first block never animates** and **hidden states are inline** — see "Page Entrance Motion" above.

#### How to verify (do this after touching first-paint styling)

Record every element's position, size and opacity each frame and report the frames where anything differs. The threshold is the **first paint**, not FCP — a change between the two is still visible to a visitor, and filtering on FCP is how this was missed once.

```js
// install before any page script runs (agent-browser: --init-script)
const snap = () => [...document.querySelectorAll('body *')].map((el) => {
  const r = el.getBoundingClientRect()
  return [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height),
    Math.round(parseFloat(getComputedStyle(el).opacity) * 100) / 100]
})
```

Compare consecutive frames; a non-empty difference set after `first-paint` is a failure. Also assert the page actually rendered (e.g. the `h1` has text) — a Vite error overlay is perfectly still, so a broken build passes this check silently.

### Dev-server flash on refresh (known, dev-only, not ours)

Refreshing `pnpm dev` flashes: the page paints correctly, briefly loses its styles, then re-lays-out. On a warm browser the settled result can look permanently smaller than the first frame. **It is not this repository's code, and it cannot happen in production.**

Cause: the development build of TanStack Router's `HeadContent` (`@tanstack/react-router/dist/esm/HeadContent.dev.js`, selected by that package's `"development"` export condition) deletes the server-rendered stylesheet link as soon as hydration finishes:

```js
// Development version: filters out dev styles link after hydration
React.useEffect(() => {
  if (hydrated) document.querySelectorAll(`link[${DEV_STYLES_ATTR}]`).forEach((el) => el.remove())
}, [hydrated])
```

That link is render-blocking and is what styles the first paint — the one the SSR HTML carries as `/@tanstack-start/styles.css?routes=…`. Removing it opens a window with no app CSS until Vite's JS-injected styles take over, and the reflow in that window is the flash.

Verified: `grep -r data-tanstack-router-dev-styles dist/` finds nothing in either the client or the server build, so the production bundle never removes anything. A `font-display`, `scrollbar-gutter` or animation change cannot affect it, which is why every attempt to fix it in this repository failed.

**Judge visual changes on `pnpm preview:cf` (built output, production-identical) or on the deployed site.** `pnpm dev` itself is patched to be flash-free: `pnpm.patchedDependencies` points at `patches/@tanstack__react-router@1.170.18.patch`, which drops that effect and makes the development build render head tags exactly like the production build does. Bumping the router re-checks that patch — pnpm warns when the patched version no longer matches, and the patch only touches `dist/esm/HeadContent.dev.js`.

Verified before and after, on a warm browser profile (the case where hydration lands after the first paint):

| | dev stylesheet link | CSS rules | H1 after the first paint |
|---|---|---|---|
| unpatched | `REMOVED` at 163ms | 683 → **449** | unchanged on this page, 234 rules gone |
| patched | `present(applied)` throughout | 683 → 683 | unchanged |

Three traps that cost a long session here, worth avoiding next time:

- **Frame-diff on the first paint, not FCP.** A stylesheet swap lands *before* FCP, so filtering on FCP hides exactly the frames a visitor sees.
- **Track elements by identity, not by index.** Streaming SSR inserts nodes, which shifts every later index and reports phantom multi-thousand-pixel moves.
- **Assert the page rendered** — see above; a still error overlay looks like success.

### Square Corners (required)

The public site is drawn with square corners; `/admin` keeps the rounded theme it ships with. Three rules in `src/styles.css` do it, all scoped to `:root[data-surface="public"]` — `__root.tsx` sets that attribute from the pathname, so `/admin` never matches.

**Do not add a rounded element without deciding which side it is on.** The `[class*='rounded']` rule squares anything whose class list mentions `rounded`, which is the point — but it is silent. A new pill, badge or third-party widget comes out square and nothing warns you.

Shapes that must stay round live in the same file as `[data-slot='…']` selectors: functional controls (switch track and thumb, radio dot, slider thumb, progress, scrollbar thumb), avatars, and the brand logo mark. **To keep one, give the element a `data-slot` and add it to that list** — the block is the only place exceptions live.

### Class Overrides: `cn` and the Tailwind Scanner (required)

The `cn` helper is tailwind-merge: a later same-group class **removes** the earlier one from
the list outright. Overriding a shared component's base class is done in kind — pass `gap-0`,
and the base's `gap-4` is gone, no cascade fight. Appending the important flag to the class
defeats that recognition — tailwind-merge no longer sees a same-group class, both rules stay,
and the cascade fight starts, winnable only by the flag itself. (Literal examples with the
flag appended also feed the scanner: it reads markdown too, so write "the important variant",
not the flagged token.)

Tailwind's scanner reads source text, not the DOM: a utility class that ends right against
`${` inside a template literal — `` `... top-0 z-40${className …}` `` — is extracted as one
broken token, and the rule is never generated. The DOM still carries the class name, so
`getComputedStyle` is the only truth: the header shipped as `position: sticky` with
`z-index: auto` and page blocks that carry a transform mid-reveal scrolled over it
(fixed 2026-10, `global-header.tsx`; the whole class list now concatenates whole string
literals). Keep every utility class inside a regex-scannable literal; if a class list is
built dynamically, join whole literals (`' z-40' + …`) and leave a comment saying why.

Both of these bugs pass a rendered-DOM assertion — the token was always there; what was
missing was the rule. The check is `getComputedStyle(el)` in `pnpm preview:cf`, never the
class list.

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

## Static Assets and Caching

`public/_headers` sets `Cache-Control: public, max-age=31536000, immutable` for `/assets/*`, because Vite puts a content hash in every filename there. Cloudflare otherwise serves static assets as `max-age=0, must-revalidate`, which revalidates the whole build output on every page view.

Deliberately not applied to `logo.svg`, the favicons or `og-image.png`: those are not content-addressed, so `immutable` would be a lie about them and a shorter `max-age` buys little.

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

Vitest does not read the app's `tsconfig` path aliases, so `vitest.config.ts` carries its own — including `@`, so a test can import app modules exactly the way the app imports them. Ambient types for Vite-specific imports (`?url`, `import.meta.env`) come from `src/vite-env.d.ts`, not from a `/// <reference>` inside a route file.
