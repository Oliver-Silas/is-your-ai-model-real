/**
 * [INPUT]: 依赖 public 品牌指纹图标、lucide-react 的 Database/Github 图标、首页锚点与公开仓库地址
 * [OUTPUT]: 对外提供 SiteHeader 紧凑页首导航与开源仓库入口
 * [POS]: landing 的全局导航边界，让工具入口、SEO 内容、数据来源与源代码保持同页可达
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import { ArrowUpRight, Database, Github } from 'lucide-react'
import { REPOSITORY_URL } from '../../data/site-metadata'

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="wordmark" href="/#test">
        <img
          src="/icon-192.png"
          width="30"
          height="30"
          alt="REALMODEL fingerprint verification logo"
        />
        REALMODEL
      </a>
      <nav aria-label="Primary navigation">
        <a href="/#method">How it works</a>
        <a href="/#evidence">Evidence</a>
        <a href="/#dataset">Dataset</a>
        <a href="/#faq">FAQ</a>
      </nav>
      <div className="header-actions">
        <a
          className="github-link"
          href={REPOSITORY_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="Open source repository on GitHub"
          title="View source on GitHub"
        >
          <Github size={19} strokeWidth={1.7} aria-hidden="true" />
        </a>
        <a
          className="source-link"
          href="https://zenodo.org/records/21278557"
          target="_blank"
          rel="noreferrer"
        >
          <Database size={15} aria-hidden="true" />
          Dataset
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </header>
  )
}
