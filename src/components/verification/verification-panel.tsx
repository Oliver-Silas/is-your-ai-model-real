/**
 * [INPUT]: 依赖 /api/verify、ModelSelect、ProgressTrack、VerificationReport 与 lucide 表单图标
 * [OUTPUT]: 对外提供 VerificationPanel 完整输入、运行、错误和结果体验
 * [POS]: verification 的浏览器端编排器，API Key 只存在于本组件状态和单次请求体
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowRight, Braces, Eye, EyeOff, LockKeyhole, X } from 'lucide-react'
import { modelOptions } from '../../data/model-catalog'
import type { VerificationResult } from '../../lib/benchmark/types'
import { ModelSelect } from './model-select'
import { ProgressTrack } from './progress-track'
import { VerificationReport } from './verification-report'

type RunState = 'idle' | 'running' | 'complete' | 'error'

export function VerificationPanel() {
  const [endpoint, setEndpoint] = useState('')
  const [apiKey, setApiKey] = useState('')
  const [claimedModel, setClaimedModel] = useState('')
  const [endpointModelId, setEndpointModelId] = useState('')
  const [showKey, setShowKey] = useState(false)
  const [state, setState] = useState<RunState>('idle')
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [error, setError] = useState('')
  const [result, setResult] = useState<VerificationResult | null>(null)

  useEffect(() => {
    if (state !== 'running') return
    const timer = window.setInterval(
      () => setElapsedSeconds((value) => value + 1),
      1000,
    )
    return () => window.clearInterval(timer)
  }, [state])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!claimedModel) {
      setError('Choose the model the endpoint claims to serve.')
      setState('error')
      return
    }
    setState('running')
    setElapsedSeconds(0)
    setError('')
    setResult(null)

    try {
      const response = await fetch('/api/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          endpoint,
          apiKey,
          claimedModel,
          endpointModelId,
        }),
      })
      const payload = (await response.json()) as VerificationResult & {
        error?: string
      }
      if (!response.ok)
        throw new Error(
          payload.error || 'The verification could not be completed.',
        )
      setResult(payload)
      setApiKey('')
      setState('complete')
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'Verification failed.',
      )
      setState('error')
    }
  }

  return (
    <div className="verification-shell" id="test">
      <form
        className="verification-form"
        id="verification-form"
        onSubmit={handleSubmit}
      >
        <label className="instrument-cell">
          <span className="cell-index">01</span>
          <span className="cell-label">ENDPOINT OR BASE URL</span>
          <input
            type="url"
            value={endpoint}
            onChange={(event) => setEndpoint(event.target.value)}
            placeholder="https://api.openai.com/v1"
            autoComplete="url"
            required
          />
        </label>
        <label className="instrument-cell key-cell">
          <span className="cell-index">02</span>
          <span className="cell-label">TEST API KEY</span>
          <span className="input-with-action">
            <input
              type={showKey ? 'text' : 'password'}
              value={apiKey}
              onChange={(event) => setApiKey(event.target.value)}
              placeholder="sk-••••••••••••••••"
              autoComplete="off"
              required
            />
            <button
              type="button"
              className="icon-button"
              onClick={() => setShowKey((value) => !value)}
              title={showKey ? 'Hide API key' : 'Show API key'}
            >
              {showKey ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </span>
        </label>
        <div className="instrument-cell model-cell">
          <span className="cell-index">03</span>
          <span className="cell-label">CLAIMED MODEL</span>
          <ModelSelect
            options={modelOptions}
            value={claimedModel}
            onChange={setClaimedModel}
          />
        </div>
        <button
          className="run-button"
          type="submit"
          disabled={state === 'running'}
        >
          <ArrowRight size={34} strokeWidth={1.5} aria-hidden="true" />
          <span>{state === 'running' ? 'RUNNING' : 'RUN TEST'}</span>
        </button>
      </form>

      <div className="endpoint-model-row">
        <div className="endpoint-model-copy">
          <Braces size={18} strokeWidth={1.5} aria-hidden="true" />
          <span>
            <strong>CUSTOM ENDPOINT MODEL ID</strong>
            <small>Optional · only changes the ID sent to your endpoint</small>
          </span>
        </div>
        <label className="endpoint-model-input">
          <span className="sr-only">Custom endpoint model ID</span>
          <input
            form="verification-form"
            name="endpointModelId"
            value={endpointModelId}
            onChange={(event) => setEndpointModelId(event.target.value)}
            placeholder="Provider alias, deployment ID, or custom slug"
            autoComplete="off"
          />
          {endpointModelId && (
            <button
              type="button"
              onClick={() => setEndpointModelId('')}
              title="Use the selected model ID"
              aria-label="Clear custom endpoint model ID"
            >
              <X size={15} aria-hidden="true" />
            </button>
          )}
        </label>
      </div>

      <ProgressTrack state={state} elapsedSeconds={elapsedSeconds} />
      <p className="privacy-line">
        <LockKeyhole size={16} aria-hidden="true" />
        Your key is used once and never stored.
      </p>
      {error && (
        <div className="form-error" role="alert">
          {error}
        </div>
      )}
      {result && <VerificationReport result={result} />}
    </div>
  )
}
