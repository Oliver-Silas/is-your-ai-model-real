/**
 * [INPUT]: 依赖正式域名、产品事实与首页 FAQ 文案
 * [OUTPUT]: 对外提供统一品牌、正式域名、公开仓库、作者主页、SEO 日期、FAQ、首页 JSON-LD 与独立页面 head 工厂
 * [POS]: data 的站点事实单一来源，防止 SSR metadata、JSON-LD 与可见文案发生漂移
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

export const SITE_URL = 'https://isyouraimodelreal.com'
export const REPOSITORY_URL =
  'https://github.com/Oliver-Silas/is-your-ai-model-real'
export const CREATOR_X_URL = 'https://x.com/elior_maker'
export const SITE_NAME = 'REALMODEL'
export const PAGE_TITLE = 'REALMODEL — Is Your AI Model Real?'
export const PAGE_DESCRIPTION =
  'Test an AI API endpoint against 176 published behavioral fingerprints. Supports OpenAI-compatible, Anthropic, Gemini, Cohere, and Azure request formats.'
export const PUBLISHED_DATE = '2026-07-21'
export const MODIFIED_DATE = '2026-07-21'

export const FAQ_ITEMS = [
  {
    question: 'Does this prove a model’s identity?',
    answer:
      'No. It provides behavioral evidence. A high match means the endpoint’s sampled behavior is consistent with a reference fingerprint, not that the model binary has been cryptographically attested.',
  },
  {
    question: 'Do you store my API key?',
    answer:
      'No. The key is sent to the server only for the active verification request, held in memory, and never written to a database, analytics event, or log by this application.',
  },
  {
    question: 'Which endpoints work?',
    answer:
      'Public HTTPS base URLs or full endpoints using OpenAI Chat Completions or Responses, Anthropic Messages, Google GenerateContent, or Cohere Chat. Known provider and KIE model paths are completed automatically; Azure requires its full deployment URL.',
  },
  {
    question: 'Why can a genuine model look different?',
    answer:
      'Quantization, system prompts, fine-tuning, provider routing, safety layers, and sampling behavior can all shift the observed fingerprint. The report calls these factors out rather than hiding them.',
  },
  {
    question: 'How much will a test cost?',
    answer:
      'The test makes twelve short requests. Standard models use a 16-token cap; reasoning models receive up to 128 tokens so their hidden reasoning does not consume the final answer. Your provider sets the exact price.',
  },
] as const

export const HOME_STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/icon-512.png`,
      sameAs: [REPOSITORY_URL, CREATOR_X_URL],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: 'Is Your AI Model Real?',
      url: `${SITE_URL}/`,
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en',
    },
    {
      '@type': 'WebApplication',
      '@id': `${SITE_URL}/#application`,
      name: SITE_NAME,
      headline: 'Is Your AI Model Real?',
      description: PAGE_DESCRIPTION,
      url: `${SITE_URL}/`,
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Any',
      author: { '@id': `${SITE_URL}/#organization` },
      isPartOf: { '@id': `${SITE_URL}/#website` },
      isBasedOn: 'https://doi.org/10.5281/zenodo.21278557',
      datePublished: PUBLISHED_DATE,
      dateModified: MODIFIED_DATE,
      inLanguage: 'en',
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: FAQ_ITEMS.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
}

export function pageHead(path: string, title: string, description: string) {
  const url = `${SITE_URL}${path}`
  return {
    meta: [
      { title: `${title} — ${SITE_NAME}` },
      { name: 'description', content: description },
      { property: 'og:title', content: `${title} — ${SITE_NAME}` },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { name: 'twitter:title', content: `${title} — ${SITE_NAME}` },
      { name: 'twitter:description', content: description },
    ],
    links: [{ rel: 'canonical', href: url }],
  }
}
