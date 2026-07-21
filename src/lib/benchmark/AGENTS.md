# benchmark/

> L2 | 父级: ../AGENTS.md

成员清单
types.ts: 定义探针输入、端点观测与可序列化验真报告契约。
probes.ts: 提供 12 个多语言单输出行为探针及公开数据集映射。
normalize.ts: 将端点文本压缩为可与参考分布比较的规范答案。
normalize.test.ts: 覆盖数字、字母、硬币与自由文本的归一化边界。
score.ts: 对观测计算负对数似然、候选排名与保守结论。
score.test.ts: 验证参考模型解析、候选输出和未知模型的保守降级。

[PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
