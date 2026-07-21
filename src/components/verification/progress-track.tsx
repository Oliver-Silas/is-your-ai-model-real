/**
 * [INPUT]: 依赖 verification-panel 的 idle/running/complete/error 状态与经过秒数
 * [OUTPUT]: 对外提供 ProgressTrack 四节点进度轨道
 * [POS]: verification 的过程反馈层，在非流式请求期间保持用户对评测阶段的感知
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import { Check, Circle, LoaderCircle } from 'lucide-react'

type RunState = 'idle' | 'running' | 'complete' | 'error'

const stages = [
  ['Connect', 0],
  ['12 probes', 3],
  ['176 fingerprints', 12],
  ['Evidence report', 20],
] as const

export function ProgressTrack({
  state,
  elapsedSeconds,
}: {
  state: RunState
  elapsedSeconds: number
}) {
  const activeIndex =
    state === 'complete'
      ? stages.length
      : stages.reduce(
          (latest, [, threshold], index) =>
            elapsedSeconds >= threshold ? index : latest,
          0,
        )

  return (
    <div className={`progress-wrap progress-${state}`} aria-live="polite">
      <div
        className="progress-track"
        role="progressbar"
        aria-label="Verification progress"
      >
        {stages.map(([label], index) => {
          const isComplete = state === 'complete' || index < activeIndex
          const isActive = state === 'running' && index === activeIndex
          const Icon = isComplete ? Check : isActive ? LoaderCircle : Circle
          return (
            <div className="progress-stage" key={label}>
              <span className="progress-node">
                <Icon size={18} aria-hidden="true" />
              </span>
              <span>{label}</span>
            </div>
          )
        })}
      </div>
      <div className="progress-status">
        {state === 'idle' && 'READY FOR A TEST'}
        {state === 'running' && `RUNNING · ${elapsedSeconds}s`}
        {state === 'complete' && 'EVIDENCE READY'}
        {state === 'error' && 'TEST INTERRUPTED'}
      </div>
    </div>
  )
}
