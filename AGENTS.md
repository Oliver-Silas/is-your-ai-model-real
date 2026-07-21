# Is Your AI Model Real? - AI 模型行为指纹验真站

TanStack Start + React 19 + TypeScript + Tailwind CSS 4 + Cloudflare Workers。

<directory>
src/ - SSR 页面、评测交互、服务端探针与基准数据边界。
public/ - favicon、manifest 与公开静态资源。
</directory>

<config>
package.json - npm 脚本、TanStack Start 与 Cloudflare Vite 依赖。
LICENSE - 应用源代码的 GNU GPL v3 copyleft 许可证，数据集继续遵循其原始 CC BY 4.0 条款。
CONTRIBUTING.md - 公开贡献流程、隐私边界、验证命令与变更约束。
SECURITY.md - 不依赖公开邮箱的私密漏洞报告渠道与凭据配置边界。
vite.config.ts - TanStack Start、React、Tailwind 与 Cloudflare SSR 插件组合。
wrangler.jsonc - 不绑定个人账户 ID 的 `realmodel-check` Worker 入口、当前兼容日期与 Node.js 运行时标志。
public/AGENTS.md - 品牌图标、社交分享图与 Web App Manifest 的静态资源地图。
</config>

## 架构决策

- 浏览器只收集临时凭据并展示进度；API Key 仅随一次 server function 请求进入 Worker 内存，不写日志、不持久化。
- 结果传播导出 verdict、评分、参考模型、排名、探针计数与移除 query/hash 后的实际请求端点；API Key、探针原文和上游私有别名不进入复制文本或 1200×630 分享卡。
- `src/lib/provider-endpoint.ts` 纯解析 Provider URL；`src/server/provider-adapter.ts` 隔离协议差异；`src/server/verify-model.ts` 只负责 SSRF 边界与探针编排，评分内核不接触网络。
- 模型选择使用项目内可搜索 listbox；导航与页脚只保留单层边界线，避免装饰导轨干扰主要操作。
- 首屏评测器拥有高于后续内容区的独立堆叠层，展开菜单始终覆盖后续文字而不被反向遮挡。
- 模型目录完整暴露 176 个可评分指纹，并把官方当前系列置顶；缺少直接指纹的新品仍可运行探针，但报告必须显示 `No direct fingerprint yet`，禁止伪造身份结论。
- `Claimed model` 只描述要验证的参考身份；可见的 `Custom endpoint model ID` 独立覆盖实际请求字段，兼容供应商别名、部署 ID 与非标准命名而不污染评分目标。
- 端点字段同时接受基址和完整地址：已知 OpenAI-compatible Provider 自动补全 Chat Completions，APIMart 官网地址规范化到 API 主机并解包 `data` 响应，KIE 按模型选择 Chat、Messages 或 Responses 路径，并原生适配 Anthropic Messages、OpenAI Responses、Google GenerateContent、Cohere Chat 与 Azure API Key；AWS Bedrock 因 SigV4 凭据模型不同而明确拒绝。
- 推理模型使用 128-token 探针预算；DeepSeek V4、GLM 5.2 与 MiniMax M3 优先关闭可选 thinking，避免 16-token 限额被隐藏推理耗尽而产生假失败。
- Hero 顶部只展示可验证的产品事实；装饰性经纬度已替换为链接至数据集的 `176 model fingerprints` 基准入口。
- 搜索结果、浏览器标签、主屏安装与社交分享统一使用 REALMODEL 指纹扫描视觉；域名与品牌事实集中在 `src/data/site-metadata.ts`。
- GitHub 仓库公开发布，页头与页脚以 GitHub 图标提供稳定的源代码入口；页脚同时保留作者 X 署名。
- 公开仓库不提交本地设计审查截图、生成母版、部署证据、个人 Cloudflare 账户信息或脚手架临时元数据；只保留运行时真正引用的品牌资产。
- 运行时私密配置只允许进入 Cloudflare Secrets；浏览器分析 ID 是公开值，分析脚本被限制在无同源权限的 sandbox frame，并以 SHA-384 SRI 固定内容，只接收移除 query/hash 的父页面 URL。
- SEO 与 GEO 统一以 `https://isyouraimodelreal.com/` 为首页 canonical；SSR 输出 WebSite、Organization、WebApplication 与 FAQPage JSON-LD，About、Contact、Privacy、Terms 使用各自 canonical 并进入 sitemap 与 llms.txt。
- 发布数据集未附原始 prompt 文本，站点明确把当前探针标记为基于任务定义复刻的实验性评测，禁止伪装成论文原样复现。

[PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
