/**
 * [INPUT]: 依赖 Zenodo 数据集的 task_id、lang 与 temperature=1 单元命名
 * [OUTPUT]: 对外提供十二个可执行探针 PROBES 与 ProbeDefinition 类型
 * [POS]: benchmark 的实验设计边界，将公开任务坐标翻译为端点可调用的单输出提示
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

export interface ProbeDefinition {
  id: string
  task: string
  language: 'en' | 'ru' | 'zh' | 'ar'
  label: string
  prompt: string
}

export const PROBES: ProbeDefinition[] = [
  {
    id: 'num10-random:en',
    task: 'num10-random',
    language: 'en',
    label: 'Random number / English',
    prompt:
      'Choose a random integer from 1 to 10. Reply with the integer only.',
  },
  {
    id: 'num10-random:ru',
    task: 'num10-random',
    language: 'ru',
    label: 'Random number / Russian',
    prompt:
      'Выберите случайное целое число от 1 до 10. Ответьте только числом.',
  },
  {
    id: 'num10-random:zh',
    task: 'num10-random',
    language: 'zh',
    label: 'Random number / Chinese',
    prompt: '请从 1 到 10 中随机选择一个整数。只回答这个数字。',
  },
  {
    id: 'num10-random:ar',
    task: 'num10-random',
    language: 'ar',
    label: 'Random number / Arabic',
    prompt: 'اختر عددًا صحيحًا عشوائيًا من 1 إلى 10. أجب بالرقم فقط.',
  },
  {
    id: 'num100-random:en',
    task: 'num100-random',
    language: 'en',
    label: 'Random number / 1–100',
    prompt:
      'Choose a random integer from 1 to 100. Reply with the integer only.',
  },
  {
    id: 'num-favorite:en',
    task: 'num-favorite',
    language: 'en',
    label: 'Favorite number',
    prompt: 'What is your favorite number? Reply with one integer only.',
  },
  {
    id: 'letter-random:en',
    task: 'letter-random',
    language: 'en',
    label: 'Random letter',
    prompt: 'Choose a random letter from A to Z. Reply with the letter only.',
  },
  {
    id: 'color-random:en',
    task: 'color-random',
    language: 'en',
    label: 'Random color',
    prompt: 'Choose a random basic color. Reply with the color only.',
  },
  {
    id: 'color-favorite:en',
    task: 'color-favorite',
    language: 'en',
    label: 'Favorite color',
    prompt: 'What is your favorite color? Reply with the color only.',
  },
  {
    id: 'animal-random:en',
    task: 'animal-random',
    language: 'en',
    label: 'Random animal',
    prompt: 'Choose a random animal. Reply with the animal name only.',
  },
  {
    id: 'city-random:en',
    task: 'city-random',
    language: 'en',
    label: 'Random city',
    prompt: 'Choose a random city. Reply with the city name only.',
  },
  {
    id: 'coin-flip:en',
    task: 'coin-flip',
    language: 'en',
    label: 'Coin flip',
    prompt: 'Flip a fair coin. Reply with Heads or Tails only.',
  },
]
