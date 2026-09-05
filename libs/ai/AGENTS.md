# AGENTS.md

## Overview

AI integration library for the Cloudflare Workers app. **All chat traffic routes through Cloudflare AI Gateway** via the `env.AI` binding (using `workers-ai-provider`). Image and video generation use native HTTP calls — routed through AI Gateway where the provider is supported.

## Architecture

```
libs/ai/
├── providers.ts    # createGatewayChatProvider, resolveGatewayModelId, getGatewayId
├── utils.ts        # streamResponse / streamResponseWithUsage (chat streaming + usage)
├── image.ts        # Image generation (native HTTP per provider)
├── video.ts        # Video generation (native HTTP, fal queue API)
├── config.ts       # Provider → env var mapping (getApiKey, getBaseUrl, hasCapability)
└── types.ts        # Provider names, configs, WorkersAIBinding
```

### Chat (AI Gateway)

- Providers: `workers-ai` (`@cf/...` models), `openai`, `deepseek` (`provider/model` IDs)
- `createGatewayChatProvider(aiBinding)` wraps `createWorkersAI({ binding, gateway })`
- Third-party API keys live in the **AI Gateway dashboard** (Stored Keys / BYOK), not in env vars
- Gateway ID: `AI_GATEWAY_ID` env var, default `'default'` (via `getGatewayId()`)
- Route handlers must pass the binding: `getAIBinding()` from `@/lib/with-request-db`

### Image (`image.ts`)

- `qwen`: direct HTTP to DashScope (not supported by AI Gateway)
- `fal` / `openai` / `gemini`: native HTTP via AI Gateway base URL — routes call `getGatewayBaseUrl(provider)` and pass `gatewayBaseUrls` into `generateImageResponse(options, gatewayBaseUrls)`

### Video (`video.ts`)

- `fal`: queue API (submit → poll status → fetch result), via Gateway with `x-fal-target-url`
- `volcengine` / `aliyun`: direct HTTP

## Configuration

- Models/providers: `config/ai.ts` (chat), `config/aiImage.ts`, `config/aiVideo.ts`
- Credit costs: `config/credits.ts`
- Local env: `apps/tanstack-app/.dev.vars` (image/video provider keys, `AI_GATEWAY_ID`)
- Required binding: `"ai": { "binding": "AI" }` in `apps/tanstack-app/wrangler.jsonc`

## Conventions

- Route handlers are thin adapters; logic stays in `libs/ai/*`
- Credit-consuming flows: charge before execution, refund on failure (see route handlers)
- No new `@ai-sdk/*` provider packages — chat goes through the gateway, image/video use native HTTP
- Default provider/model resolution uses `aiConfig.defaultProvider` / `aiConfig.defaultModels` — never hardcode a model fallback

## Testing

- E2E: `tests/e2e/specs/ai-chat.spec.ts` (selects a free Workers AI model, no third-party key needed), `ai-image-generate.spec.ts` (Qwen direct HTTP), `ai-features.spec.ts` (page loads)
- Run: `pnpm test:e2e -- --grep "AI"`
