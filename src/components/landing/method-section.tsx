/**
 * [INPUT]: 依赖一次评测的连接、采样、评分与报告四阶段流程
 * [OUTPUT]: 对外提供 MethodSection 可抓取的方法说明
 * [POS]: landing 的方法透明层，说明站点如何从用户输入走到保守结论
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

const steps = [
  [
    'Connect',
    'We validate the public HTTPS endpoint and use your key only for this request.',
  ],
  [
    'Probe',
    'The endpoint receives twelve short, single-output prompts at temperature 1.',
  ],
  [
    'Compare',
    'Observed answers are scored against the published probability distributions.',
  ],
  [
    'Report',
    'You get the closest fingerprints, claimed-model rank, and explicit caveats.',
  ],
]

export function MethodSection() {
  return (
    <section className="content-section method-section" id="method">
      <div className="section-index">02 / METHOD</div>
      <div className="section-split">
        <div>
          <h2>From endpoint to evidence in four steps.</h2>
          <p className="section-lead">
            No account, no upload, no persistent history. One focused test from
            a Chrome tab.
          </p>
        </div>
        <ol className="method-list">
          {steps.map(([title, body], index) => (
            <li key={title}>
              <span>0{index + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
