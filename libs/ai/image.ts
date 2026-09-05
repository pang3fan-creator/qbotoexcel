import { config } from '@config';
import type {
  ImageProviderName,
  ImageGenerationOptions,
  ImageGenerationResult,
  QwenImageRequest,
  QwenImageResponse,
} from './types';
import { getApiKey, getBaseUrl } from './config';
import { aiImageConfig } from '../../config/aiImage';

export { getImageSizesForProvider } from '../../config/aiImage';

const QWEN_IMAGE_ENDPOINT = 'https://dashscope.aliyuncs.com/api/v1/services/aigc/multimodal-generation/generation';

const DEFAULT_MODELS: Record<ImageProviderName, string> = aiImageConfig.defaultModels;

/**
 * Generate image using Qwen-Image API (native HTTP to DashScope).
 * DashScope is not in AI Gateway, so this calls the provider directly.
 */
async function qwenImageGenerate(options: ImageGenerationOptions): Promise<ImageGenerationResult> {
  const apiKey = getApiKey('qwen');

  if (!apiKey) {
    throw new Error('QWEN_API_KEY is not configured');
  }

  const model = options.model || DEFAULT_MODELS.qwen;

  const requestBody: QwenImageRequest = {
    model,
    input: {
      messages: [
        {
          role: 'user',
          content: [{ text: options.prompt }],
        },
      ],
    },
    parameters: {
      negative_prompt: options.negativePrompt,
      prompt_extend: options.promptExtend ?? true,
      watermark: options.watermark ?? false,
      size: options.size || '1328*1328',
      seed: options.seed,
    },
  };

  const response = await fetch(QWEN_IMAGE_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify(requestBody),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Qwen Image API error: ${response.status} - ${errorText}`);
  }

  const data: QwenImageResponse = await response.json();

  console.log('Qwen Image API response:', JSON.stringify(data, null, 2));

  if (data.code) {
    throw new Error(`Qwen Image API error: ${data.code} - ${data.message}`);
  }

  const imageUrl = data.output?.choices?.[0]?.message?.content?.[0]?.image;

  if (!imageUrl) {
    console.error('Failed to extract image URL. Response structure:', {
      hasOutput: !!data.output,
      hasChoices: !!data.output?.choices,
      choicesLength: data.output?.choices?.length,
      firstChoice: data.output?.choices?.[0],
    });
    throw new Error('No image URL in Qwen Image API response');
  }

  return {
    imageUrl,
    width: data.usage?.width,
    height: data.usage?.height,
    provider: 'qwen',
    model,
  };
}

/**
 * Generate image using fal.ai via AI Gateway.
 * Routes through: https://gateway.../fal/{model}
 */
function isFlux2Model(model: string): boolean {
  return model.includes('flux-2');
}

/**
 * Map UI aspect ratios to FLUX.2 `image_size` enums.
 */
function toFlux2ImageSize(aspectRatio?: string): string {
  switch (aspectRatio) {
    case '16:9':
    case '21:9':
      return 'landscape_16_9';
    case '9:16':
    case '9:21':
      return 'portrait_16_9';
    case '4:3':
      return 'landscape_4_3';
    case '3:4':
      return 'portrait_4_3';
    default:
      return 'square_hd';
  }
}

async function falImageGenerate(options: ImageGenerationOptions, gatewayBaseUrl: string): Promise<ImageGenerationResult> {
  const model = options.model || DEFAULT_MODELS.fal;
  const apiKey = getApiKey('fal');

  if (!apiKey) {
    throw new Error('FAL_API_KEY is not configured');
  }

  const input: Record<string, unknown> = {
    prompt: options.prompt,
  };

  // FLUX.2 uses image_size enums and rejects Flux.1 inference-step params.
  const useFlux2Size = isFlux2Model(model);
  if (useFlux2Size) {
    input.image_size = toFlux2ImageSize(options.aspectRatio);
  } else if (options.aspectRatio) {
    input.image_size = options.aspectRatio;
  }
  if (options.seed !== undefined) {
    input.seed = options.seed;
  }
  if (!useFlux2Size) {
    if (options.numInferenceSteps !== undefined) {
      input.num_inference_steps = options.numInferenceSteps;
    }
    if (options.guidanceScale !== undefined) {
      input.guidance_scale = options.guidanceScale;
    }
  }

  const url = `${gatewayBaseUrl}/${model}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Key ${apiKey}`,
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Fal AI image error: ${response.status} - ${errorText}`);
  }

  const data = await response.json() as {
    images?: Array<{ url: string; content_type?: string }>;
    data?: Array<{ url: string }>;
  };

  const imageUrl = data.images?.[0]?.url || data.data?.[0]?.url;
  if (!imageUrl) {
    throw new Error('No image URL in Fal AI response');
  }

  return {
    imageUrl,
    provider: 'fal',
    model,
    seed: options.seed,
  };
}

