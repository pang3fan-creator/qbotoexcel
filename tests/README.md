# Tests

## E2E Tests (Playwright)

Full end-to-end tests covering auth, payments, AI, admin, and more.

```bash
# Run all E2E tests
pnpm test:e2e

# Run specific spec
npx playwright test --config=tests/e2e/playwright.config.ts tests/e2e/specs/auth-flow.spec.ts
```

See [tests/e2e/AGENTS.md](./e2e/AGENTS.md) for conventions and guidelines.

## Payment Tests

Manual and automated payment testing guides.

See [tests/payment/README.md](./payment/README.md).

## API Tests

API contract tests (separate from E2E).

See [tests/api/README.md](./api/README.md).
