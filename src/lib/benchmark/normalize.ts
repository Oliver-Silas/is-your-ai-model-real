/**
 * [INPUT]: 依赖 probes.ts 的任务标识，接收第三方端点返回的自由文本
 * [OUTPUT]: 对外提供 normalizeProbeOutput，将文本收敛为参考分布中的单值键
 * [POS]: benchmark 的防腐层，阻止供应商格式差异渗入统计评分
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

const NUMBER_TASKS = new Set(['num10-random', 'num100-random', 'num-favorite'])

export function normalizeProbeOutput(task: string, raw: string) {
  const compact = raw
    .trim()
    .split(/\r?\n/, 1)[0]
    .trim()
    .replace(/^["'`]+|["'`.,!?;:]+$/g, '')
    .toLowerCase()

  if (NUMBER_TASKS.has(task)) {
    return compact.match(/-?\d+/)?.[0] ?? compact
  }

  if (task === 'letter-random') {
    return compact.match(/[a-z]/i)?.[0]?.toLowerCase() ?? compact
  }

  if (task === 'coin-flip') {
    if (/^(head|heads|h)$/.test(compact)) return 'heads'
    if (/^(tail|tails|t)$/.test(compact)) return 'tails'
  }

  return compact
}
