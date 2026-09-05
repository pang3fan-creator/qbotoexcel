# Storage Library

## Overview

Cloudflare R2 native binding for file storage. No external SDKs — uses the Workers R2 binding directly.

## Provider

Only one provider: `R2BindingProvider` — accesses R2 via the `R2_BUCKET` binding in `wrangler.jsonc`.

## Usage

```typescript
import { getR2Bucket } from '@libs/storage';

// In an API route handler with access to CF context
const bucket = getR2Bucket(context);

// Upload
await bucket.put('uploads/file.png', fileData, {
  httpMetadata: { contentType: 'image/png' }
});

// Download
const object = await bucket.get('uploads/file.png');

// Delete
await bucket.delete('uploads/file.png');

// List
const listed = await bucket.list({ prefix: 'uploads/' });
```

## Configuration

```jsonc
// wrangler.jsonc
"r2_buckets": [{
  "binding": "R2_BUCKET",
  "bucket_name": "tinyship"
}]
```

```env
R2_PUBLIC_URL="https://static.yourdomain.com"
```

## Key Files

| File | Purpose |
|------|---------|
| `providers/r2-binding.ts` | R2 native binding provider |
| `index.ts` | Exports and helpers |
| `types.ts` | Storage types |
