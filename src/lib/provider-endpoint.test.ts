/**
 * [INPUT]: 依赖 provider-endpoint.ts 的纯 URL 解析规则与 Vitest
 * [OUTPUT]: 验证常见 Provider 基址补全、原生协议识别与自定义完整路径保留
 * [POS]: lib 的 Provider 兼容回归保护，防止请求再次误发到 API 根路径
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import { describe, expect, it } from 'vitest'
import { resolveProviderEndpoint, shareableEndpoint } from './provider-endpoint'

describe('resolveProviderEndpoint', () => {
  it('removes query parameters and fragments from shared endpoints', () => {
    expect(
      shareableEndpoint(
        'https://gateway.example.com/v1/chat/completions?api-key=secret#debug',
      ),
    ).toBe('https://gateway.example.com/v1/chat/completions')
  })

  it('completes EvoLink and generic v1 base URLs', () => {
    expect(
      resolveProviderEndpoint('https://api.evolink.ai/v1', 'glm-5.2'),
    ).toMatchObject({
      url: 'https://api.evolink.ai/v1/chat/completions',
      provider: 'EvoLink',
      wasCompleted: true,
    })
    expect(
      resolveProviderEndpoint('https://gateway.example.com/v1/', 'model'),
    ).toMatchObject({
      url: 'https://gateway.example.com/v1/chat/completions',
      wasCompleted: true,
    })
  })

  it('uses provider-specific paths for known root URLs', () => {
    expect(
      resolveProviderEndpoint('https://openrouter.ai', 'openai/gpt-5.2').url,
    ).toBe('https://openrouter.ai/api/v1/chat/completions')
    expect(resolveProviderEndpoint('https://api.groq.com', 'llama').url).toBe(
      'https://api.groq.com/openai/v1/chat/completions',
    )
  })

  it('normalizes APIMart website and API base URLs', () => {
    expect(
      resolveProviderEndpoint('https://apimart.ai/', 'gpt-4o'),
    ).toMatchObject({
      url: 'https://api.apimart.ai/v1/chat/completions',
      provider: 'APIMart',
      wasCompleted: true,
    })
    expect(
      resolveProviderEndpoint('https://api.apimart.ai/v1', 'gpt-4o'),
    ).toMatchObject({
      url: 'https://api.apimart.ai/v1/chat/completions',
      provider: 'APIMart',
      wasCompleted: true,
    })
  })

  it('recognizes native Anthropic, Google, Cohere, and Azure endpoints', () => {
    expect(
      resolveProviderEndpoint('https://api.anthropic.com', 'claude-sonnet-5'),
    ).toMatchObject({
      protocol: 'anthropic-messages',
      auth: 'anthropic-key',
      url: 'https://api.anthropic.com/v1/messages',
    })
    expect(
      resolveProviderEndpoint(
        'https://generativelanguage.googleapis.com/v1beta',
        'gemini-2.5-flash',
      ),
    ).toMatchObject({
      protocol: 'google-generate-content',
      url: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',
    })
    expect(
      resolveProviderEndpoint('https://api.cohere.com/v2', 'command-a'),
    ).toMatchObject({
      protocol: 'cohere-chat',
      url: 'https://api.cohere.com/v2/chat',
    })
    expect(
      resolveProviderEndpoint(
        'https://example.openai.azure.com/openai/deployments/prod/chat/completions?api-version=2025-04-01-preview',
        'prod',
      ).auth,
    ).toBe('azure-key')
  })

  it('preserves an explicit custom endpoint', () => {
    const endpoint = 'https://gateway.example.com/custom/chat'
    expect(resolveProviderEndpoint(endpoint, 'model')).toMatchObject({
      url: endpoint,
      provider: 'OpenAI-compatible',
      wasCompleted: false,
    })
  })

  it('completes KIE model-specific chat, Messages, and Responses routes', () => {
    expect(
      resolveProviderEndpoint('https://api.kie.ai', 'gpt-5-2'),
    ).toMatchObject({
      url: 'https://api.kie.ai/gpt-5-2/v1/chat/completions',
      protocol: 'openai-chat',
      provider: 'KIE API',
      wasCompleted: true,
    })
    expect(
      resolveProviderEndpoint('https://api.kie.ai', 'gpt-5-4'),
    ).toMatchObject({
      url: 'https://api.kie.ai/codex/v1/responses',
      protocol: 'openai-responses',
    })
    expect(
      resolveProviderEndpoint('https://api.kie.ai/claude', 'claude-sonnet-5'),
    ).toMatchObject({
      url: 'https://api.kie.ai/claude/v1/messages',
      protocol: 'anthropic-messages',
    })
  })
})
