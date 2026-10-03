/**
 * Email Service Configuration
 */
import { getEnvForService } from './utils';

export const emailConfig = {
  /**
   * Resend, not Cloudflare. Cloudflare Email Sending needs the
   * `com.cloudflare.api.account.email.sending.create` token permission AND a Pro+ zone
   * plan (`x-cfPlanAvailability.free = false` in Cloudflare's API schema); qbotoexcel.com
   * is on Free, so every `/email/sending/*` call answers code 10000 "Authentication error"
   * no matter which token is used. Revisit only when both are fixed.
   */
  defaultProvider: 'resend',

  /**
   * Default Sender Email
   */
  get defaultFrom() {
    return getEnvForService('EMAIL_DEFAULT_FROM', 'Email Service');
  },

  /**
   * Resend Configuration
   */
  resend: {
    // Optional service, using warning instead of error
    get apiKey() {
      return getEnvForService('RESEND_API_KEY', 'Resend Email');
    }
  },

  /**
   * Cloudflare Email Sending Configuration
   * Reuses shared Cloudflare account credentials.
   */
  cloudflare: {
    get accountId() {
      return getEnvForService('CLOUDFLARE_ACCOUNT_ID', 'Cloudflare Email');
    },
    get apiToken() {
      return getEnvForService('CLOUDFLARE_API_TOKEN', 'Cloudflare Email');
    }
  },
} as const;
