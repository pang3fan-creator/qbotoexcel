import { createWorkersAI } from 'workers-ai-provider';
import type { ChatProviderName, WorkersAIBinding } from './types';

/**
 * AI Gateway ID — from env, falling back to the default gateway.
 */
export function getGatewayId(): string {
  return process.env.AI_GATEWAY_ID || 'default';
}

/**
 * Create a gateway chat provider using the Workers AI binding.
 *
 * All chat traffic goes through AI Gateway:
 * - Workers AI models: @cf/qwen/qwen3-30b-a3b-fp8, @cf/meta/llama-3.3-70b-instruct-fp8-fast, etc.
 * - Third-party models: openai/gpt-5, deepseek/deepseek-chat, etc. (unified billing)
 *
 * Third-party API keys are managed via Cloudflare AI Gateway dashboard (Stored Keys / BYOK).
 */
export function createGatewayChatProvider(aiBinding: WorkersAIBinding, gatewayId?: string) {
  return createWorkersAI({
    // workers-ai-provider expects the full `Ai` type from @cloudflare/workers-types
    // (not installed); our structural type is compatible at runtime.
    binding: aiBinding as any,
    gateway: { id: gatewayId || getGatewayId() },
  });
}

/**
 * Resolve a chat provider + model pair into a model ID for the gateway.
 *
 * Workers AI models use @cf/... prefix.
 * Third-party models use provider/model format (e.g. openai/gpt-5).
 */
export function resolveGatewayModelId(provider: ChatProviderName, model: string): string {
  if (model.startsWith('@cf/')) {
    return model;
  }

  return `${provider}/${model}`;
}
