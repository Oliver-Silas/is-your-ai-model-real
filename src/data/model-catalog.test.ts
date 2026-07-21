/**
 * [INPUT]: 依赖 fingerprints.json 的真实模型键与 model-catalog 的浏览器目录投影
 * [OUTPUT]: 验证全部参考模型可见、目录无重复，并保持新品无指纹状态
 * [POS]: data 的目录完整性回归测试，防止更新当前系列时误删可评分模型
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import { describe, expect, it } from 'vitest'
import fingerprints from './fingerprints.json'
import { modelOptions } from './model-catalog'

describe('model catalog', () => {
  it('contains every published fingerprint exactly once', () => {
    const ids = modelOptions.map((model) => model.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(
      Object.keys(fingerprints.models).every((id) => ids.includes(id)),
    ).toBe(true)
  })

  it('keeps current models without fingerprints explicitly marked', () => {
    expect(
      modelOptions.find((model) => model.id === 'openai/gpt-5.6-sol'),
    ).toMatchObject({ isCurrent: true, hasFingerprint: false })
    expect(
      modelOptions.find((model) => model.id === 'deepseek/deepseek-v4-pro'),
    ).toMatchObject({ isCurrent: true, hasFingerprint: true })
  })
})
