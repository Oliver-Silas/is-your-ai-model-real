/**
 * [INPUT]: 依赖 TanStack Router 与自动生成的 routeTree
 * [OUTPUT]: 对外提供 getRouter 工厂及路由类型注册
 * [POS]: src 的客户端/服务端共享路由装配点，不承载页面或业务状态
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import { createRouter as createTanStackRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

export function getRouter() {
  const router = createTanStackRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: 'intent',
    defaultPreloadStaleTime: 0,
  })

  return router
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
