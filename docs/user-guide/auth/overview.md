# Authentication Setup

Built on [Better Auth](https://www.better-auth.com/) with Drizzle adapter.

## Supported Methods

| Method | Status | Config |
|--------|--------|--------|
| Email/Password | ✅ Default | No extra config needed |
| Google OAuth | Optional | [Setup Guide](./google.md) |
| GitHub OAuth | Optional | [Setup Guide](./github.md) |
| WeChat OAuth | Optional | [Setup Guide](./wechat.md) |

## Minimum Configuration

```env
BETTER_AUTH_SECRET="<random-32-char-string>"
BETTER_AUTH_URL="http://localhost:7001"
```

That's it — email/password authentication works immediately.

## Pages

| Page | Path |
|------|------|
| Sign In | `/signin` |
| Sign Up | `/signup` |
| Forgot Password | `/forgot-password` |
| Reset Password | `/reset-password` |

## Features

- Session-based auth with secure tokens
- Email verification (requires email provider config)
- Password reset flow
- Role-based access (admin / user)
- Captcha protection via Cloudflare Turnstile (optional)
- Rate limiting built-in

## Captcha Protection

To add Turnstile captcha on sign-up/sign-in:

```env
TURNSTILE_SECRET_KEY="your-secret"
NEXT_PUBLIC_TURNSTILE_SITE_KEY="your-site-key"
```

## Detailed Guides

- [Email/Password](./email.md)
- [Google OAuth](./google.md)
- [GitHub OAuth](./github.md)
- [WeChat OAuth](./wechat.md)
