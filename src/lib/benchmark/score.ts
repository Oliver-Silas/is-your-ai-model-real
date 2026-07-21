/**
 * [INPUT]: 依赖 data/fingerprints.json 的公开概率分布与 benchmark/types 的端点观测
 * [OUTPUT]: 对外提供 scoreFingerprint，生成含脱敏测试端点、候选排名、相对一致度和保守 verdict 的报告
 * [POS]: benchmark 的纯统计内核，不访问网络、不接触 API Key，可独立测试与替换
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import fingerprints from '../../data/fingerprints.json'
import type { ProbeObservation, VerificationResult } from './types'

interface ReferenceCell {
  dist: Record<string, number>
  validityRate: number
}

const referenceModels = fingerprints.models as Record<
  string,
  Partial<Record<string, ReferenceCell>>
>

function resolveReferenceModel(claimedModel: string) {
  const normalized = claimedModel.trim().toLowerCase()
  const exact = Object.keys(referenceModels).find(
    (model) => model.toLowerCase() === normalized,
  )
  if (exact) return exact

  const suffixMatches = Object.keys(referenceModels).filter(
    (model) => model.split('/').at(-1)?.toLowerCase() === normalized,
  )
  return suffixMatches.length === 1 ? suffixMatches[0] : null
}

function modelLoss(
  cells: Partial<Record<string, ReferenceCell>>,
  observations: ProbeObservation[],
) {
  const losses = observations.flatMap((observation) => {
    const cell = cells[observation.probeId]
    if (!cell) return []
    const probability = cell.dist[observation.normalized] ?? 0.002
    return -Math.log(Math.max(probability, 0.002))
  })
  return losses.length
    ? losses.reduce((sum, loss) => sum + loss, 0) / losses.length
    : Number.POSITIVE_INFINITY
}

export function scoreFingerprint(args: {
  testedEndpoint: string
  claimedModel: string
  reportedModel: string | null
  observations: ProbeObservation[]
  durationMs: number
}): VerificationResult {
  const ranked = Object.entries(referenceModels)
    .map(([model, cells]) => ({
      model,
      loss: modelLoss(cells, args.observations),
    }))
    .filter((candidate) => Number.isFinite(candidate.loss))
    .sort((a, b) => a.loss - b.loss)

  const resolvedReferenceModel = resolveReferenceModel(args.claimedModel)
  const claimedIndex = resolvedReferenceModel
    ? ranked.findIndex(
        (candidate) => candidate.model === resolvedReferenceModel,
      )
    : -1
  const bestLoss = ranked[0]?.loss ?? 0
  const claimedLoss = claimedIndex >= 0 ? ranked[claimedIndex].loss : null
  const gap =
    claimedLoss === null ? Number.POSITIVE_INFINITY : claimedLoss - bestLoss
  const consistencyScore = Number.isFinite(gap)
    ? Math.round(100 * Math.exp(-Math.max(0, gap) / 1.75))
    : 0

  let verdict: VerificationResult['verdict'] = 'mismatch'
  if (args.observations.length < 8 || claimedIndex < 0) {
    verdict = 'inconclusive'
  } else if (claimedIndex < 5 && consistencyScore >= 72) {
    verdict = 'consistent'
  } else if (claimedIndex < 24 && consistencyScore >= 42) {
    verdict = 'inconclusive'
  }

  return {
    verdict,
    consistencyScore,
    testedEndpoint: args.testedEndpoint,
    claimedModel: args.claimedModel,
    resolvedReferenceModel,
    reportedModel: args.reportedModel,
    claimedRank: claimedIndex >= 0 ? claimedIndex + 1 : null,
    completedProbes: args.observations.length,
    totalProbes: 12,
    durationMs: args.durationMs,
    topMatches: ranked.slice(0, 5).map((candidate) => ({
      model: candidate.model,
      score: Math.round(100 * Math.exp(-(candidate.loss - bestLoss) / 1.75)),
    })),
    observations: args.observations,
    limitations: [
      'This is behavioral evidence, not cryptographic proof of model identity.',
      'The published artifact does not include the original prompt text; these probes reproduce its task definitions rather than the exact research prompts.',
      'Provider routing, quantization, fine-tuning, and sampling controls can change a model fingerprint.',
    ],
  }
}
