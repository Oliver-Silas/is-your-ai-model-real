# lib/

> L2 | 父级: ../AGENTS.md

成员清单
benchmark/: 与框架无关的探针定义、输出归一化和指纹评分。
provider-endpoint.ts: 纯函数识别 Provider、协议、鉴权方式并把已知 API 基址补全为文本生成端点，包含 APIMart 官网规范化与分享端点 query/hash 脱敏。
provider-endpoint.test.ts: 锁定 APIMart、OpenRouter、KIE、Anthropic、Google、Cohere、Azure、常见中转站、自定义 URL 与分享脱敏行为。

[PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
