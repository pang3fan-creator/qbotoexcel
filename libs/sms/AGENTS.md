# AGENTS.md

## Overview

Unified SMS service supporting Aliyun, Tencent Cloud, and Twilio providers.
**Fully Cloudflare Workers-compatible** — uses `fetch` + Web Crypto API only, zero Node.js SDK dependencies.

- Aliyun: ACS3-HMAC-SHA256 signing
- Tencent: TC3-HMAC-SHA256 signing
- Twilio: HTTP Basic Auth

## Setup

```bash
# Aliyun SMS
ALIYUN_ACCESS_KEY_ID=your_key
ALIYUN_ACCESS_KEY_SECRET=your_secret
ALIYUN_SMS_SIGN_NAME=your_sign
ALIYUN_SMS_TEMPLATE_CODE=SMS_000000

# Twilio SMS
TWILIO_ACCOUNT_SID=ACxxxx
TWILIO_AUTH_TOKEN=your_token
TWILIO_DEFAULT_FROM=+1234567890

# Tencent Cloud SMS
TENCENT_SECRET_ID=your_id
TENCENT_SECRET_KEY=your_key
TENCENT_SMS_SDK_APP_ID=1400006666
TENCENT_SMS_SIGN_NAME=your_sign
TENCENT_SMS_TEMPLATE_ID=123456
```

## Usage

```typescript
import { sendSMS } from '@libs/sms';

// Template-based (Aliyun / Tencent)
await sendSMS({
  to: '+8613800138000',
  templateParams: { code: '123456' },
  provider: 'aliyun', // or 'tencent'
});

// Direct message (Twilio)
await sendSMS({
  to: '+14155552671',
  message: 'Your code is: 123456',
  provider: 'twilio',
});
```

## Provider Comparison

| Provider | Auth Method | Message Type | Phone Format |
|----------|-------------|--------------|--------------|
| Aliyun | ACS3-HMAC-SHA256 | Template | Chinese 11-digit |
| Tencent | TC3-HMAC-SHA256 | Template | E.164 (+86xxx) |
| Twilio | Basic Auth | Direct body | E.164 (global) |

## Architecture

- `types.ts` — shared interfaces (`SMSOptions`, `SMSResponse`)
- `sms-sender.ts` — unified `sendSMS()` router
- `providers/aliyun.ts` — Aliyun SMS V3 API with Web Crypto signing
- `providers/tencent.ts` — Tencent Cloud SMS API with Web Crypto signing
- `providers/twilio.ts` — Twilio Messages API with fetch

All implementations use only Web APIs (`fetch`, `crypto.subtle`, `TextEncoder`, `btoa`).
No Node.js-specific modules — runs on Cloudflare Workers, Deno, and Node.js 18+.
