# E2E Testing

End-to-end tests using Playwright verify the full application stack.

## Prerequisites

```bash
# Install Playwright and Chromium
npx playwright install chromium
```

Ensure your `apps/tanstack-app/.dev.vars` is configured with valid credentials for the features you want to test (auth, payments, AI, etc.).

## Running Tests

### Start Dev Server + Run Tests

The Playwright config includes a `webServer` directive that auto-starts the dev server:

```bash
pnpm test:e2e
```

This is equivalent to:
```bash
npx playwright test --config=tests/e2e/playwright.config.ts
```

### Run a Single Spec

```bash
npx playwright test --config=tests/e2e/playwright.config.ts tests/e2e/specs/auth-flow.spec.ts
```

### Filter by Name

```bash
npx playwright test --config=tests/e2e/playwright.config.ts --grep "Pricing Page"
```

## Payment Tests

For Stripe payment tests, start the Stripe CLI webhook forwarder:

```bash
stripe listen --forward-to localhost:7001/api/payment/webhook/stripe
```

PayPal, Creem, and Dodo tests use their respective sandbox/test modes configured via env vars.

## Known Limitations

### Server Stability Under Load

The CF Vite dev server (workerd) may crash under sustained heavy load (8+ minutes of continuous requests). If running the full suite fails due to `ERR_CONNECTION_REFUSED` errors, run tests in batches:

```bash
# Batch 1: Public pages + auth
npx playwright test --config=tests/e2e/playwright.config.ts \
  tests/e2e/specs/access-control.spec.ts \
  tests/e2e/specs/auth-flow.spec.ts \
  tests/e2e/specs/public-pages.spec.ts \
  tests/e2e/specs/i18n-switching.spec.ts

# Batch 2: Admin + dashboard
npx playwright test --config=tests/e2e/playwright.config.ts \
  tests/e2e/specs/admin-panel.spec.ts \
  tests/e2e/specs/admin-filters.spec.ts \
  tests/e2e/specs/dashboard.spec.ts

# Batch 3: Payments
npx playwright test --config=tests/e2e/playwright.config.ts \
  tests/e2e/specs/stripe-payment.spec.ts \
  tests/e2e/specs/paypal-payment.spec.ts
```

## Test Strategy

| When | Scope |
|------|-------|
| During development | Related spec files only |
| Feature complete | Full related module |
| Before release | Full suite (in batches if needed) |
| CI (every push) | Typecheck + build only (no E2E) |

## Troubleshooting

| Issue | Fix |
|-------|-----|
| `Executable doesn't exist` | Run `npx playwright install chromium` |
| `ERR_CONNECTION_REFUSED` | Server crashed — run in smaller batches |
| Payment test fails | Ensure `stripe listen` is running |
| AI test fails | Check API key validity and credits seed |
| Sign-up returns 500 | Check `DB_DIALECT` matches your wrangler.jsonc config |

## References

- [E2E Conventions](../../tests/e2e/AGENTS.md)
- [Test Catalog](../../tests/e2e/TEST-CATALOG.md)
