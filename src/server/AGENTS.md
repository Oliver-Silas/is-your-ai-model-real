# server/

> L2 | 父级: ../AGENTS.md

成员清单
provider-adapter.ts: 在服务端构造 OpenAI Chat/Responses、Anthropic、Google、Cohere、Azure 请求，并归一化标准或 `data` 包装响应与错误。
provider-adapter.test.ts: 不触网验证各协议鉴权、请求体、推理预算、标准响应与 APIMart 包装响应的文本提取。
verify-model.ts: 校验公共 HTTPS 端点，编排跨 Provider 限时探针，并把移除 query/hash 的实际请求端点交给纯评分内核。

[PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
