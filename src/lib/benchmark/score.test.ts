/**
 * [INPUT]: 依赖 score.ts、probes.ts、公开 fingerprints.json 与 Vitest
 * [OUTPUT]: 验证评分报告可解析已知参考模型，并对未知声明保持 inconclusive
 * [POS]: benchmark 的统计契约测试，不锁死易随数据变化的具体候选顺序
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import { describe, expect, it } from 'vitest'
import fingerprints from '../../data/fingerprints.json'
import { PROBES } from './probes'
import { scoreFingerprint } from './score'

const knownModel = 'openai/gpt-4.1'
const knownCells =
  fingerprints.models[knownModel as keyof typeof fingerprints.models]
const observations = PROBES.map((probe) => {
  const cell = knownCells[probe.id as keyof typeof knownCells]
  const normalized = Object.entries(cell.dist).sort((a, b) => b[1] - a[1])[0][0]
  return {
    probeId: probe.id,
    label: probe.label,
    raw: normalized,
    normalized,
    latencyMs: 10,
  }
})

describe('scoreFingerprint', () => {
  it('produces an inspectable report for a known reference model', () => {
    const report = scoreFingerprint({
      testedEndpoint: 'https://api.openai.com/v1/chat/completions',
      claimedModel: knownModel,
      reportedModel: 'gpt-4.1',
      observations,
      durationMs: 120,
    })

    expect(report.resolvedReferenceModel).toBe(knownModel)
    expect(report.claimedRank).not.toBeNull()
    expect(report.topMatches).toHaveLength(5)
    expect(report.completedProbes).toBe(12)
    expect(report.testedEndpoint).toBe(
      'https://api.openai.com/v1/chat/completions',
    )
  })

  it('does not manufacture certainty for an unknown model', () => {
    const report = scoreFingerprint({
      testedEndpoint: 'https://gateway.example.com/v1/chat/completions',
      claimedModel: 'vendor/unknown-model',
      reportedModel: null,
      observations,
      durationMs: 120,
    })

    expect(report.verdict).toBe('inconclusive')
    expect(report.resolvedReferenceModel).toBeNull()
  })
})
