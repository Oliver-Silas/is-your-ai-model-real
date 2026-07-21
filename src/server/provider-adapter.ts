/**
 * [INPUT]: 依赖 lib/provider-endpoint 的协议判定，接收临时凭据、模型 ID 与单条探针
 * [OUTPUT]: 对外提供 buildProviderRequest、parseProviderResponse 与可读 Provider 错误
 * [POS]: server 的协议翻译层，把 OpenAI、Anthropic、Google、Cohere 与 Azure 差异隔离在网络边界
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import type { ProviderEndpoint } from '../lib/provider-endpoint'

interface ProviderRequestInput {
  endpoint: ProviderEndpoint
  apiKey: string
  model: string
  prompt: string
}

interface ProviderResponse {
  raw: string
  reportedModel: string | null
}

interface ProviderRequest {
  headers: Record<string, string>
  body: Record<string, unknown>
}

const REASONING_MODEL =
  /^(deepseek-(?:reasoner|v4)|gemini-|glm-|kimi-|MiniMax-M3|evolink\/auto)/i
const DISABLE_THINKING_MODEL = /^(deepseek-(?:reasoner|v4)|glm-|MiniMax-M3)/i

export function buildProviderRequest({
  endpoint,
  apiKey,
  model,
  prompt,
}: ProviderRequestInput): ProviderRequest {
  const maxTokens = REASONING_MODEL.test(model) ? 128 : 16

  if (endpoint.protocol === 'anthropic-messages') {
    return {
      headers:
        endpoint.auth === 'anthropic-key'
          ? {
              'x-api-key': apiKey,
              'anthropic-version': '2023-06-01',
              'Content-Type': 'application/json',
            }
          : {
              Authorization: `Bearer ${apiKey}`,
              'Content-Type': 'application/json',
            },
      body: {
        model,
        messages: [{ role: 'user', content: prompt }],
        temperature: 1,
        max_tokens: maxTokens,
      },
    }
  }

  if (endpoint.protocol === 'google-generate-content') {
    return {
      headers: {
        'x-goog-api-key': apiKey,
        'Content-Type': 'application/json',
      },
      body: {
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { temperature: 1, maxOutputTokens: maxTokens },
      },
    }
  }

  if (endpoint.protocol === 'cohere-chat') {
    return {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: {
        model,
        messages: [{ role: 'user', content: prompt }],
        temperature: 1,
        max_tokens: maxTokens,
      },
    }
  }

  if (endpoint.protocol === 'openai-responses') {
    return {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: {
        model,
        input: [
          {
            role: 'user',
            content: [{ type: 'input_text', text: prompt }],
          },
        ],
        max_output_tokens: maxTokens,
        stream: false,
      },
    }
  }

  const body: Record<string, unknown> = {
    model,
    messages: [{ role: 'user', content: prompt }],
    temperature: 1,
    max_tokens: maxTokens,
    stream: false,
  }
  if (endpoint.auth === 'azure-key') delete body.model
  if (DISABLE_THINKING_MODEL.test(model)) {
    body.thinking = { type: 'disabled' }
  }
  return {
    headers: {
      [endpoint.auth === 'azure-key' ? 'api-key' : 'Authorization']:
        endpoint.auth === 'azure-key' ? apiKey : `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body,
  }
}

export function parseProviderResponse(
  endpoint: ProviderEndpoint,
  payload: unknown,
  requestedModel: string,
): ProviderResponse {
  const envelope = payload as { data?: unknown }
  const responsePayload =
    envelope.data &&
    typeof envelope.data === 'object' &&
    !Array.isArray(envelope.data)
      ? envelope.data
      : payload
  const data = responsePayload as {
    model?: string
    choices?: Array<{
      message?: { content?: string; reasoning_content?: string }
    }>
    content?: Array<{ type?: string; text?: string }>
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string }> }
    }>
    message?: { content?: Array<{ type?: string; text?: string }> }
    output?: Array<{
      type?: string
      content?: Array<{ type?: string; text?: string }>
    }>
  }

  if (endpoint.protocol === 'anthropic-messages') {
    const raw = data.content
      ?.filter((part) => part.type === 'text')
      .map((part) => part.text ?? '')
      .join('')
      .trim()
    return { raw: raw ?? '', reportedModel: data.model ?? requestedModel }
  }

  if (endpoint.protocol === 'google-generate-content') {
    const raw = data.candidates?.[0]?.content?.parts
      ?.map((part) => part.text ?? '')
      .join('')
      .trim()
    return { raw: raw ?? '', reportedModel: requestedModel }
  }

  if (endpoint.protocol === 'cohere-chat') {
    const raw = data.message?.content
      ?.filter((part) => part.type === 'text')
      .map((part) => part.text ?? '')
      .join('')
      .trim()
    return { raw: raw ?? '', reportedModel: data.model ?? requestedModel }
  }

  if (endpoint.protocol === 'openai-responses') {
    const outputText = data.output
      ?.filter((item) => item.type === 'message')
      .flatMap((item) => item.content ?? [])
      .filter((part) => part.type === 'output_text')
      .map((part) => part.text ?? '')
      .join('')
      .trim()
    const message = data.choices?.[0]?.message
    const raw = outputText || message?.content || message?.reasoning_content
    return {
      raw: raw?.trim() ?? '',
      reportedModel: data.model ?? requestedModel,
    }
  }

  const message = data.choices?.[0]?.message
  return {
    raw: (message?.content || message?.reasoning_content || '').trim(),
    reportedModel: data.model ?? null,
  }
}

export function providerErrorMessage(
  endpoint: ProviderEndpoint,
  status: number,
  detail: string,
) {
  const compactDetail = detail.slice(0, 240)
  if (status === 401 || status === 403) {
    return `${endpoint.provider} rejected the API key or model permission (${status}).`
  }
  if (status === 402) {
    return `${endpoint.provider} reports insufficient credits or quota (402).`
  }
  if (status === 404 && !endpoint.url.includes('/chat/completions')) {
    return `${endpoint.provider} did not recognize this route. Enter its API base URL or full text-generation endpoint.`
  }
  if (status === 429) {
    return `${endpoint.provider} rate limit reached (429). Wait briefly and retry.`
  }
  return `${endpoint.provider} returned ${status}: ${compactDetail || 'No error detail.'}`
}
