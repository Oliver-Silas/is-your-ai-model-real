/**
 * [INPUT]: 依赖 benchmark 探针与评分、Provider URL 解析和协议适配，接收一次性端点凭据
 * [OUTPUT]: 对外提供 verifyModelEndpoint，在公共 HTTPS 边界内执行十二次跨 Provider 限时请求并返回脱敏实际端点
 * [POS]: server 的评测编排器，把凭据生命周期、SSRF 边界、并发探针和纯评分内核串联起来
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import { normalizeProbeOutput } from '../lib/benchmark/normalize'
import { PROBES } from '../lib/benchmark/probes'
import { scoreFingerprint } from '../lib/benchmark/score'
import {
  resolveProviderEndpoint,
  shareableEndpoint,
} from '../lib/provider-endpoint'
import type {
  ProbeObservation,
  VerificationInput,
} from '../lib/benchmark/types'
import {
  buildProviderRequest,
  parseProviderResponse,
  providerErrorMessage,
} from './provider-adapter'

const BLOCKED_HOSTS = /(^localhost$|\.localhost$|\.local$|\.internal$)/i
const IP_LITERAL = /^(\d{1,3}\.){3}\d{1,3}$|^\[[0-9a-f:]+\]$/i
const RETRYABLE_STATUS = new Set([408, 429, 500, 502, 503, 504, 520, 522, 524])

function validateEndpoint(endpoint: string) {
  const url = new URL(endpoint)
  if (url.protocol !== 'https:') {
    throw new Error('Use a public HTTPS chat-completions endpoint.')
  }
  if (
    url.username ||
    url.password ||
    BLOCKED_HOSTS.test(url.hostname) ||
    IP_LITERAL.test(url.hostname)
  ) {
    throw new Error(
      'Private, local, IP-literal, or credentialed endpoints are not allowed.',
    )
  }
  if (url.hostname.endsWith('.amazonaws.com')) {
    throw new Error(
      'AWS Bedrock requires SigV4 credentials and cannot use a single API key.',
    )
  }
  if (
    url.hostname.endsWith('.openai.azure.com') &&
    !url.pathname.includes('/openai/deployments/')
  ) {
    throw new Error(
      'Azure OpenAI requires the full deployment chat-completions URL, including api-version.',
    )
  }
  return url.toString()
}

function requestModelId(input: VerificationInput, endpoint: string) {
  if (input.endpointModelId?.trim()) return input.endpointModelId.trim()
  if (new URL(endpoint).hostname.includes('openrouter.ai'))
    return input.claimedModel
  return input.claimedModel.split('/').at(-1) ?? input.claimedModel
}

async function runProbe(
  endpoint: ReturnType<typeof resolveProviderEndpoint>,
  apiKey: string,
  model: string,
  probe: (typeof PROBES)[number],
) {
  const startedAt = Date.now()
  const request = buildProviderRequest({
    endpoint,
    apiKey,
    model,
    prompt: probe.prompt,
  })
  const requestBody = JSON.stringify(request.body)
  let response: Response | undefined
  for (let attempt = 0; attempt < 2; attempt += 1) {
    response = await fetch(endpoint.url, {
      method: 'POST',
      headers: request.headers,
      body: requestBody,
      signal: AbortSignal.timeout(45_000),
    })
    if (response.ok || !RETRYABLE_STATUS.has(response.status)) break
    await response.body?.cancel()
    const retryAfter = Number(response.headers.get('Retry-After'))
    await new Promise((resolve) =>
      setTimeout(
        resolve,
        Number.isFinite(retryAfter) ? retryAfter * 1000 : 750,
      ),
    )
  }
  if (!response) throw new Error(`${endpoint.provider} did not respond.`)

  if (!response.ok) {
    const detail = await response.text()
    throw new Error(providerErrorMessage(endpoint, response.status, detail))
  }

  const payload: unknown = await response.json()
  const parsed = parseProviderResponse(endpoint, payload, model)
  if (!parsed.raw) {
    throw new Error(
      `${endpoint.provider} returned no final text. The model may need a larger reasoning budget or a text-compatible route.`,
    )
  }

  const observation: ProbeObservation = {
    probeId: probe.id,
    label: probe.label,
    raw: parsed.raw,
    normalized: normalizeProbeOutput(probe.task, parsed.raw),
    latencyMs: Date.now() - startedAt,
  }
  return { observation, reportedModel: parsed.reportedModel }
}

export async function verifyModelEndpoint(input: VerificationInput) {
  if (!input.apiKey.trim()) throw new Error('A temporary API key is required.')
  if (!input.claimedModel.trim())
    throw new Error('Choose the model being claimed.')

  const model = requestModelId(input, input.endpoint)
  const resolvedEndpoint = resolveProviderEndpoint(input.endpoint, model)
  const endpoint = {
    ...resolvedEndpoint,
    url: validateEndpoint(resolvedEndpoint.url),
  }
  const startedAt = Date.now()
  const observations: ProbeObservation[] = []
  let reportedModel: string | null = null

  for (let index = 0; index < PROBES.length; index += 3) {
    const batch = await Promise.all(
      PROBES.slice(index, index + 3).map((probe) =>
        runProbe(endpoint, input.apiKey, model, probe),
      ),
    )
    for (const result of batch) {
      observations.push(result.observation)
      reportedModel ??= result.reportedModel
    }
  }

  return scoreFingerprint({
    testedEndpoint: shareableEndpoint(endpoint.url),
    claimedModel: input.claimedModel,
    reportedModel,
    observations,
    durationMs: Date.now() - startedAt,
  })
}
