/**
 * [INPUT]: 依赖 lucide-react 的署名、隐私、GitHub 与数据图标、独立信任页面、作者 X 主页、公开仓库和 Zenodo DOI
 * [OUTPUT]: 对外提供 SiteFooter 作者署名、开源仓库、来源归属、隐私承诺与紧凑信任导航
 * [POS]: landing 的收尾导航层，把政策正文移出首页，同时保持作者身份、源代码、信任页面和数据来源可发现
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import { AtSign, Database, Github, LockKeyhole } from 'lucide-react'
import { CREATOR_X_URL, REPOSITORY_URL } from '../../data/site-metadata'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <span className="footer-brand">© 2026 REALMODEL</span>
      <span className="footer-note">
        <LockKeyhole size={14} aria-hidden="true" />
        Keys are never stored
      </span>
      <a
        className="footer-creator"
        href={CREATOR_X_URL}
        target="_blank"
        rel="noreferrer"
      >
        <AtSign size={14} aria-hidden="true" />
        Created by elior_maker
      </a>
      <div className="footer-actions">
        <a href={REPOSITORY_URL} target="_blank" rel="noreferrer">
          <Github size={14} aria-hidden="true" />
          GitHub
        </a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
        <a href="/privacy">Privacy</a>
        <a href="/terms">Terms</a>
        <a href="https://doi.org/10.5281/zenodo.21278557">
          <Database size={14} aria-hidden="true" />
          Dataset DOI
        </a>
      </div>
    </footer>
  )
}
