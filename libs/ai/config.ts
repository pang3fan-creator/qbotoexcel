import type { AllProviderName, ChatProviderName } from './types';

type ProviderCapability = 'chat' | 'image' | 'video';

/**
 * Provider environment variable mapping.
 *
 * Chat providers (openai, deepseek, workers-ai) route through AI Gateway.
 * Image/video providers keep direct API access where needed.
 */
const PROVIDER_ENV_KEYS: Record<AllProviderName, {
  apiKey: string;
  baseURL?: string;
  capabilities: readonly ProviderCapability[];
}> = {
  openai: {
    apiKey: 'OPENAI_API_KEY',
    baseURL: 'OPENAI_BASE_URL',
    capabilities: ['chat', 'image'],
  },
  deepseek: {
    apiKey: 'DEEPSEEK_API_KEY',
    capabilities: ['chat'],
  },
  'workers-ai': {
    apiKey: '',
    capabilities: ['chat', 'image'],
  },
  qwen: {
    apiKey: 'QWEN_API_KEY',
    baseURL: 'QWEN_BASE_URL',
    capabilities: ['image'],
  },
  fal: {
    apiKey: 'FAL_API_KEY',
    capabilities: ['image', 'video'],
  },
  volcengine: {
    apiKey: 'VOLCENGINE_ACCESS_KEY_ID',
    baseURL: 'VOLCENGINE_BASE_URL',
    capabilities: ['video'],
  },
  aliyun: {
    apiKey: 'QWEN_API_KEY',
    baseURL: 'QWEN_BASE_URL',
    capabilities: ['video'],
  },
  gemini: {
    apiKey: 'GOOGLE_GENERATIVE_AI_API_KEY',
    baseURL: 'GOOGLE_GENERATIVE_AI_BASE_URL',
    capabilities: ['image'],
  },
};

export function getApiKey(provider: AllProviderName): string {
  const envKey = PROVIDER_ENV_KEYS[provider];
  if (!envKey.apiKey) return '';
  return process.env[envKey.apiKey] || '';
}

export function getBaseUrl(provider: AllProviderName): string | undefined {
  const envKey = PROVIDER_ENV_KEYS[provider];
  if (envKey.baseURL) {
    return process.env[envKey.baseURL] || undefined;
  }
  return undefined;
}

export function hasCapability(
  provider: AllProviderName,
  capability: ProviderCapability
): boolean {
  const envKey = PROVIDER_ENV_KEYS[provider];
  return envKey.capabilities.includes(capability);
}
