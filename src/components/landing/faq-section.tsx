/**
 * [INPUT]: 依赖产品隐私边界、端点兼容范围与统计结论限制
 * [OUTPUT]: 对外提供 FaqSection 原生 details 问答区块
 * [POS]: landing 的 SEO 与异议处理层，覆盖用户提交凭据前最关键的问题
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import { FAQ_ITEMS } from '../../data/site-metadata'

export function FaqSection() {
  return (
    <section className="content-section faq-section" id="faq">
      <div className="section-index">04 / FAQ</div>
      <div className="section-split">
        <h2>What should you know before testing an endpoint?</h2>
        <div className="faq-list">
          {FAQ_ITEMS.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
