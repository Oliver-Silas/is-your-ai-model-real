/**
 * [INPUT]: 依赖 legal/InfoPage、正式站点 metadata 与公开数据集事实
 * [OUTPUT]: 对外提供 /about SSR 页面及独立 canonical metadata
 * [POS]: routes 的产品主体说明页，解释定位、方法来源和独立性
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import { createFileRoute } from '@tanstack/react-router'
import { InfoPage } from '../components/legal/info-page'
import { pageHead } from '../data/site-metadata'

const description =
  'Learn what REALMODEL measures, where its behavioral reference data comes from, and why its reports are evidence rather than identity guarantees.'

export const Route = createFileRoute('/about')({
  head: () => pageHead('/about', 'About', description),
  component: AboutPage,
})

function AboutPage() {
  return (
    <InfoPage
      index="ABOUT / 01"
      title="An independent tool for testing model claims."
      lead="REALMODEL compares short endpoint responses with published behavioral fingerprints. It does not trust the model label returned by an API."
    >
      <section>
        <h2>What REALMODEL does</h2>
        <p>
          A verification run sends twelve controlled, single-output prompts to
          the endpoint you provide. The responses are normalized and compared
          with reference distributions from 176 models. The report shows nearby
          fingerprints, the claimed model’s rank, and the observations behind
          the result.
        </p>
      </section>
      <section>
        <h2>Where the evidence comes from</h2>
        <p>
          The reference data is derived from Tomáš Bruckner’s 2026 open dataset,
          published on Zenodo under CC BY 4.0. The archive contains task IDs,
          outputs, and distributions, but not the original prompt text.
        </p>
        <a href="https://doi.org/10.5281/zenodo.21278557">
          View the source dataset
        </a>
      </section>
      <section>
        <h2>What the result means</h2>
        <p>
          Behavioral similarity is statistical evidence, not cryptographic
          attestation. Provider routing, system prompts, quantization,
          fine-tuning, safety layers, and sampling controls can all change a
          fingerprint. REALMODEL is not affiliated with the model providers in
          its catalog.
        </p>
      </section>
    </InfoPage>
  )
}
