# Permissions Library

## Overview

CASL-based role access control. Two roles: `admin` and `user`.

## Roles

| Role | Access |
|------|--------|
| `admin` | Full access to admin panel, user management, all API routes |
| `user` | Dashboard, AI features, uploads, payment (own resources only) |

## Usage

### Route Guard (beforeLoad)

```typescript
export const Route = createFileRoute('/$lang/admin')({
  beforeLoad: async ({ context }) => {
    if (!context.user) throw redirect({ to: '/$lang/signin' });
    if (context.user.role !== 'admin') throw redirect({ to: '/$lang/dashboard' });
  },
});
```

### API Route Check

```typescript
import { requireAdmin } from '@libs/permissions';

// In API handler
const user = await getSessionUser(request);
requireAdmin(user); // throws 403 if not admin
```

## Key Files

| File | Purpose |
|------|---------|
| `index.ts` | CASL ability definitions |
| `guards.ts` | `requireAdmin`, `requireAuth` helpers |
| `types.ts` | Role and permission types |
