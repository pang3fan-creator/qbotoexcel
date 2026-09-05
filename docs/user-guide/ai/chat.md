# AI 对话配置

TinyShip 集成了强大的 AI 对话功能，所有对话流量通过 **Cloudflare AI Gateway** 转发（基于 Vercel AI SDK + Workers AI binding），支持 Cloudflare 原生模型和主流第三方提供商，让您轻松构建智能对话体验。

> 💡 **AI 快速配置：** 已安装 [Agent Skills](https://github.com/TinyshipCN/tinyship-skills) 的用户可以直接对 AI 说「帮我配置 AI 功能」，使用 `tinyship-ai` skill 交互式完成配置。

## 🔗 相关页面

| 页面 | 路径 | 说明 |
|------|------|------|
| AI 对话页 | `/ai` | AI 聊天界面 |

## 📑 目录

- [支持的 AI 提供商](#支持的-ai-提供商)
- [在 config/ai.ts 中配置](#在-configaits-中配置)
- [环境变量配置](#环境变量配置)
- [获取 API 密钥](#获取-api-密钥)
- [AI 页面功能](#ai-页面功能)

## 支持的 AI 提供商

所有对话流量通过 **Cloudflare AI Gateway**（`env.AI` binding）转发，支持以下提供商：

| 提供商 | 模型 | 说明 | 推荐场景 |
|--------|------|------|----------|
| **Workers AI** | @cf/qwen/qwen3-30b-a3b-fp8, @cf/qwen/qwq-32b, @cf/meta/llama-3.3-70b-instruct-fp8-fast 等 | Cloudflare 原生模型，有免费额度，无需第三方密钥 | 快速上线、低成本 |
| **OpenAI**（经 Gateway） | gpt-5, gpt-5-mini | 性能强大，生态完善 | 复杂推理、英文对话 |
| **DeepSeek**（经 Gateway） | deepseek-chat, deepseek-coder | 编程能力强，成本低 | 代码辅助、技术支持 |

第三方提供商的 API Key 在 **Cloudflare AI Gateway 控制台**配置（Stored Keys / BYOK），或直接使用 Gateway 统一计费，不需要在本地环境变量中保存。

## 在 config/ai.ts 中配置

```typescript
// config/ai.ts
export const aiConfig = {
  defaultProvider: 'openai' as const,      // 默认 AI 提供商: 'openai' | 'deepseek' | 'workers-ai'

  defaultModels: {                         // 每个提供商的默认模型
    openai: 'gpt-5',
    deepseek: 'deepseek-chat',
    'workers-ai': '@cf/qwen/qwen3-30b-a3b-fp8',
  },

  availableModels: {                       // 每个提供商的可用模型列表
    openai: ['gpt-5', 'gpt-5-mini'],
    deepseek: ['deepseek-chat', 'deepseek-coder'],
    'workers-ai': [
      '@cf/qwen/qwen3-30b-a3b-fp8',
      '@cf/qwen/qwq-32b',
      '@cf/qwen/qwen2.5-coder-32b-instruct',
      '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
    ],
  },
}
```

**配置选项说明**：
- `defaultProvider`: 应用启动时使用的默认 AI 提供商
- `defaultModels`: 每个提供商的默认模型，用户首次访问时使用
- `availableModels`: 在模型选择器中显示的所有可用模型列表

## 环境变量配置

前提：`wrangler.jsonc` 中已配置 AI binding（`"ai": { "binding": "AI" }`），并在 Cloudflare 控制台创建了 AI Gateway。

在 `apps/tanstack-app/.dev.vars` 中添加（可选）：

```env
# AI Gateway ID（可选，默认为 "default"）
AI_GATEWAY_ID="your-gateway-id"
```

**配置建议**：
- 使用 Workers AI 模型无需任何 API 密钥，开箱即用（免费额度）
- 使用 OpenAI / DeepSeek 模型时，在 AI Gateway 控制台配置对应提供商的密钥（BYOK），或开启统一计费
- 图像生成（Qwen / fal / OpenAI / Gemini）的密钥仍需配置在 `.dev.vars` 中，见[图像生成配置](./image.md)

## 获取 API 密钥

### 1. Workers AI（无需密钥）

1. 确保 `wrangler.jsonc` 配置了 AI binding
2. 本地开发需要登录 Cloudflare 账号（`wrangler login` 或配置 `CLOUDFLARE_API_TOKEN`）
3. 模型选择器中选择 `@cf/` 开头的模型即可

### 2. DeepSeek / OpenAI（经 AI Gateway）

1. 在 [DeepSeek 平台](https://platform.deepseek.com/) 或 [OpenAI 平台](https://platform.openai.com/) 创建 API Key
2. 打开 Cloudflare 控制台 → AI Gateway → 你的网关 → **Stored Keys**（或 Provider Keys）
3. 将密钥添加到对应提供商，对话请求会自动携带

**优势**: 密钥集中托管在 Cloudflare，不进入代码库；同时获得 Gateway 的缓存、限流和分析能力

## AI 页面功能

TinyShip 提供了一个 AI 对话页面示例 (`/ai`)，这是一个**大模型对话的简单实现**，采用**可扩展设计**。该示例使用了最新的技术栈 **AI SDK v5 / AI Elements / StreamDown** 实现非常丝滑的聊天效果。

**核心特性**：

- ✨ **实时流式响应**: 基于 Vercel AI SDK v5 的流式对话，打字机效果流畅
- 🎨 **Markdown 渲染**: 支持代码高亮、表格、列表等格式，代码块一键复制
- 🔄 **模型切换**: 用户可在界面中实时切换不同的 AI 模型和提供商
- 💾 **会话管理**: 支持新建对话、重新生成回复等操作
- 🔐 **订阅保护**: 可选择性地限制只有付费用户才能使用 AI 功能
- 📱 **响应式设计**: 完美适配移动端和桌面端，支持自动滚动

**扩展能力**：

此页面只是一个**基础示例**，展示了如何集成 AI 对话功能。您可以基于当前的技术架构，按需扩展为更复杂的功能，例如：

- 🎯 **多轮对话上下文管理**: 实现长期记忆和上下文理解
- 🛠️ **工具调用集成**: 连接外部 API 和数据库，让 AI 执行实际操作
- 📁 **文件上传与分析**: 支持图片、PDF 等文件的 AI 分析
- 👥 **多用户会话隔离**: 为每个用户维护独立的对话历史
- 📊 **对话数据分析**: 记录和分析用户与 AI 的交互数据
- 🎨 **个性化助手**: 根据用户偏好定制 AI 行为和回复风格

**使用建议**：

- AI 对话功能会消耗 API 配额，请合理控制使用
- 建议在生产环境启用订阅保护，避免滥用
- 可以通过修改 `config.ts` 来添加或移除可用的模型
- 参考 `libs/ai` 库的文档了解更多高级功能

---

相关文档：
- [AI 图片生成配置](./image.md)
- [积分系统配置](../credits.md) - 配置 AI 积分消耗
