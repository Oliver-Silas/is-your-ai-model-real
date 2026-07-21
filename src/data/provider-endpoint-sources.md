# Provider Endpoint Sources

Verified 2026-07-21. The runtime keeps this matrix as conservative URL-completion rules; any full custom HTTPS endpoint remains untouched.

| Provider          | Accepted input or completed endpoint                                                    | Authentication / protocol         | Primary source                                                                 |
| ----------------- | --------------------------------------------------------------------------------------- | --------------------------------- | ------------------------------------------------------------------------------ |
| APIMart           | `https://apimart.ai` or `https://api.apimart.ai/v1` -> `/v1/chat/completions`           | Bearer, wrapped OpenAI-compatible | https://docs.apimart.ai/en/quickstart                                          |
| EvoLink           | `https://direct.evolink.ai/v1` -> `/v1/chat/completions`                                | Bearer, OpenAI Chat Completions   | https://evolink.ai/docs/en/quickstart                                          |
| OpenAI            | `https://api.openai.com/v1` -> `/v1/chat/completions`                                   | Bearer, OpenAI Chat Completions   | https://platform.openai.com/docs/api-reference/chat                            |
| OpenRouter        | `https://openrouter.ai/api/v1` -> `/api/v1/chat/completions`                            | Bearer, OpenAI-compatible         | https://openrouter.ai/docs/quickstart                                          |
| KIE API           | `https://api.kie.ai` -> model-specific Chat, Messages, or Responses route               | Bearer, mixed text protocols      | https://docs.kie.ai/market/chat/gpt-5-2                                        |
| Groq              | `https://api.groq.com/openai/v1` -> `/openai/v1/chat/completions`                       | Bearer, OpenAI-compatible         | https://console.groq.com/docs/api-reference                                    |
| Together AI       | `https://api.together.xyz/v1` -> `/v1/chat/completions`                                 | Bearer, OpenAI-compatible         | https://docs.together.ai/reference/chat-completions-1                          |
| Fireworks AI      | `https://api.fireworks.ai/inference/v1` -> `/inference/v1/chat/completions`             | Bearer, OpenAI-compatible         | https://docs.fireworks.ai/api-reference/post-chatcompletions                   |
| Perplexity        | `https://api.perplexity.ai` -> `/chat/completions`                                      | Bearer, OpenAI-compatible         | https://docs.perplexity.ai/api-reference/chat-completions-post                 |
| Mistral AI        | `https://api.mistral.ai/v1` -> `/v1/chat/completions`                                   | Bearer, OpenAI-compatible         | https://docs.mistral.ai/api/endpoint/chat                                      |
| DeepSeek          | `https://api.deepseek.com` -> `/chat/completions`                                       | Bearer, OpenAI-compatible         | https://api-docs.deepseek.com/api/create-chat-completion                       |
| xAI               | `https://api.x.ai/v1` -> `/v1/chat/completions`                                         | Bearer, OpenAI-compatible         | https://docs.x.ai/developers/rest-api-reference/inference/chat                 |
| Moonshot AI       | `https://api.moonshot.ai/v1` -> `/v1/chat/completions`                                  | Bearer, OpenAI-compatible         | https://platform.moonshot.ai/docs/api/chat                                     |
| SiliconFlow       | `https://api.siliconflow.cn/v1` -> `/v1/chat/completions`                               | Bearer, OpenAI-compatible         | https://docs.siliconflow.cn/cn/api-reference/chat-completions/chat-completions |
| Alibaba DashScope | `https://dashscope.aliyuncs.com/compatible-mode/v1` -> `/chat/completions`              | Bearer, OpenAI-compatible         | https://help.aliyun.com/zh/model-studio/compatibility-of-openai-with-dashscope |
| BytePlus Ark      | `https://ark.cn-beijing.volces.com/api/v3` -> `/chat/completions`                       | Bearer, OpenAI-compatible         | https://www.volcengine.com/docs/82379/1494384                                  |
| Z.ai              | `https://open.bigmodel.cn/api/paas/v4` -> `/chat/completions`                           | Bearer, OpenAI-compatible         | https://docs.bigmodel.cn/cn/guide/develop/http/introduction                    |
| Anthropic         | `https://api.anthropic.com` -> `/v1/messages`                                           | `x-api-key`, Anthropic Messages   | https://platform.claude.com/docs/en/get-started                                |
| Google AI Studio  | `https://generativelanguage.googleapis.com/v1beta` -> `/models/{model}:generateContent` | `x-goog-api-key`, GenerateContent | https://ai.google.dev/api/generate-content                                     |
| Cohere            | `https://api.cohere.com/v2` -> `/v2/chat`                                               | Bearer, Cohere Chat v2            | https://docs.cohere.com/v2/docs/chat-api                                       |
| Azure OpenAI      | Full deployment URL is required                                                         | `api-key`, Azure Chat Completions | https://learn.microsoft.com/en-us/azure/foundry/openai/reference               |

AWS Bedrock is intentionally rejected because a single pasted API key cannot satisfy AWS Signature Version 4 authentication.
