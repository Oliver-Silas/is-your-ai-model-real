/**
 * [INPUT]: 依赖 legal/InfoPage、正式站点 metadata 与实验性评测边界
 * [OUTPUT]: 对外提供 /terms SSR 页面及授权、费用、结论限制和责任说明
 * [POS]: routes 的使用条款页，约束用户如何提交端点并理解证据报告
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import { createFileRoute } from '@tanstack/react-router'
import { InfoPage } from '../components/legal/info-page'
import { pageHead } from '../data/site-metadata'

const description =
  'Read the REALMODEL terms covering endpoint authorization, provider charges, experimental results, and acceptable use.'

export const Route = createFileRoute('/terms')({
  head: () => pageHead('/terms', 'Terms', description),
  component: TermsPage,
})

function TermsPage() {
  return (
    <InfoPage
      index="TERMS / 04"
      title="Use REALMODEL as evidence, not a guarantee."
      lead="By running a test, you confirm that you are authorized to use the submitted endpoint and credentials."
    >
      <section>
        <h2>Authorized use</h2>
        <p>
          You may only submit endpoints and API keys that you own or have clear
          permission to use. Do not use REALMODEL to bypass access controls,
          probe private networks, or test credentials belonging to another
          person or organization.
        </p>
      </section>
      <section>
        <h2>Provider costs and terms</h2>
        <p>
          A verification run makes twelve model requests. You are responsible
          for all charges, quotas, rate limits, and provider terms associated
          with those requests.
        </p>
      </section>
      <section>
        <h2>Experimental results</h2>
        <p>
          Reports describe behavioral consistency with reference fingerprints.
          They do not prove the identity, provenance, weights, hosting
          environment, or integrity of a model. Results may vary between runs.
        </p>
      </section>
      <section>
        <h2>Availability</h2>
        <p>
          The service is provided without a guarantee of uninterrupted access or
          fitness for a particular decision. Provider outages, routing, safety
          systems, and API changes may interrupt or alter a test.
        </p>
      </section>
    </InfoPage>
  )
}
