# E2E Test Guidelines

Conventions and instructions for writing and running E2E tests.

For a **detailed catalog of all test flows**, see [`TEST-CATALOG.md`](./TEST-CATALOG.md).

---

## Prerequisites

Playwright and its browser binaries are installed **globally** (not per-project `node_modules`).

```bash
# Install Playwright globally
npm install -g playwright @playwright/test

# Download Chromium
npx playwright install chromium
```

---

## Running Tests

```bash
# Run all E2E tests (auto-starts dev server via webServer config)
pnpm test:e2e

# For Stripe payment tests, also start webhook forwarding
stripe listen --forward-to localhost:7001/api/payment/webhook/stripe

# Interactive UI mode (for debugging)
pnpm test:e2e:ui

# Headed mode
pnpm test:e2e -- --headed

# Run a specific test file or grep pattern
pnpm test:e2e -- --grep "Stripe"
pnpm test:e2e -- --headed --grep "Admin Panel"
```

### Known Limitation: Server Stability

The CF Vite dev server (workerd) may crash under sustained heavy load (8+ min).
If the full suite fails with `ERR_CONNECTION_REFUSED`, run tests in smaller batches.

---

## File Structure

```
tests/e2e/
├── playwright.config.ts          # Config (baseURL, browser, webServer)
├── global-teardown.ts            # Cleanup (deletes e2e-* test users)
├── AGENTS.md                     # This file
├── TEST-CATALOG.md               # Detailed test flow documentation
├── helpers/
│   ├── constants.ts              # URL paths, API endpoints, timeouts
│   ├── auth.ts                   # Auth helpers (sign-up, sign-in, sign-out)
│   └── credits.ts                # Credit seeding (direct SQL)
└── specs/
    ├── access-control.spec.ts
    ├── admin-affiliate.spec.ts
    ├── admin-filters.spec.ts
    ├── admin-panel.spec.ts
    ├── affiliate-commission.spec.ts
    ├── affiliate-withdrawal.spec.ts
    ├── affiliate.spec.ts
    ├── ai-chat.spec.ts
    ├── ai-features.spec.ts
    ├── ai-image-generate.spec.ts
    ├── auth-flow.spec.ts
    ├── blog.spec.ts
    ├── creem-payment.spec.ts
    ├── dashboard.spec.ts
    ├── dodo-affiliate-commission.spec.ts
    ├── dodo-payment.spec.ts
    ├── i18n-switching.spec.ts
    ├── password-change.spec.ts
    ├── paypal-payment.spec.ts
    ├── pricing.spec.ts
    ├── profile-update.spec.ts
    ├── public-pages.spec.ts
    ├── stripe-payment.spec.ts
    ├── upload-page.spec.ts
    └── waffo-payment.spec.ts
```

---

## Conventions

### Selector Priority

1. `data-testid` attributes (most stable)
2. HTML element IDs (`#email`, `#password`)
3. ARIA roles (`[role="tab"]`, `[role="combobox"]`)
4. Element type + attributes (`input[type="email"]`, `button[type="submit"]`)
5. CSS class patterns (least stable, avoid)

### Authentication Strategy

- **Need a logged-in user**: use `signUpViaAPI` / `signInViaAPI` — faster than UI login.
- **Testing the auth flow**: use UI form interactions.
- **Rate limits**: helpers include exponential backoff retry (up to 3 attempts) for 429 responses.

### Test Data & Cleanup

- Test user emails: `e2e-xxx-{timestamp}@example.com`
- `global-teardown.ts` deletes users matching `email LIKE 'e2e-%'` after all tests.
- Foreign keys cascade: deleting a user removes accounts, sessions, orders, subscriptions, credit transactions.
- Admin account (`admin@example.com`) is pre-existing and NOT cleaned up.
- Skip cleanup: set `E2E_SKIP_CLEANUP=true`.

### AI Credits Preparation

Use `seedCredits(userId, amount)` in `beforeAll` to directly set credits via SQL:

```typescript
const signUpRes = await signUpViaAPI(page, { name, email, password });
const body = await signUpRes.json();
await seedCredits(body.user.id, 500);
```

### Payment Sandbox Credentials

Provide via environment variables (not hardcoded):

- PayPal: `PAYPAL_E2E_USER_NAME`, `PAYPAL_E2E_USER_PWD`

If missing, specs should call `test.skip(...)`.

---

## How to Add a New Test

1. Create spec: `tests/e2e/specs/<flow-name>.spec.ts`
2. Import helpers from `constants.ts` and `auth.ts`
3. Use `signUpViaAPI` in `beforeAll` for authenticated tests
4. Follow selector priority above
5. Update `TEST-CATALOG.md` with the new flow
6. Run: `pnpm test:e2e`
