/**
 * Storage Configuration - Cloudflare R2 only
 */
import { getEnv, requireEnvForService, requireEnvWithFallback } from './utils';

export const storageConfig = {
  /**
   * Storage provider is always R2 in this CF Workers-only deployment.
   */
  get defaultProvider() {
    return 'r2' as const;
  },

  /**
   * Cloudflare R2 Configuration
   * On Workers, uses native R2 binding (no S3 credentials needed at runtime).
   * These credentials are only needed for external/CLI access.
   */
  r2: {
    get accountId() {
      return requireEnvWithFallback(['R2_ACCOUNT_ID', 'CLOUDFLARE_ACCOUNT_ID'], 'Cloudflare R2');
    },
    get accessKeyId() {
      return requireEnvForService('R2_ACCESS_KEY_ID', 'Cloudflare R2');
    },
    get accessKeySecret() {
      return requireEnvForService('R2_ACCESS_KEY_SECRET', 'Cloudflare R2');
    },
    get bucket() {
      return getEnv('R2_BUCKET') || 'tinyship';
    },
    /** Public custom domain for the R2 bucket (e.g. https://cdn.example.com) */
    get publicUrl() {
      return getEnv('R2_PUBLIC_URL') || '';
    },
    defaultExpiration: 3600,
  },
} as const;
