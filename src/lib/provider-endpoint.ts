/**
 * [INPUT]: 依赖用户填写的 URL 与实际请求模型 ID，不接触凭据或网络
 * [OUTPUT]: 对外提供 ProviderEndpoint、resolveProviderEndpoint、shareableEndpoint 与端点补全规则
 * [POS]: lib 的纯 Provider 解析层，在浏览器提示与服务端请求适配之间共享 URL 语义
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

export type ProviderProtocol =
  | 'openai-chat'
  | 'openai-responses'
  | 'anthropic-messages'
  | 'google-generate-content'
  | 'cohere-chat'

export type ProviderAuth =
  'bearer' | 'anthropic-key' | 'google-key' | 'azure-key'

export interface ProviderEndpoint {
  url: string
  provider: string
  protocol: ProviderProtocol
  auth: ProviderAuth
  wasCompleted: boolean
}

interface OpenAIProviderRule {
  hosts: string[]
  provider: string
  defaultPath: string
}

const OPENAI_PROVIDER_RULES: OpenAIProviderRule[] = [
  {
    hosts: ['api.apimart.ai'],
    provider: 'APIMart',
    defaultPath: '/v1/chat/completions',
  },
  {
    hosts: ['direct.evolink.ai', 'api.evolink.ai'],
    provider: 'EvoLink',
    defaultPath: '/v1/chat/completions',
  },
  {
    hosts: ['api.openai.com'],
    provider: 'OpenAI',
    defaultPath: '/v1/chat/completions',
  },
  {
    hosts: ['openrouter.ai'],
    provider: 'OpenRouter',
    defaultPath: '/api/v1/chat/completions',
  },
  {
    hosts: ['api.groq.com'],
    provider: 'Groq',
    defaultPath: '/openai/v1/chat/completions',
  },
  {
    hosts: ['api.together.xyz'],
    provider: 'Together AI',
    defaultPath: '/v1/chat/completions',
  },
  {
    hosts: ['api.fireworks.ai'],
    provider: 'Fireworks AI',
    defaultPath: '/inference/v1/chat/completions',
  },
  {
    hosts: ['api.perplexity.ai'],
    provider: 'Perplexity',
    defaultPath: '/chat/completions',
  },
  {
    hosts: ['api.mistral.ai'],
    provider: 'Mistral AI',
    defaultPath: '/v1/chat/completions',
  },
  {
    hosts: ['api.deepseek.com'],
    provider: 'DeepSeek',
    defaultPath: '/chat/completions',
  },
  {
    hosts: ['api.x.ai'],
    provider: 'xAI',
    defaultPath: '/v1/chat/completions',
  },
  {
    hosts: ['api.moonshot.ai', 'api.moonshot.cn'],
    provider: 'Moonshot AI',
    defaultPath: '/v1/chat/completions',
  },
  {
    hosts: ['api.siliconflow.cn', 'api.siliconflow.com'],
    provider: 'SiliconFlow',
    defaultPath: '/v1/chat/completions',
  },
  {
    hosts: ['dashscope.aliyuncs.com'],
    provider: 'Alibaba DashScope',
    defaultPath: '/compatible-mode/v1/chat/completions',
  },
  {
    hosts: ['ark.cn-beijing.volces.com'],
    provider: 'BytePlus Ark',
    defaultPath: '/api/v3/chat/completions',
  },
  {
    hosts: ['open.bigmodel.cn'],
    provider: 'Z.ai',
    defaultPath: '/api/paas/v4/chat/completions',
  },
]

const OPENAI_BASE_PATHS = [
  '/v1',
  '/api/v1',
  '/openai/v1',
  '/inference/v1',
  '/api/v3',
  '/api/paas/v4',
  '/compatible-mode/v1',
]

function normalizedPath(url: URL) {
  const path = url.pathname.replace(/\/+$/, '')
  return path || '/'
}

function completePath(url: URL, path: string) {
  const before = `${url.pathname}${url.search}`
  url.pathname = path
  url.search = ''
  return before !== `${url.pathname}${url.search}`
}

function matchingOpenAIProvider(hostname: string) {
  return OPENAI_PROVIDER_RULES.find((rule) =>
    rule.hosts.some(
      (host) => hostname === host || hostname.endsWith(`.${host}`),
    ),
  )
}

export function shareableEndpoint(endpoint: string) {
  const url = new URL(endpoint)
  url.search = ''
  url.hash = ''
  return url.toString()
}

function kieRoute(model: string) {
  const modelId = model.toLowerCase()
  if (/^gpt-5-[45](?:$|-)/.test(modelId)) {
    return {
      path: '/codex/v1/responses',
      protocol: 'openai-responses' as const,
    }
  }
  if (modelId.startsWith('claude-')) {
    return {
      path: '/claude/v1/messages',
      protocol: 'anthropic-messages' as const,
    }
  }
  return {
    path: `/${encodeURIComponent(model)}/v1/chat/completions`,
    protocol: 'openai-chat' as const,
  }
}

export function resolveProviderEndpoint(
  endpoint: string,
  model: string,
): ProviderEndpoint {
  const url = new URL(endpoint.trim())
  let hostname = url.hostname.toLowerCase()
  const path = normalizedPath(url)
  let hostnameWasCompleted = false

  if (hostname === 'apimart.ai' || hostname === 'www.apimart.ai') {
    url.hostname = 'api.apimart.ai'
    hostname = url.hostname
    hostnameWasCompleted = true
  }

  if (hostname === 'api.kie.ai') {
    let protocol: ProviderProtocol = path.endsWith('/v1/responses')
      ? 'openai-responses'
      : path.endsWith('/v1/messages') || path === '/claude'
        ? 'anthropic-messages'
        : 'openai-chat'
    let wasCompleted = false
    if (path === '/' || path === '/v1') {
      const route = kieRoute(model)
      protocol = route.protocol
      wasCompleted = completePath(url, route.path)
    } else if (path === '/claude') {
      wasCompleted = completePath(url, '/claude/v1/messages')
    }
    return {
      url: url.toString(),
      provider: 'KIE API',
      protocol,
      auth: 'bearer',
      wasCompleted,
    }
  }

  if (hostname.endsWith('.openai.azure.com')) {
    return {
      url: url.toString(),
      provider: 'Azure OpenAI',
      protocol: 'openai-chat',
      auth: 'azure-key',
      wasCompleted: false,
    }
  }

  if (hostname === 'api.anthropic.com' || path.endsWith('/v1/messages')) {
    const wasCompleted =
      path === '/' || path === '/v1' ? completePath(url, '/v1/messages') : false
    return {
      url: url.toString(),
      provider: hostname.includes('evolink.ai')
        ? 'EvoLink Messages'
        : 'Anthropic',
      protocol: 'anthropic-messages',
      auth: hostname === 'api.anthropic.com' ? 'anthropic-key' : 'bearer',
      wasCompleted,
    }
  }

  if (path.endsWith('/v1/responses')) {
    return {
      url: url.toString(),
      provider: hostname === 'api.openai.com' ? 'OpenAI' : 'OpenAI-compatible',
      protocol: 'openai-responses',
      auth: 'bearer',
      wasCompleted: false,
    }
  }

  if (hostname === 'generativelanguage.googleapis.com') {
    const wasCompleted =
      path === '/' || path === '/v1beta'
        ? completePath(
            url,
            `/v1beta/models/${encodeURIComponent(model)}:generateContent`,
          )
        : false
    return {
      url: url.toString(),
      provider: 'Google AI Studio',
      protocol: 'google-generate-content',
      auth: 'google-key',
      wasCompleted,
    }
  }

  if (hostname === 'api.cohere.com') {
    const wasCompleted =
      path === '/' || path === '/v2' ? completePath(url, '/v2/chat') : false
    return {
      url: url.toString(),
      provider: 'Cohere',
      protocol: 'cohere-chat',
      auth: 'bearer',
      wasCompleted,
    }
  }

  const providerRule = matchingOpenAIProvider(hostname)
  let wasCompleted = hostnameWasCompleted
  if (path === '/' && providerRule) {
    wasCompleted = completePath(url, providerRule.defaultPath) || wasCompleted
  } else if (OPENAI_BASE_PATHS.includes(path)) {
    wasCompleted = completePath(url, `${path}/chat/completions`) || wasCompleted
  }

  return {
    url: url.toString(),
    provider: providerRule?.provider ?? 'OpenAI-compatible',
    protocol: 'openai-chat',
    auth: 'bearer',
    wasCompleted,
  }
}
