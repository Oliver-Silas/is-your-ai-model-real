/**
 * [INPUT]: 依赖首页内的公开评测定位与 Signal Grid 编号排版
 * [OUTPUT]: 对外提供 EvidenceSection 三列证据价值说明
 * [POS]: landing 的核心解释层，把技术评分翻译为购买者与开发者都能理解的收益
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import { FileSearch, Radar, Scale } from 'lucide-react'

const evidenceItems = [
  {
    icon: Radar,
    title: 'Behavior over claims',
    body: 'We compare what the model outputs, not the name returned by the API. A label is editable; repeated response patterns are harder to fake.',
  },
  {
    icon: Scale,
    title: 'Reproducible comparison',
    body: 'Twelve controlled probes are normalized and scored against 176 reference fingerprints extracted from the open benchmark.',
  },
  {
    icon: FileSearch,
    title: 'Evidence you can inspect',
    body: 'The report shows closest matches, the claimed model rank, raw observations, and the limitations that affect the conclusion.',
  },
]

export function EvidenceSection() {
  return (
    <section className="content-section evidence-section" id="evidence">
      <div className="section-index">01 / EVIDENCE</div>
      <h2>A model label is easy to rewrite. Its behavior is not.</h2>
      <div className="evidence-grid">
        {evidenceItems.map((item, index) => {
          const Icon = item.icon
          return (
            <article key={item.title}>
              <div className="item-kicker">
                <Icon size={18} strokeWidth={1.7} aria-hidden="true" />0
                {index + 1}
              </div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
