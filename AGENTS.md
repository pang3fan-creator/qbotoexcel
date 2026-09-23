# AGENTS.md

## Purpose

Feature-delivery checklist for this Cloudflare Workers-only project.

## Scope

- Single app: `apps/tanstack-app` (TanStack Start + React + Vite)
- Runtime: **Cloudflare Workers** exclusively
- Database: D1 (native SQLite) or PostgreSQL via Hyperdrive
- Storage: R2 native binding
- Shared logic: `libs/*` + `config/*`

## Golden Rules

1. No hardcoded user-facing strings — use i18n keys.
2. API routes are thin adapters — core logic lives in `libs/*`.
3. All code must be Cloudflare Workers compatible (no `fs`, `path`, `child_process`).
4. Credit-consuming features must have charge + refund paths.
5. No hand-rolled UI — search the official shadcn registry first (`libs/react-shared/AGENTS.md`).
6. Finish with typecheck + build verification.

## New Feature Checklist

### 1) Architecture

- [ ] Domain logic in `libs/*`, static config in `config/*`
- [ ] Route handlers (`src/routes/api/`) are orchestration only
- [ ] Reuse existing abstractions before adding env vars

### 2) API Design

- [ ] Validate input (required fields, enums, limits)
- [ ] Clear error messages, no leaked secrets in logs
- [ ] Consistent response shape

### 3) Auth & Permissions

- [ ] `beforeLoad` guards on protected routes
- [ ] API user resolution via session

### 4) i18n

- [ ] Keys in `libs/i18n/locales/en.ts` first — it is the only locale shipped (`locales` in `libs/i18n/index.ts`)
- [ ] Mirror a key into every other locale that exists, in the same commit

### 5) Credits (if applicable)

- [ ] Cost mapping in `config/credits.ts`
- [ ] Consume before execution, refund on failure

### 6) Workers Compatibility

- [ ] No Node.js-only APIs in runtime code
- [ ] R2 binding for storage (not SDK)
- [ ] Hyperdrive or D1 for database access

### 7) Verification

- [ ] `pnpm typecheck`
- [ ] `pnpm build`
- [ ] `pnpm preview:cf` — verify page loads

Test scope (decide by change type, not by habit):

| Change type | Required before commit |
|-------------|------------------------|
| Badge/footer data, i18n copy, CSS/class-only | `pnpm typecheck` + `pnpm build` |
| Logic: converter, API routes, credits, payments, auth, database | `pnpm typecheck` + `pnpm build` + full `pnpm test` |

Badge/footer and copy changes have no test coverage, so a full `pnpm test` run adds no signal for them.

## Push and Deploy

Committing and pushing need the user's explicit go-ahead every time.

A push to `main` **is** the deploy — Cloudflare's Git integration picks up the commit and builds it. Do not verify the deployment afterwards: a failure is rare, shows up in the Cloudflare dashboard, and gets diagnosed then. Nothing about the push is worth watching or re-checking.

## Key References

| Resource | Path |
|----------|------|
| App structure | `apps/tanstack-app/AGENTS.md` |
| shadcn/ui component rules | `libs/react-shared/AGENTS.md` |
| CF pitfalls | `apps/tanstack-app/CF-NOTES.md` |
| i18n | `libs/i18n/AGENTS.md` |
| AI providers | `libs/ai/AGENTS.md` |
| Credits | `libs/credits/AGENTS.md` |
| Permissions | `libs/permissions/AGENTS.md` |
| Database | `libs/database/AGENTS.md` |
| CF build/deploy pitfalls | `apps/tanstack-app/CF-NOTES.md` |
