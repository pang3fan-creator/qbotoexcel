import { streamText, convertToModelMessages } from 'ai';
import type { UIMessage } from 'ai';
import { createGatewayChatProvider, resolveGatewayModelId } from './providers';
import { aiConfig } from '../../config/ai';
import type { ChatProviderName, WorkersAIBinding } from './types';

interface StreamOptions {
  messages: UIMessage[];
  provider?: ChatProviderName;
  model?: string;
  aiBinding: WorkersAIBinding;
}

interface UsageData {
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
}

interface StreamResponseWithUsage {
  response: Response;
  usage: Promise<UsageData>;
  provider: string;
  model: string;
}

/**
 * Stream AI response with usage tracking capability.
 * All chat traffic routes through Cloudflare AI Gateway via the env.AI binding.
 */
export async function streamResponseWithUsage({ messages, provider, model, aiBinding }: StreamOptions): Promise<StreamResponseWithUsage> {
  if (!messages || !Array.isArray(messages)) {
    throw new Error('Invalid messages: messages must be an array');
  }

  messages.forEach((message, index) => {
    if (!message || typeof message !== 'object') {
      throw new Error(`Invalid message at index ${index}: message must be an object`);
    }
    if (!message.role || typeof message.role !== 'string') {
      throw new Error(`Invalid message at index ${index}: role must be a string`);
    }
  });

  const providerName: ChatProviderName = provider || aiConfig.defaultProvider;
  const resolvedModel = model || aiConfig.defaultModels[providerName];
  const gatewayProvider = createGatewayChatProvider(aiBinding);
  const modelId = resolveGatewayModelId(providerName, resolvedModel);

  const modelMessages = await convertToModelMessages(messages);

  const result = streamText({
    model: gatewayProvider(modelId) as any,
    messages: modelMessages,
  });

  const response = result.toUIMessageStreamResponse({
    originalMessages: messages,
    generateMessageId: () => crypto.randomUUID(),
  });

  const usagePromise = (async (): Promise<UsageData> => {
    const usage = await result.usage;
    return {
      inputTokens: usage.inputTokens ?? 0,
      outputTokens: usage.outputTokens ?? 0,
      totalTokens: usage.totalTokens ?? 0,
    };
  })();

  return {
    response,
    usage: usagePromise,
    provider: providerName,
    model: resolvedModel,
  };
}

/**
 * Simple stream response (backwards compatible).
 * Use streamResponseWithUsage for credit consumption tracking.
 */
export async function streamResponse({ messages, provider, model, aiBinding }: StreamOptions): Promise<Response> {
  const result = await streamResponseWithUsage({ messages, provider, model, aiBinding });
  return result.response;
}
