/**
 * [INPUT]: 无外部运行时依赖，承载浏览器表单、服务端探针和评分层共享的数据形状
 * [OUTPUT]: 对外提供 VerificationInput、ProbeObservation、含脱敏测试端点的 VerificationResult 等领域类型
 * [POS]: benchmark 的稳定契约层，隔离 UI、网络访问与统计计算之间的依赖方向
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

export type VerificationVerdict = 'consistent' | 'inconclusive' | 'mismatch'

export interface VerificationInput {
  endpoint: string
  apiKey: string
  claimedModel: string
  endpointModelId?: string
}

export interface ProbeObservation {
  probeId: string
  label: string
  raw: string
  normalized: string
  latencyMs: number
}

export interface CandidateMatch {
  model: string
  score: number
}

export interface VerificationResult {
  verdict: VerificationVerdict
  consistencyScore: number
  testedEndpoint: string
  claimedModel: string
  resolvedReferenceModel: string | null
  reportedModel: string | null
  claimedRank: number | null
  completedProbes: number
  totalProbes: number
  durationMs: number
  topMatches: CandidateMatch[]
  observations: ProbeObservation[]
  limitations: string[]
}
