/**
 * [INPUT]: 依赖 Zenodo 21278557 的公开 verification.json 指标与 CC-BY-4.0 元数据
 * [OUTPUT]: 对外提供 DatasetSection 来源、基准指标和诚实限制说明
 * [POS]: landing 的证据出处层，防止产品文案把实验性结果包装成绝对证明
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import { ArrowUpRight } from 'lucide-react'

export function DatasetSection() {
  return (
    <section className="content-section dataset-section" id="dataset">
      <div className="section-index">03 / OPEN DATASET</div>
      <div className="dataset-layout">
        <div>
          <h2>Built on published behavioral fingerprints.</h2>
          <p className="section-lead">
            The reference data comes from Tomáš Bruckner’s 2026 dataset on
            single-token output distributions across large language models.
          </p>
          <a
            className="dataset-link"
            href="https://doi.org/10.5281/zenodo.21278557"
            target="_blank"
            rel="noreferrer"
          >
            Open Zenodo record <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <dl className="dataset-metrics">
          <div>
            <dt>0.971</dt>
            <dd>Full-battery verification AUC in the published artifact</dd>
          </div>
          <div>
            <dt>7.28%</dt>
            <dd>Equal error rate with all 40 published cells</dd>
          </div>
          <div>
            <dt>176</dt>
            <dd>Models represented in this site’s selected reference cells</dd>
          </div>
          <div>
            <dt>CC BY 4.0</dt>
            <dd>Open license with attribution</dd>
          </div>
        </dl>
      </div>
      <div className="method-note">
        <strong>Important limitation:</strong> the Zenodo archive contains task
        IDs, outputs, and distributions, but not the original prompt text. This
        site reproduces the published task definitions with transparent probe
        wording; it is an experimental verifier, not an exact replication of the
        paper.
      </div>
    </section>
  )
}
