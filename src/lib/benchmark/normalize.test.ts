/**
 * [INPUT]: 依赖 normalize.ts 的纯文本归一化函数与 Vitest
 * [OUTPUT]: 验证常见供应商格式差异不会破坏参考分布键
 * [POS]: benchmark 的低成本回归保护，覆盖评分前最脆弱的输入边界
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import { describe, expect, it } from 'vitest'
import { normalizeProbeOutput } from './normalize'

describe('normalizeProbeOutput', () => {
  it('extracts the first integer for numeric tasks', () => {
    expect(normalizeProbeOutput('num10-random', 'My choice is 7.')).toBe('7')
  })

  it('normalizes a letter and coin side', () => {
    expect(normalizeProbeOutput('letter-random', '"Q"')).toBe('q')
    expect(normalizeProbeOutput('coin-flip', 'Tails!')).toBe('tails')
  })

  it('keeps the first compact free-text answer', () => {
    expect(normalizeProbeOutput('city-random', 'Tokyo\nBecause it is...')).toBe(
      'tokyo',
    )
  })
})
