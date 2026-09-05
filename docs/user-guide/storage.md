# Storage — Cloudflare R2

TinyShip uses **Cloudflare R2** exclusively for object storage via native Workers binding. No AWS SDK or third-party storage clients needed.

## Why R2

- Zero egress fees
- Native Workers binding (no HTTP overhead)
- S3-compatible API for external tools
- Global edge caching via custom domains

## Configuration

### wrangler.jsonc

```jsonc
"r2_buckets": [{
  "binding": "R2_BUCKET",
  "bucket_name": "tinyship"
}]
```

### Environment Variables

```env
# Public URL for serving uploaded files
R2_PUBLIC_URL="https://static.yourdomain.com"
```

### Create the Bucket

```bash
npx wrangler r2 bucket create tinyship
```

### Custom Domain (recommended)

Set up a custom domain for your R2 bucket in the Cloudflare dashboard:
1. Go to R2 → your bucket → Settings → Custom Domains
2. Add your domain (e.g., `static.yourdomain.com`)
3. Update `R2_PUBLIC_URL` in your env

## Usage in Code

The upload API route (`apps/tanstack-app/src/routes/api/upload.ts`) uses the R2 binding directly:

```typescript
import { getR2Bucket } from '@libs/storage';

// Get the R2 bucket binding from the request context
const bucket = getR2Bucket(context);

// Upload
await bucket.put(key, file, {
  httpMetadata: { contentType }
});

// Generate public URL
const publicUrl = `${R2_PUBLIC_URL}/${key}`;
```

## Local Development

In local dev mode, the CF Vite plugin emulates R2 using local file storage (in `.wrangler/state/`). Uploads work without any external configuration.

## File Upload Constraints

The upload route enforces:
- **Max file size**: 10 MB (configurable)
- **Allowed types**: Images (jpeg, png, gif, webp, svg), documents (pdf)
- **Path format**: `uploads/{userId}/{timestamp}-{filename}`
