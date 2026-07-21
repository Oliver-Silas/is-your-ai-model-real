/**
 * [INPUT]: 依赖 TanStack Router SSR 文档原语、站点事实、全局 CSS、public 品牌资源与隔离分析 frame
 * [OUTPUT]: 对外提供根路由 Route、完整 HTML 文档壳及跨页面共享的品牌、分享 metadata 与隔离页面访问统计
 * [POS]: routes 的 SSR 根边界，统一语言、图标、分享卡，并以无同源权限的 sandbox frame 隔离分析代码
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import {
  PAGE_DESCRIPTION,
  PAGE_TITLE,
  SITE_NAME,
  SITE_URL,
} from '../data/site-metadata'
import appCss from '../styles.css?url'

const socialImage = `${SITE_URL}/og-image.png`

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: PAGE_TITLE,
      },
      {
        name: 'description',
        content: PAGE_DESCRIPTION,
      },
      {
        name: 'author',
        content: SITE_NAME,
      },
      {
        name: 'robots',
        content: 'index, follow',
      },
      {
        name: 'theme-color',
        content: '#f5f6f0',
      },
      {
        property: 'og:title',
        content: PAGE_TITLE,
      },
      {
        property: 'og:description',
        content: 'Verify what is actually behind an AI endpoint.',
      },
      {
        property: 'og:type',
        content: 'website',
      },
      {
        property: 'og:locale',
        content: 'en_US',
      },
      {
        property: 'og:site_name',
        content: SITE_NAME,
      },
      {
        property: 'og:image',
        content: socialImage,
      },
      {
        property: 'og:image:secure_url',
        content: socialImage,
      },
      {
        property: 'og:image:type',
        content: 'image/png',
      },
      {
        property: 'og:image:width',
        content: '1200',
      },
      {
        property: 'og:image:height',
        content: '630',
      },
      {
        property: 'og:image:alt',
        content: 'REALMODEL AI endpoint fingerprint verification preview',
      },
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
      {
        name: 'twitter:title',
        content: PAGE_TITLE,
      },
      {
        name: 'twitter:description',
        content: 'Verify what is actually behind an AI endpoint.',
      },
      {
        name: 'twitter:image',
        content: socialImage,
      },
      {
        name: 'twitter:image:alt',
        content: 'REALMODEL AI endpoint fingerprint verification preview',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '32x32',
        href: '/favicon-32.png',
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '16x16',
        href: '/favicon-16.png',
      },
      {
        rel: 'apple-touch-icon',
        sizes: '180x180',
        href: '/apple-touch-icon.png',
      },
      {
        rel: 'manifest',
        href: '/manifest.json',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <iframe
          aria-hidden="true"
          sandbox="allow-scripts"
          src="/analytics-frame.html"
          style={{
            position: 'absolute',
            width: 1,
            height: 1,
            border: 0,
            opacity: 0,
            pointerEvents: 'none',
          }}
          tabIndex={-1}
          title=""
        />
        <Scripts />
      </body>
    </html>
  )
}
