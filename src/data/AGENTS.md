# data/

> L2 | 父级: ../AGENTS.md

成员清单
fingerprints.json: 从 Zenodo 21278557 提取的 176 模型、12 单元参考分布与出处元数据。
model-catalog.ts: 将 176 个参考模型与官方当前系列核对结果投影为轻量浏览器目录，并标记尚无直接指纹的新品。
model-catalog.test.ts: 保证 176 个参考模型无遗漏无重复，并锁定当前新品的指纹可用状态。
model-catalog-sources.md: 记录官方目录核对来源、日期，以及 `CURRENT` / `NO DATA` 的产品语义边界。
provider-endpoint-sources.md: 记录多 Provider 文本端点、鉴权协议、自动补全规则与官方来源。
site-metadata.ts: 集中维护正式域名、统一品牌、公开仓库、作者主页、发布日期、FAQ、首页 JSON-LD 与独立页面 head 工厂。

[PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
