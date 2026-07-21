/**
 * [INPUT]: 依赖 Vite、TanStack Start、React、Tailwind 与 Cloudflare Worker 插件
 * [OUTPUT]: 提供开发、测试和生产构建配置；测试模式隔离 Worker 运行时端口
 * [POS]: 项目构建装配点，保证 SSR 生产路径与纯逻辑单测互不耦合
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { cloudflare } from '@cloudflare/vite-plugin'

const config = defineConfig(({ mode }) => ({
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    ...(mode === 'test'
      ? []
      : [cloudflare({ viteEnvironment: { name: 'ssr' } })]),
    tailwindcss(),
    tanstackStart(),
    viteReact(),
  ],
}))

export default config
