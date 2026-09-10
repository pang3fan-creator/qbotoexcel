# QBOtoExcel - Cloudflare Workers Edition

A QBO to Excel converter built on **TanStack Start** and deployed exclusively to **Cloudflare Workers**.

## Stack

- **Framework**: TanStack Start (React 19 + TanStack Router + Vite)
- **Runtime**: Cloudflare Workers
- **Database**: Cloudflare D1 (primary) / PostgreSQL via Hyperdrive
- **Storage**: Cloudflare R2 (native binding)
- **Auth**: Better Auth (verified email/password and Google/GitHub OAuth)
- **Payments**: Stripe, WeChat Pay, Alipay, PayPal, Creem, Dodo
- **AI**: Cloudflare Workers AI + AI Gateway (chat: Workers AI / OpenAI / DeepSeek; image: Qwen, fal.ai, OpenAI, Gemini; video: fal.ai, Volcengine, Aliyun)
- **Email**: Cloudflare Email Sending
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
│   ├── email/            # Email (Cloudflare Email Sending)
│   ├── i18n/             # Internationalization
│   ├── payment/          # Payment providers
│   ├── permissions/      # RBAC (CASL)
│   ├── react-shared/     # Shared React UI components
│   ├── storage/          # R2 storage binding
│   ├── ui/               # CSS design system
│   └── validators/       # Zod validation
├── config/               # Static configuration
├── tests/                # Unit, API, and payment tests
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

## Database

Two database options, both compatible with Cloudflare Workers:

- **D1** (`DB_DIALECT=d1`): Cloudflare's native SQLite-at-the-edge database. Zero-config, included in Workers free tier.
- **PostgreSQL** (`DB_DIALECT=pg`): Via Cloudflare Hyperdrive for connection pooling. Use for larger datasets or existing PG infrastructure.

## Deployment

### Authentication setup

The authentication routes and UI are already wired through Better Auth. Email
registration requires verification, email is sent through Cloudflare Email
Sending, and Google and GitHub are the supported social providers.

For local development, copy the variables template and replace every auth/email
placeholder with a real value:

```bash
cp apps/tanstack-app/.dev.vars.example apps/tanstack-app/.dev.vars
openssl rand -base64 32
pnpm dev
```

Use the generated value for `BETTER_AUTH_SECRET`. Cloudflare Email Sending
requires a domain that is onboarded for sending, and `EMAIL_DEFAULT_FROM` must
use that domain. The `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` values
are used for the Email Sending API. Do not commit `.dev.vars`.

Register these OAuth callback URLs with the providers:

| Provider | Local callback | Production callback |
|----------|----------------|---------------------|
| Google | `http://localhost:7001/api/auth/callback/google` | `https://qbotoexcel.com/api/auth/callback/google` |
| GitHub | `http://localhost:7001/api/auth/callback/github` | `https://qbotoexcel.com/api/auth/callback/github` |

Google should also allow `http://localhost:7001` and
`https://qbotoexcel.com` as JavaScript origins. Since a GitHub OAuth App accepts
only one callback URL, use separate local and production GitHub OAuth Apps.

Before the first production deployment, apply the checked-in D1 migrations and
set the Worker secrets:

```bash
pnpm exec wrangler d1 migrations apply DB --remote --config apps/tanstack-app/wrangler.jsonc
pnpm exec wrangler secret put BETTER_AUTH_SECRET --config apps/tanstack-app/wrangler.jsonc
pnpm exec wrangler secret put CLOUDFLARE_ACCOUNT_ID --config apps/tanstack-app/wrangler.jsonc
pnpm exec wrangler secret put CLOUDFLARE_API_TOKEN --config apps/tanstack-app/wrangler.jsonc
pnpm exec wrangler secret put EMAIL_DEFAULT_FROM --config apps/tanstack-app/wrangler.jsonc
pnpm exec wrangler secret put GOOGLE_CLIENT_ID --config apps/tanstack-app/wrangler.jsonc
pnpm exec wrangler secret put GOOGLE_CLIENT_SECRET --config apps/tanstack-app/wrangler.jsonc
pnpm exec wrangler secret put GITHUB_CLIENT_ID --config apps/tanstack-app/wrangler.jsonc
pnpm exec wrangler secret put GITHUB_CLIENT_SECRET --config apps/tanstack-app/wrangler.jsonc

pnpm deploy:cf
```

`APP_BASE_URL`, `BETTER_AUTH_URL`, `DB_DIALECT=d1`, and the production D1
binding are already configured in `apps/tanstack-app/wrangler.jsonc`. Use
different Better Auth secrets locally and in production.

After deployment, verify email registration and verification, email/password
sign-in, password reset, both OAuth providers, dashboard protection, and sign-out.

## License

MIT