/**
 * Generate image using OpenAI GPT Image 2 via AI Gateway.
 * Routes through: https://gateway.../openai/images/generations
 */
async function openaiImageGenerate(options: ImageGenerationOptions, gatewayBaseUrl: string): Promise<ImageGenerationResult> {
  const model = options.model || DEFAULT_MODELS.openai;
  const apiKey = getApiKey('openai');

  if (!apiKey) {
    throw new Error('OPENAI_API_KEY is not configured');
  }

  // gpt-image-2 always returns b64_json; `response_format` and `style` are rejected.
  const requestBody: Record<string, unknown> = {
    model,
    prompt: options.prompt,
    n: 1,
    quality: 'high',
  };

  if (options.size) {
    requestBody.size = options.size;
  }

  const url = `${gatewayBaseUrl}/images/generations`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify(requestBody),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`OpenAI Image API error: ${response.status} - ${errorText}`);
  }

  const data = await response.json() as {
    data: Array<{ b64_json?: string; url?: string; revised_prompt?: string }>;
  };

  const imageData = data.data?.[0];
  if (!imageData) {
    throw new Error('No image data in OpenAI response');
  }

  const imageUrl = imageData.b64_json
    ? `data:image/png;base64,${imageData.b64_json}`
    : imageData.url!;

  return {
    imageUrl,
    provider: 'openai',
    model,
    seed: options.seed,
  };
}

/**
 * Generate image using Google Gemini via AI Gateway.
 * Routes through: https://gateway.../google-ai-studio/...
 */
async function geminiImageGenerate(options: ImageGenerationOptions, gatewayBaseUrl: string): Promise<ImageGenerationResult> {
  const model = options.model || DEFAULT_MODELS.gemini;
  const apiKey = getApiKey('gemini');

  if (!apiKey) {
    throw new Error('GOOGLE_GENERATIVE_AI_API_KEY is not configured');
  }

  const requestBody = {
    contents: [
      {
        parts: [{ text: options.prompt }],
      },
    ],
    generationConfig: {
      responseModalities: ['TEXT', 'IMAGE'],
    },
  };

  const url = `${gatewayBaseUrl}/v1beta/models/${model}:generateContent`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify(requestBody),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gemini Image API error: ${response.status} - ${errorText}`);
  }

  const data = await response.json() as {
    candidates?: Array<{
      content?: {
        parts?: Array<{
          text?: string;
          inlineData?: { mimeType: string; data: string };
        }>;
      };
    }>;
  };

  const parts = data.candidates?.[0]?.content?.parts;
  const imagePart = parts?.find(p => p.inlineData);

  if (!imagePart?.inlineData) {
    throw new Error('No image data in Gemini response');
  }

  const imageUrl = `data:${imagePart.inlineData.mimeType};base64,${imagePart.inlineData.data}`;

  return {
    imageUrl,
    provider: 'gemini',
    model,
    seed: options.seed,
  };
}

/**
 * Main function to generate images with multi-provider support.
 * fal, OpenAI, and Gemini are routed through AI Gateway.
 * Qwen goes direct to DashScope (not in AI Gateway).
 *
 * @param gatewayBaseUrls - Pre-resolved AI Gateway base URLs per provider.
 *   Obtained from env.AI.gateway(id).getUrl(provider) in route handlers.
 */
export async function generateImageResponse(
  options: ImageGenerationOptions,
  gatewayBaseUrls?: { fal?: string; openai?: string; gemini?: string },
): Promise<ImageGenerationResult> {
  switch (options.provider || 'qwen') {
    case 'qwen':
      return qwenImageGenerate(options);
    case 'fal': {
      if (!gatewayBaseUrls?.fal) throw new Error('AI Gateway base URL for fal is required');
      return falImageGenerate(options, gatewayBaseUrls.fal);
    }
    case 'openai': {
      if (!gatewayBaseUrls?.openai) throw new Error('AI Gateway base URL for openai is required');
      return openaiImageGenerate(options, gatewayBaseUrls.openai);
    }
    case 'gemini': {
      if (!gatewayBaseUrls?.gemini) throw new Error('AI Gateway base URL for gemini is required');
      return geminiImageGenerate(options, gatewayBaseUrls.gemini);
    }
    default:
      throw new Error(`Unsupported image provider: ${options.provider}`);
  }
}

/**
 * Calculate credit consumption for image generation.
 * Uses config.credits.fixedConsumption.aiImage for pricing.
 */
export function calculateImageCreditCost(options: {
  provider: ImageProviderName;
  model?: string;
}): number {
  const { model } = options;
  const aiImageConfig = config.credits.fixedConsumption.aiImage;

  if (typeof aiImageConfig === 'number') {
    return aiImageConfig;
  }

  if (model && aiImageConfig.models && model in aiImageConfig.models) {
    return aiImageConfig.models[model];
  }

  return aiImageConfig.default;
}
