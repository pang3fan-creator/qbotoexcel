/**
 * AI Chat Configuration
 *
 * Chat providers route through Cloudflare AI Gateway via env.AI binding.
 * - openai / deepseek: third-party models via AI Gateway (unified billing or BYOK)
 * - workers-ai: Cloudflare-hosted models (Qwen3, Llama, QwQ, etc.)
 */

export const aiConfig = {
  /**
   * Default AI Provider
   * @type {'openai' | 'deepseek' | 'workers-ai'}
   */
  defaultProvider: 'openai' as const,

  /**
   * Default Model for each provider
   */
  defaultModels: {
    openai: 'gpt-5.6-sol',
    deepseek: 'deepseek-v4-flash',
    'workers-ai': '@cf/qwen/qwen3-30b-a3b-fp8',
  },

  /**
   * Available Models for each provider
   * These will be displayed in the model selector dropdown
   */
  availableModels: {
    openai: ['gpt-5.6-sol', 'gpt-5.6-terra', 'gpt-5.6-luna'],
    deepseek: ['deepseek-v4-pro', 'deepseek-v4-flash'],
    'workers-ai': [
      '@cf/qwen/qwen3-30b-a3b-fp8',
      '@cf/qwen/qwq-32b',
      '@cf/qwen/qwen2.5-coder-32b-instruct',
      '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
    ],
  },
} as const;
