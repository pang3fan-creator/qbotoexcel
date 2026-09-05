# TinyShip - Cloudflare Workers Edition

A full-stack SaaS template built on **TanStack Start** and deployed exclusively to **Cloudflare Workers**.

## Stack

- **Framework**: TanStack Start (React 19 + TanStack Router + Vite)
- **Runtime**: Cloudflare Workers
- **Database**: Cloudflare D1 (primary) / PostgreSQL via Hyperdrive
- **Storage**: Cloudflare R2 (native binding)
- **Auth**: Better Auth (email/password, phone OTP, Google/GitHub/WeChat OAuth)
- **Payments**: Stripe, WeChat Pay, Alipay, PayPal, Creem, Dodo
- **AI**: Cloudflare Workers AI + AI Gateway (chat: Workers AI / OpenAI / DeepSeek; image: Qwen, fal.ai, OpenAI, Gemini; video: fal.ai, Volcengine, Aliyun)
- **Email**: Cloudflare Email Sending / Resend
- **i18n**: English + Chinese
- **UI**: Radix UI + Tailwind CSS 4 + Framer Motion

## Quick Start

```bash
# Install dependencies
pnpm install

# Copy env file and configure
cp apps/tanstack-app/.dev.vars.example apps/tanstack-app/.dev.vars

# Run development server (Cloudflare Workers local)
pnpm dev

# Build for production
pnpm build

# Deploy to Cloudflare Workers
pnpm deploy:cf
```

## Project Structure

```
├── apps/tanstack-app/     # TanStack Start application
│   ├── src/routes/        # File-system routing
│   ├── src/components/    # App-specific components
│   ├── vite.config.ts     # Vite + Cloudflare plugin
│   └── wrangler.jsonc     # Workers config (D1, R2, Hyperdrive)
├── libs/                  # Shared business logic
│   ├── ai/               # AI chat, image, video generation
│   ├── auth/             # Authentication (Better Auth)
│   ├── credits/          # Credits/token economy
│   ├── database/         # Drizzle ORM (D1 + PG)
│   ├── email/            # Email (Cloudflare + Resend)
│   ├── i18n/             # Internationalization
│   ├── payment/          # Payment providers
│   ├── permissions/      # RBAC (CASL)
│   ├── react-shared/     # Shared React UI components
│   ├── storage/          # R2 storage binding
│   ├── ui/               # CSS design system
│   └── validators/       # Zod validation
├── config/               # Static configuration
├── tests/e2e/            # Playwright E2E tests
└── docs/                 # Documentation
```

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start local dev server (CF Workers) |
| `pnpm build` | Build for Cloudflare Workers |
| `pnpm preview:cf` | Build + local Workers preview |
| `pnpm deploy:cf` | Build + deploy to Cloudflare |
| `pnpm typecheck` | TypeScript type checking |
| `pnpm db:generate` | Generate DB migrations |
| `pnpm db:migrate` | Run DB migrations |
| `pnpm db:push` | Push schema to DB |
| `pnpm test:e2e` | Run Playwright E2E tests |

## Database

Two database options, both compatible with Cloudflare Workers:

- **D1** (`DB_DIALECT=d1`): Cloudflare's native SQLite-at-the-edge database. Zero-config, included in Workers free tier.
- **PostgreSQL** (`DB_DIALECT=pg`): Via Cloudflare Hyperdrive for connection pooling. Use for larger datasets or existing PG infrastructure.

## Deployment

See `docs/user-guide/deployment/cloudflare-workers.md` for the full deployment guide.

```bash
# Configure wrangler.jsonc with your D1/R2/Hyperdrive bindings
# Set secrets
wrangler secret put BETTER_AUTH_SECRET
wrangler secret put DATABASE_URL
# ... other secrets

# Deploy
pnpm deploy:cf
```

## License

MIT
