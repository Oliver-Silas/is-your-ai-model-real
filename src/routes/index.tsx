/**
 * [INPUT]: 依赖 landing 区块、verification-panel 与首页结构化站点事实
 * [OUTPUT]: 对外提供首页 Route，以 SSR 输出 canonical、JSON-LD、可抓取文案并在客户端增强评测交互
 * [POS]: routes 的页面组合根，只编排区块顺序，不承载网络或评分细节
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import { createFileRoute } from '@tanstack/react-router'
import { DatasetSection } from '../components/landing/dataset-section'
import { EvidenceSection } from '../components/landing/evidence-section'
import { FaqSection } from '../components/landing/faq-section'
import { HeroIntro } from '../components/landing/hero-intro'
import { MethodSection } from '../components/landing/method-section'
import { SiteFooter } from '../components/landing/site-footer'
import { SiteHeader } from '../components/landing/site-header'
import { VerificationPanel } from '../components/verification/verification-panel'
import {
  HOME_STRUCTURED_DATA,
  PAGE_DESCRIPTION,
  PAGE_TITLE,
  SITE_URL,
} from '../data/site-metadata'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: 'description', content: PAGE_DESCRIPTION },
      { property: 'og:url', content: `${SITE_URL}/` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/` }],
  }),
  component: Home,
})

function Home() {
  return (
    <main id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(HOME_STRUCTURED_DATA),
        }}
      />
      <div className="page-frame">
        <SiteHeader />
        <section className="hero-section">
          <HeroIntro />
          <VerificationPanel />
        </section>
        <EvidenceSection />
        <MethodSection />
        <DatasetSection />
        <FaqSection />
        <SiteFooter />
      </div>
    </main>
  )
}
