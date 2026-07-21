/**
 * [INPUT]: 依赖 landing 的 SiteHeader/SiteFooter 与调用方提供的页面标题、摘要和正文
 * [OUTPUT]: 对外提供 InfoPage 独立信息页布局组件
 * [POS]: legal 的共享展示壳，让信任页面保持首页品牌语言而不复制导航结构
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import type { ReactNode } from 'react'
import { SiteFooter } from '../landing/site-footer'
import { SiteHeader } from '../landing/site-header'

interface InfoPageProps {
  index: string
  title: string
  lead: string
  children: ReactNode
}

export function InfoPage({ index, title, lead, children }: InfoPageProps) {
  return (
    <main>
      <div className="page-frame">
        <SiteHeader />
        <article className="info-page">
          <div className="section-index">{index}</div>
          <header>
            <h1>{title}</h1>
            <p>{lead}</p>
          </header>
          <div className="info-body">{children}</div>
        </article>
        <SiteFooter />
      </div>
    </main>
  )
}
