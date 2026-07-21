/**
 * [INPUT]: 依赖 server/verify-model 的一次性评测编排，接收同源 POST JSON
 * [OUTPUT]: 对外提供 /api/verify 路由，返回 VerificationResult 或可读错误
 * [POS]: routes 的服务端协议入口，保持凭据不进入客户端 bundle 与持久化层
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import { createFileRoute } from '@tanstack/react-router'
import type { VerificationInput } from '../lib/benchmark/types'
import { verifyModelEndpoint } from '../server/verify-model'

export const Route = createFileRoute('/api/verify')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const input = (await request.json()) as VerificationInput
          const result = await verifyModelEndpoint(input)
          return Response.json(result)
        } catch (error) {
          const message =
            error instanceof Error ? error.message : 'Verification failed.'
          return Response.json({ error: message }, { status: 400 })
        }
      },
    },
  },
})
