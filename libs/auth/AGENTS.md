# Auth Library

## Overview

Authentication service built on Better Auth with Drizzle adapter. Supports email/password, OAuth (Google, GitHub, WeChat), role-based access control, email verification, and password reset.

## Environment Variables

```env
BETTER_AUTH_SECRET="<random-32-char-string>"
BETTER_AUTH_URL="http://localhost:7001"

# OAuth (optional)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
GITHUB_CLIENT_ID=""
GITHUB_CLIENT_SECRET=""

# Captcha (optional)
TURNSTILE_SECRET_KEY=""
```

## Architecture

- **Server**: `libs/auth/auth.ts` — Better Auth instance with plugins
- **Client**: `libs/auth/authClient.ts` — React client (`authClientReact`)
- **Config**: `config/auth.ts` — functional settings
- **Plugins**: admin, phoneNumber, captcha, wechat, validator

## Usage

### TanStack Start API Route

```typescript
// apps/tanstack-app/src/routes/api/auth/$.ts
import { auth } from '@libs/auth';

export const ServerRoute = createAPIFileRoute('/api/auth/$')({
  GET: ({ request }) => auth.handler(request),
  POST: ({ request }) => auth.handler(request),
});
```

### React Client

```typescript
import { authClientReact } from '@libs/auth/authClient';

// Session
const session = authClientReact.useSession();

// Sign in
await authClientReact.signIn.email({ email, password });

// OAuth
await authClientReact.signIn.social({ provider: 'google' });

// Sign up
await authClientReact.signUp.email({ email, password, name });
```

### Route Protection (beforeLoad)

```typescript
import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/$lang/dashboard')({
  beforeLoad: async ({ context }) => {
    if (!context.user) throw redirect({ to: '/$lang/signin' });
  },
});
```

## Key Files

| File | Purpose |
|------|---------|
| `auth.ts` | Better Auth server instance |
| `authClient.ts` | React/framework clients |
| `types.ts` | Session and user types |
| `config/auth.ts` | Auth configuration |

## Notes

- SMS/phone OTP is currently disabled (SMS providers removed)
- WeChat OAuth requires WECHAT_APP_ID + WECHAT_APP_SECRET
- Rate limiting is built into Better Auth
- Email verification uses `@libs/email`
