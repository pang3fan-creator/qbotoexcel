# Quick Start

Get TinyShip running locally in 5 minutes.

## Prerequisites

- **Node.js** >= 22.20.0
- **pnpm** >= 9.0.0
- **PostgreSQL** (local or remote) — for local development

## Steps

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd tinyship-cf
pnpm install
```

### 2. Configure Environment

Local development reads environment variables from `apps/tanstack-app/.dev.vars` (loaded by `@cloudflare/vite-plugin`). Copy the example file:

```bash
cp apps/tanstack-app/.dev.vars.example apps/tanstack-app/.dev.vars
```

Edit `.dev.vars` with your values:

```env
# Required
BETTER_AUTH_SECRET="<random-32-char-string>"
```

`APP_BASE_URL` / `BETTER_AUTH_URL` default to `http://localhost:7001` in the example file. With the default D1 setup (`DB_DIALECT=d1` in `wrangler.jsonc`), no `DATABASE_URL` is needed for local dev.

Generate a secret:
```bash
openssl rand -hex 32
```

### 3. Setup Database

```bash
# Verify connection
pnpm db:check

# Push schema
pnpm db:push

# Seed test data (optional)
pnpm db:seed
```

This creates two test users:
- **Admin**: `admin@example.com` / `admin123`
- **User**: `user@example.com` / `user123456`

### 4. Start Development Server

```bash
pnpm dev
```

Visit `http://localhost:7001` — you're running on Cloudflare Workers locally!

## What's Next

- [Database options](./database.md) — D1 vs PostgreSQL+Hyperdrive
- [Basic config](./basic-config.md) — Branding, theme, i18n
- [Auth setup](./auth/overview.md) — Add OAuth providers
- [Payment setup](./payment/overview.md) — Stripe, PayPal, etc.
- [Deploy](./deployment/cloudflare-workers.md) — Ship to production

## Cloudflare Workers Local Dev

The `pnpm dev` command runs the app using `@cloudflare/vite-plugin`, which spins up a local [workerd](https://github.com/cloudflare/workerd) runtime. This means:

- Your code runs in the same V8 isolate environment as production
- D1, R2, and Hyperdrive bindings work locally (configured in `wrangler.jsonc`)
- Environment variables come from `wrangler.jsonc` vars + `apps/tanstack-app/.dev.vars`

### .dev.vars

For secrets (API keys, DB credentials), create `apps/tanstack-app/.dev.vars`:

```env
DATABASE_URL=postgresql://user:pass@localhost:5432/tinyship
BETTER_AUTH_SECRET=your-secret
STRIPE_SECRET_KEY=sk_test_...
# ... other secrets
```

This file is gitignored and read by the CF Vite plugin at dev time.
