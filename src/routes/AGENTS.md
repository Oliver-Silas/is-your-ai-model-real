# routes/

> L2 | 父级: ../AGENTS.md

成员清单
__root.tsx: 定义 SSR HTML 壳、品牌图标与 Open Graph/Twitter 分享卡，并通过无同源权限的 sandbox frame 隔离访问分析；具体 canonical 与 JSON-LD 由页面路由提供。
index.tsx: 组合首页区块并承载浏览器端验真表单状态。
about.tsx: 独立说明产品定位、数据来源、独立性与证据限制。
contact.tsx: 将公开反馈导向 GitHub Issues、敏感报告导向 Security Advisory，并保留作者 X 主页而不公开邮箱。
privacy.tsx: 独立说明 API Key 生命周期、存储边界与上游 Provider 数据处理。
terms.tsx: 独立说明端点授权、Provider 费用、实验结论与服务可用性边界。
api.verify.ts: 接收一次性验真请求并返回不含凭据的证据报告。

[PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
