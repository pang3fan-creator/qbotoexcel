# TinyShip User Guide

A full-stack SaaS starter kit running exclusively on **Cloudflare Workers**.

## Core Features

- **TanStack Start** (React 19 + TanStack Router + Vite)
- **Cloudflare Workers** runtime with D1, R2, Hyperdrive
- **Better Auth** (email/password, OAuth)
- **Multi-payment** (Stripe, PayPal, Creem, Dodo)
- **AI integration** (chat, image, video generation)
- **i18n** (English + Chinese)
- **RBAC** permissions with admin panel
- **Credits/token economy**

## Quick Navigation

### Setup
- **[Quick Start](./get-started.md)** — Install, configure, run

### Configuration
- **[Basic Config](./basic-config.md)** — App name, logo, theme, i18n
- **[Database](./database.md)** — PostgreSQL (Hyperdrive) or D1
- **[Storage](./storage.md)** — Cloudflare R2

### Authentication
- **[Auth Overview](./auth/overview.md)**
  - [Email/Password](./auth/email.md)
  - [Google OAuth](./auth/google.md)
  - [GitHub OAuth](./auth/github.md)
  - [WeChat](./auth/wechat.md)

### Payments
- **[Payment Overview](./payment/overview.md)**
  - [Stripe](./payment/stripe.md)
  - [WeChat Pay](./payment/wechat.md)
  - [PayPal](./payment/paypal.md)
  - [Creem](./payment/creem.md)
  - [Dodo](./payment/dodo.md)
- **[Payment Testing](./payment-testing.md)**
- **[Credits System](./credits.md)**

### AI
- **[AI Chat](./ai/chat.md)**
- **[Image Generation](./ai/image.md)**
- **[Video Generation](./ai/video.md)**

### Other
- **[Captcha (Turnstile)](./captcha.md)**
- **[Affiliate System](./affiliate.md)**
- **[E2E Testing](./e2e-local.md)**

### Deployment
- **[Cloudflare Workers](./deployment/cloudflare-workers.md)**

## Page Routes

| Category | Page | Path |
|----------|------|------|
| Home | Landing | `/` |
| Auth | Sign In | `/signin` |
| | Sign Up | `/signup` |
| User | Dashboard | `/dashboard` |
| | Premium Features | `/premium-features` |
| Payment | Pricing | `/pricing` |
| AI | Chat | `/ai` |
| | Image Generation | `/image-generate` |
| | Video Generation | `/video-generate` |
| Storage | Upload | `/upload` |
| Admin | Dashboard | `/admin` |
| | Users | `/admin/users` |
| | Orders | `/admin/orders` |
| | Subscriptions | `/admin/subscriptions` |
| | Credits | `/admin/credits` |
| Blog | List | `/blog` |
