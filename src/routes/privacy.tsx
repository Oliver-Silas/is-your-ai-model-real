/**
 * [INPUT]: 依赖 legal/InfoPage、正式站点 metadata 与一次性评测数据流
 * [OUTPUT]: 对外提供 /privacy SSR 页面及凭据、上游 Provider、日志边界说明
 * [POS]: routes 的隐私政策页，把 API Key 生命周期和第三方处理责任说清楚
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import { createFileRoute } from '@tanstack/react-router'
import { InfoPage } from '../components/legal/info-page'
import { pageHead } from '../data/site-metadata'

const description =
  'Read how REALMODEL handles temporary API keys, endpoint details, probe responses, and third-party model provider requests.'

export const Route = createFileRoute('/privacy')({
  head: () => pageHead('/privacy', 'Privacy', description),
  component: PrivacyPage,
})

function PrivacyPage() {
  return (
    <InfoPage
      index="PRIVACY / 03"
      title="Your API key is temporary, not a product asset."
      lead="REALMODEL uses the credentials you submit only to complete the active verification request."
    >
      <section>
        <h2>Data used during a test</h2>
        <p>
          The Worker receives the endpoint URL, API key, claimed reference
          model, and optional provider-specific model ID. It sends twelve probes
          to the selected endpoint and returns the resulting evidence report.
        </p>
      </section>
      <section>
        <h2>Storage and logging</h2>
        <p>
          This application does not write API keys to a database, analytics
          event, or application log. Credentials remain in memory for the active
          request and are cleared from the browser form after a successful run.
          REALMODEL does not provide accounts or persistent test history.
        </p>
      </section>
      <section>
        <h2>Your provider also receives data</h2>
        <p>
          Each probe is sent directly from the Worker to the endpoint you
          choose. That provider receives the model ID, prompts, and credentials
          required for the request. Its own privacy, logging, and retention
          policies apply independently of this policy.
        </p>
      </section>
      <section>
        <h2>Contact</h2>
        <p>
          Use the private security advisory linked from the Contact page for a
          sensitive privacy report. Never include an API key in a public issue.
        </p>
      </section>
    </InfoPage>
  )
}
