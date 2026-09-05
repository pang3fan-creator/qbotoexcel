# Development Best Practices

## Project Structure

```
tinyship-cf/
├── apps/tanstack-app/    # TanStack Start application
│   ├── src/routes/       # File-system routing (pages + API)
│   ├── src/components/   # App-specific components
│   └── wrangler.jsonc    # CF Workers config
├── libs/                 # Shared business logic
├── config/               # Static configuration
└── tests/e2e/            # Playwright E2E tests
```

### Where to Put Code

| Type | Location |
|------|----------|
| Domain/business logic | `libs/*` |
| Static options, defaults | `config/*` |
| API route handlers | `apps/tanstack-app/src/routes/api/` |
| Page components | `apps/tanstack-app/src/routes/` |
| Shared React hooks/components | `libs/react-shared/` |
| UI styles/tokens | `libs/ui/` |

## Adding a New API Endpoint

```typescript
// apps/tanstack-app/src/routes/api/my-feature.ts
import { createAPIFileRoute } from '@tanstack/react-start/api';
import { withAuth } from '@libs/auth';

export const ServerRoute = createAPIFileRoute('/api/my-feature')({
  POST: withAuth(async ({ request, user }) => {
    // Business logic from libs
    const result = await myLibFunction(user.id);
    return Response.json(result);
  }),
});
```

## Git Workflow

### Branch Naming

| Type | Format | Example |
|------|--------|---------|
| Feature | `feature/name` | `feature/user-profile` |
| Fix | `fix/description` | `fix/payment-timeout` |
| Docs | `docs/topic` | `docs/api-guide` |

### Commit Messages

```bash
feat: add user subscription management
fix: resolve payment webhook timeout
docs: update auth setup guide
```

## Workers Compatibility Checklist

Before committing, ensure:

- [ ] No `fs`, `path`, `child_process` imports in runtime code
- [ ] No `process.exit()` or `process.cwd()` in handlers
- [ ] Database access through Hyperdrive binding or D1 binding
- [ ] Storage through R2 binding (not AWS SDK)
- [ ] Crypto via `Web Crypto API` (not Node.js `crypto`)
- [ ] `pnpm typecheck` passes
- [ ] `pnpm build` succeeds
