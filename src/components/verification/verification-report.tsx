/**
 * [INPUT]: 依赖 benchmark/types 的 VerificationResult、ShareResultActions 与 lucide 状态图标
 * [OUTPUT]: 对外提供 VerificationReport 可解释结果与脱敏分享入口
 * [POS]: verification 的证据呈现层，将统计输出翻译为结论、排名、可传播摘要、原始观测和限制
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import { AlertTriangle, CheckCircle2, XCircle } from 'lucide-react'
import type { VerificationResult } from '../../lib/benchmark/types'
import { ShareResultActions } from './share-result-actions'

const verdictCopy = {
  consistent: {
    label: 'Behavior is consistent',
    body: 'The claimed model ranks close to the strongest reference match in this run.',
    Icon: CheckCircle2,
  },
  inconclusive: {
    label: 'Evidence is inconclusive',
    body: 'The run did not separate the claimed model clearly enough for a confident call.',
    Icon: AlertTriangle,
  },
  mismatch: {
    label: 'Behavior does not match',
    body: 'Other reference fingerprints fit these observations materially better than the claim.',
    Icon: XCircle,
  },
}

export function VerificationReport({ result }: { result: VerificationResult }) {
  const copy = result.resolvedReferenceModel
    ? verdictCopy[result.verdict]
    : {
        label: 'No direct fingerprint yet',
        body: 'This current model is listed for endpoint testing, but it is newer than the published reference set. The report can show nearby fingerprints, not verify this exact model.',
        Icon: AlertTriangle,
      }
  const VerdictIcon = copy.Icon

  return (
    <section
      className={`verification-report verdict-${result.verdict}`}
      aria-labelledby="report-title"
    >
      <div className="report-summary">
        <div className="report-verdict">
          <VerdictIcon size={28} strokeWidth={1.7} aria-hidden="true" />
          <div>
            <div className="mono-label">VERDICT</div>
            <h2 id="report-title">{copy.label}</h2>
            <p>{copy.body}</p>
          </div>
        </div>
        <div className="score-block">
          <span>{result.consistencyScore}</span>
          <small>/ 100 consistency</small>
        </div>
      </div>

      <ShareResultActions result={result} verdictLabel={copy.label} />

      <dl className="report-facts">
        <div>
          <dt>Claimed model</dt>
          <dd>{result.claimedModel}</dd>
        </div>
        <div>
          <dt>Closest fingerprint</dt>
          <dd>{result.topMatches[0]?.model ?? 'No reference match'}</dd>
        </div>
        <div>
          <dt>Claimed rank</dt>
          <dd>
            {result.claimedRank
              ? `#${result.claimedRank} of 176`
              : 'Not in reference set'}
          </dd>
        </div>
        <div>
          <dt>API-reported model</dt>
          <dd>{result.reportedModel ?? 'Not reported'}</dd>
        </div>
        <div>
          <dt>Probes completed</dt>
          <dd>
            {result.completedProbes} / {result.totalProbes}
          </dd>
        </div>
        <div>
          <dt>Run time</dt>
          <dd>{(result.durationMs / 1000).toFixed(1)} seconds</dd>
        </div>
      </dl>

      <div className="matches-block">
        <div className="mono-label">TOP REFERENCE MATCHES</div>
        {result.topMatches.map((match, index) => (
          <div className="match-row" key={match.model}>
            <span>0{index + 1}</span>
            <strong>{match.model}</strong>
            <div className="match-meter" aria-hidden="true">
              <span style={{ width: `${match.score}%` }} />
            </div>
            <b>{match.score}</b>
          </div>
        ))}
      </div>

      <details className="report-details">
        <summary>Inspect probe observations</summary>
        <div className="observation-list">
          {result.observations.map((observation) => (
            <div key={observation.probeId}>
              <span>{observation.label}</span>
              <code>{observation.raw}</code>
              <small>{observation.latencyMs} ms</small>
            </div>
          ))}
        </div>
      </details>

      <div className="limitations">
        <div className="mono-label">READ BEFORE YOU TRUST THE RESULT</div>
        <ul>
          {result.limitations.map((limitation) => (
            <li key={limitation}>{limitation}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
