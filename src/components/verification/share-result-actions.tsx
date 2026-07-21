/**
 * [INPUT]: 依赖 VerificationResult、站点正式域名与浏览器 Clipboard/Share/Canvas API
 * [OUTPUT]: 对外提供 ShareResultActions，将含已脱敏测试端点的评测摘要复制为图片、系统分享或下载 PNG
 * [POS]: verification 的传播出口，展示实际请求主机与路径，同时明确排除查询参数、密钥和探针原文
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import { useState } from 'react'
import { Check, Copy, Download, Share2 } from 'lucide-react'
import { SITE_URL } from '../../data/site-metadata'
import type { VerificationResult } from '../../lib/benchmark/types'

type ActionStatus = 'idle' | 'copied' | 'shared' | 'downloaded'

interface ShareResultActionsProps {
  result: VerificationResult
  verdictLabel: string
}

const CARD_WIDTH = 1200
const CARD_HEIGHT = 630

function shorten(value: string, maxLength: number) {
  return value.length > maxLength ? `${value.slice(0, maxLength - 1)}…` : value
}

export function buildShareText(
  result: VerificationResult,
  verdictLabel: string,
) {
  const closestMatch = result.topMatches[0]?.model ?? 'No reference match'
  const rank = result.claimedRank
    ? `#${result.claimedRank} of 176`
    : 'Not in reference set'

  return [
    'Is Your AI Model Real?',
    verdictLabel,
    `${result.consistencyScore}/100 consistency`,
    `Claimed: ${result.claimedModel}`,
    `Closest fingerprint: ${closestMatch}`,
    `Claimed rank: ${rank}`,
    `Tested endpoint: ${result.testedEndpoint}`,
    `${result.completedProbes}/${result.totalProbes} probes completed`,
    SITE_URL,
  ].join('\n')
}

function drawLabel(
  context: CanvasRenderingContext2D,
  label: string,
  x: number,
  y: number,
) {
  context.fillStyle = '#62675f'
  context.font = '700 18px monospace'
  context.fillText(label.toUpperCase(), x, y)
}

function drawValue(
  context: CanvasRenderingContext2D,
  value: string,
  x: number,
  y: number,
  maxLength = 38,
) {
  context.fillStyle = '#111311'
  context.font = '650 27px Arial, sans-serif'
  context.fillText(shorten(value, maxLength), x, y)
}

async function createResultCard(
  result: VerificationResult,
  verdictLabel: string,
) {
  const canvas = document.createElement('canvas')
  canvas.width = CARD_WIDTH
  canvas.height = CARD_HEIGHT
  const context = canvas.getContext('2d')
  if (!context) throw new Error('Canvas is not available in this browser.')

  context.fillStyle = '#f5f6f0'
  context.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT)
  context.strokeStyle = '#111311'
  context.lineWidth = 2
  context.strokeRect(28, 28, CARD_WIDTH - 56, CARD_HEIGHT - 56)

  context.fillStyle = '#1f55d8'
  context.fillRect(66, 68, 52, 4)
  context.font = '700 20px monospace'
  context.fillText('IS YOUR AI MODEL REAL?', 66, 105)

  context.fillStyle = '#111311'
  context.font = '750 53px Arial, sans-serif'
  context.fillText(shorten(verdictLabel, 34), 66, 182)
  context.fillStyle = '#62675f'
  context.font = '24px Arial, sans-serif'
  context.fillText('Behavioral fingerprint verification result', 66, 222)

  context.fillStyle = '#c9f34a'
  context.fillRect(876, 29, 295, 272)
  context.fillStyle = '#111311'
  context.font = '750 102px Arial, sans-serif'
  context.textAlign = 'center'
  context.fillText(String(result.consistencyScore), 1023, 171)
  context.font = '700 17px monospace'
  context.fillText('/ 100 CONSISTENCY', 1023, 213)
  context.textAlign = 'left'

  context.strokeStyle = '#9ba097'
  context.lineWidth = 1
  context.beginPath()
  context.moveTo(66, 280)
  context.lineTo(1134, 280)
  context.stroke()

  drawLabel(context, 'Claimed model', 66, 337)
  drawValue(context, result.claimedModel, 66, 375)
  drawLabel(context, 'Closest fingerprint', 436, 337)
  drawValue(
    context,
    result.topMatches[0]?.model ?? 'No reference match',
    436,
    375,
  )
  drawLabel(context, 'Claimed rank', 876, 337)
  drawValue(
    context,
    result.claimedRank ? `#${result.claimedRank} of 176` : 'No direct data',
    876,
    375,
  )

  context.beginPath()
  context.moveTo(66, 423)
  context.lineTo(1134, 423)
  context.stroke()

  drawLabel(context, 'Tested endpoint', 66, 462)
  drawValue(context, result.testedEndpoint, 66, 497, 76)

  context.fillStyle = '#111311'
  context.font = '700 17px monospace'
  context.fillText(
    `${result.completedProbes}/${result.totalProbes} PROBES  ·  ${(result.durationMs / 1000).toFixed(1)}S`,
    66,
    550,
  )
  context.fillStyle = '#1f55d8'
  context.font = '700 18px monospace'
  context.textAlign = 'right'
  context.fillText('ISYOURAIMODELREAL.COM', 1134, 550)
  context.textAlign = 'left'
  context.fillStyle = '#62675f'
  context.font = '17px Arial, sans-serif'
  context.fillText('Behavioral evidence, not cryptographic proof.', 66, 581)

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob)
      else reject(new Error('The share card could not be generated.'))
    }, 'image/png')
  })
}

async function copyText(text: string) {
  await navigator.clipboard.writeText(text)
}

export function ShareResultActions({
  result,
  verdictLabel,
}: ShareResultActionsProps) {
  const [status, setStatus] = useState<ActionStatus>('idle')
  const shareText = buildShareText(result, verdictLabel)

  function markStatus(nextStatus: ActionStatus) {
    setStatus(nextStatus)
    window.setTimeout(() => setStatus('idle'), 2200)
  }

  async function handleCopy() {
    try {
      const blob = await createResultCard(result, verdictLabel)
      if ('ClipboardItem' in window && 'write' in navigator.clipboard) {
        await navigator.clipboard.write([
          new window.ClipboardItem({ 'image/png': blob }),
        ])
      } else {
        await copyText(shareText)
      }
      markStatus('copied')
    } catch {
      await copyText(shareText)
      markStatus('copied')
    }
  }

  async function handleShare() {
    try {
      const blob = await createResultCard(result, verdictLabel)
      const file = new File([blob], 'ai-model-verification.png', {
        type: 'image/png',
      })
      if ('share' in navigator) {
        const filePayload = { files: [file] }
        if ('canShare' in navigator && navigator.canShare(filePayload)) {
          await navigator.share({
            title: 'Is Your AI Model Real?',
            text: shareText,
            files: [file],
          })
        } else {
          await navigator.share({
            title: 'Is Your AI Model Real?',
            text: shareText,
            url: SITE_URL,
          })
        }
        markStatus('shared')
        return
      }
      await copyText(shareText)
      markStatus('copied')
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
      await copyText(shareText)
      markStatus('copied')
    }
  }

  async function handleDownload() {
    const blob = await createResultCard(result, verdictLabel)
    const objectUrl = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = objectUrl
    link.download = 'is-your-ai-model-real-result.png'
    link.click()
    URL.revokeObjectURL(objectUrl)
    markStatus('downloaded')
  }

  return (
    <div className="report-share-bar">
      <div className="report-share-copy">
        <span className="mono-label">SHARE THIS RESULT</span>
        <small>
          Includes {result.testedEndpoint} · API key and query are excluded.
        </small>
      </div>
      <div className="report-share-actions">
        <button type="button" onClick={handleCopy} title="Copy result card">
          {status === 'copied' ? <Check size={16} /> : <Copy size={16} />}
          <span>{status === 'copied' ? 'COPIED' : 'COPY CARD'}</span>
        </button>
        <button type="button" onClick={handleShare} title="Share result">
          {status === 'shared' ? <Check size={16} /> : <Share2 size={16} />}
          <span>{status === 'shared' ? 'SHARED' : 'SHARE'}</span>
        </button>
        <button
          type="button"
          onClick={handleDownload}
          title="Download result card as PNG"
        >
          {status === 'downloaded' ? (
            <Check size={16} />
          ) : (
            <Download size={16} />
          )}
          <span>{status === 'downloaded' ? 'SAVED' : 'PNG'}</span>
        </button>
      </div>
      <span className="sr-only" aria-live="polite">
        {status === 'copied' && 'Result copied.'}
        {status === 'shared' && 'Share sheet opened.'}
        {status === 'downloaded' && 'Result image downloaded.'}
      </span>
    </div>
  )
}
