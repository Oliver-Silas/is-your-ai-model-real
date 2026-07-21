# verification/

> L2 | 父级: ../AGENTS.md

成员清单
verification-panel.tsx: 管理一次性表单状态、API 请求与错误边界，接受 API 基址或完整端点，并把参考身份与供应商请求 ID 分离。
model-select.tsx: 提供覆盖当前系列与全部参考模型、可搜索、支持键盘导航且与 Signal Grid 同构的模型选择器。
progress-track.tsx: 将连接、探针、比较、报告阶段映射为可访问进度轨道。
verification-report.tsx: 展示 verdict、候选指纹、脱敏分享入口、观测详情与限制说明。
share-result-actions.tsx: 将评测结论与移除查询参数后的实际端点绘制为 1200×630 卡片，并提供图片复制、系统分享和 PNG 下载。
share-result-actions.test.ts: 锁定分享摘要包含公开评分与测试端点，且不泄露探针原文或上游模型别名。

[PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
