/**
 * [INPUT]: 依赖 ShareResultActions 的纯文本序列化函数与 VerificationResult 契约
 * [OUTPUT]: 锁定分享摘要只包含公开结论字段，不泄露探针原文
 * [POS]: verification 分享边界的回归测试，防止传播功能扩大敏感结果面
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import { describe, expect, it } from 'vitest'
import type { VerificationResult } from '../../lib/benchmark/types'
import { buildShareText } from './share-result-actions'

const result: VerificationResult = {
  verdict: 'consistent',
  consistencyScore: 94,
  testedEndpoint: 'https://api.example.com/v1/chat/completions',
  claimedModel: 'openai/gpt-4.1',
  resolvedReferenceModel: 'openai/gpt-4.1',
  reportedModel: 'private-provider-alias',
  claimedRank: 1,
  completedProbes: 12,
  totalProbes: 12,
  durationMs: 3400,
  topMatches: [{ model: 'openai/gpt-4.1', score: 94 }],
  observations: [
    {
      probeId: 'probe-1',
      label: 'Probe one',
      raw: 'sensitive raw response',
      normalized: 'normalized response',
      latencyMs: 120,
    },
  ],
  limitations: ['Experimental evidence only.'],
}

describe('buildShareText', () => {
  it('includes the verdict and public score facts', () => {
    const text = buildShareText(result, 'Behavior is consistent')

    expect(text).toContain('Behavior is consistent')
    expect(text).toContain('94/100 consistency')
    expect(text).toContain('Claimed: openai/gpt-4.1')
    expect(text).toContain('12/12 probes completed')
    expect(text).toContain(
      'Tested endpoint: https://api.example.com/v1/chat/completions',
    )
  })

  it('excludes raw observations and upstream aliases', () => {
    const text = buildShareText(result, 'Behavior is consistent')

    expect(text).not.toContain('sensitive raw response')
    expect(text).not.toContain('private-provider-alias')
  })
})
