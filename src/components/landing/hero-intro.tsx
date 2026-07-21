/**
 * [INPUT]: 依赖首屏选定的 Signal Grid 视觉语义、数据集锚点与 lucide 指纹图标，不接触表单状态
 * [OUTPUT]: 对外提供 HeroIntro 品牌问句、开放基准事实与产品定位组件
 * [POS]: landing 的首屏叙事层，为其后的真实验证器建立单一主任务
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import { ArrowDownRight, Crosshair, Fingerprint } from 'lucide-react'

export function HeroIntro() {
  return (
    <div className="hero-intro">
      <a className="hero-kicker" href="#dataset">
        <Fingerprint size={14} aria-hidden="true" />
        Open benchmark · 176 model fingerprints
        <ArrowDownRight size={14} aria-hidden="true" />
      </a>
      <h1>Is Your AI Model Real?</h1>
      <p className="hero-deck">
        <Crosshair size={38} strokeWidth={1.25} aria-hidden="true" />
        Verify what is actually behind an AI endpoint.
      </p>
    </div>
  )
}
