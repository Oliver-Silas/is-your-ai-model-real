/**
 * [INPUT]: 依赖 provider-adapter.ts、provider-endpoint.ts 与 Vitest
 * [OUTPUT]: 验证各协议鉴权、请求体、推理预算与响应文本提取
 * [POS]: server 的 Provider 协议回归保护，不进行真实外部网络调用
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import { describe, expect, it } from 'vitest'
import { resolveProviderEndpoint } from '../lib/provider-endpoint'
import { buildProviderRequest, parseProviderResponse } from './provider-adapter'

describe('provider adapter', () => {
  it('uses a larger budget and disables optional thinking for GLM probes', () => {
    const endpoint = resolveProviderEndpoint(
      'https://direct.evolink.ai/v1',
      'glm-5.2',
    )
    const request = buildProviderRequest({
      endpoint,
      apiKey: 'secret',
      model: 'glm-5.2',
      prompt: 'Pick one.',
    })
    expect(request.body).toMatchObject({
      model: 'glm-5.2',
      max_tokens: 128,
      thinking: { type: 'disabled' },
    })
    expect(request.headers.Authorization).toBe('Bearer secret')
  })

  it('builds native Anthropic and Google requests', () => {
    const anthropic = buildProviderRequest({
      endpoint: resolveProviderEndpoint(
        'https://api.anthropic.com',
        'claude-sonnet-5',
      ),
      apiKey: 'secret',
      model: 'claude-sonnet-5',
      prompt: 'Pick one.',
    })
    expect(anthropic.headers).toMatchObject({
      'x-api-key': 'secret',
      'anthropic-version': '2023-06-01',
    })

    const google = buildProviderRequest({
      endpoint: resolveProviderEndpoint(
        'https://generativelanguage.googleapis.com/v1beta',
        'gemini-2.5-flash',
      ),
      apiKey: 'secret',
      model: 'gemini-2.5-flash',
      prompt: 'Pick one.',
    })
    expect(google.body).toMatchObject({
      generationConfig: { maxOutputTokens: 128 },
    })
  })

  it('parses OpenAI, Responses, Anthropic, Google, and Cohere shapes', () => {
    const openai = resolveProviderEndpoint(
      'https://api.evolink.ai/v1',
      'glm-5.2',
    )
    expect(
      parseProviderResponse(
        openai,
        { choices: [{ message: { content: '7' } }], model: 'glm-5.2' },
        'glm-5.2',
      ),
    ).toEqual({ raw: '7', reportedModel: 'glm-5.2' })

    expect(
      parseProviderResponse(
        resolveProviderEndpoint('https://api.apimart.ai/v1', 'gpt-4o'),
        {
          code: 200,
          data: {
            choices: [{ message: { content: 'wrapped response' } }],
            model: 'gpt-4o',
          },
        },
        'gpt-4o',
      ),
    ).toEqual({ raw: 'wrapped response', reportedModel: 'gpt-4o' })

    const anthropic = resolveProviderEndpoint(
      'https://api.anthropic.com',
      'claude-sonnet-5',
    )
    expect(
      parseProviderResponse(
        anthropic,
        { content: [{ type: 'text', text: 'Q' }] },
        'claude-sonnet-5',
      ).raw,
    ).toBe('Q')

    const google = resolveProviderEndpoint(
      'https://generativelanguage.googleapis.com/v1beta',
      'gemini-2.5-flash',
    )
    expect(
      parseProviderResponse(
        google,
        { candidates: [{ content: { parts: [{ text: 'heads' }] } }] },
        'gemini-2.5-flash',
      ).raw,
    ).toBe('heads')

    const cohere = resolveProviderEndpoint(
      'https://api.cohere.com',
      'command-a',
    )
    expect(
      parseProviderResponse(
        cohere,
        { message: { content: [{ type: 'text', text: 'Tokyo' }] } },
        'command-a',
      ).raw,
    ).toBe('Tokyo')

    expect(
      parseProviderResponse(
        resolveProviderEndpoint('https://api.kie.ai', 'gpt-5-4'),
        {
          model: 'gpt-5-4',
          output: [
            { type: 'reasoning', content: [] },
            {
              type: 'message',
              content: [{ type: 'output_text', text: 'responses' }],
            },
          ],
        },
        'gpt-5-4',
      ),
    ).toEqual({ raw: 'responses', reportedModel: 'gpt-5-4' })
  })

  it('builds an OpenAI Responses request for KIE response models', () => {
    const request = buildProviderRequest({
      endpoint: resolveProviderEndpoint('https://api.kie.ai', 'gpt-5-4'),
      apiKey: 'secret',
      model: 'gpt-5-4',
      prompt: 'Return one word.',
    })
    expect(request.body).toMatchObject({
      model: 'gpt-5-4',
      input: [
        {
          role: 'user',
          content: [{ type: 'input_text', text: 'Return one word.' }],
        },
      ],
      stream: false,
    })
  })
})
