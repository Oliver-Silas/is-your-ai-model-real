/**
 * [INPUT]: 依赖 legal/InfoPage、正式站点 metadata、公开 GitHub Issues、安全通告与作者 X 渠道
 * [OUTPUT]: 对外提供 /contact SSR 页面及不暴露邮箱的公开联系渠道
 * [POS]: routes 的联系入口，将产品反馈导向公开 Issue、敏感报告导向私密 Security Advisory
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import { createFileRoute } from '@tanstack/react-router'
import { InfoPage } from '../components/legal/info-page'
import { CREATOR_X_URL, REPOSITORY_URL, pageHead } from '../data/site-metadata'

const description =
  'Contact REALMODEL about methodology, endpoint compatibility, privacy, or responsible security reports.'

export const Route = createFileRoute('/contact')({
  head: () => pageHead('/contact', 'Contact', description),
  component: ContactPage,
})

function ContactPage() {
  return (
    <InfoPage
      index="CONTACT / 02"
      title="Talk to the people behind REALMODEL."
      lead="Use the public repository for product feedback and the private security channel for sensitive reports."
    >
      <section>
        <h2>Product and methodology</h2>
        <p>
          Open a{' '}
          <a href={`${REPOSITORY_URL}/issues`} target="_blank" rel="noreferrer">
            GitHub issue
          </a>{' '}
          with a reproducible example that contains no credentials.
        </p>
      </section>
      <section>
        <h2>Security and privacy</h2>
        <p>
          Use a{' '}
          <a
            href={`${REPOSITORY_URL}/security/advisories/new`}
            target="_blank"
            rel="noreferrer"
          >
            private security advisory
          </a>{' '}
          for vulnerabilities or reports containing sensitive details.
        </p>
      </section>
      <section>
        <h2>Creator</h2>
        <p>
          Follow{' '}
          <a href={CREATOR_X_URL} target="_blank" rel="noreferrer">
            @elior_maker on X
          </a>{' '}
          for public project updates. Never post an API key in a message or
          issue.
        </p>
      </section>
    </InfoPage>
  )
}
