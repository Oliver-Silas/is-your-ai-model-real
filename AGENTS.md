# Is Your AI Model Real? - AI Model Behavioral Fingerprint Verifier

TanStack Start + React 19 + TypeScript + Tailwind CSS 4 + Cloudflare Workers.

<directory>
src/ - SSR pages, verification interactions, server-side probes, and benchmark data boundaries.
public/ - Favicons, manifest, analytics isolation frame, and public static assets.
</directory>

<config>
package.json - npm scripts and TanStack Start, Cloudflare, and Vite dependencies.
LICENSE - GNU GPL v3 copyleft license for application source; the dataset retains its original CC BY 4.0 terms.
CONTRIBUTING.md - Public contribution flow, privacy boundaries, verification commands, and change constraints.
SECURITY.md - Private vulnerability reporting channel and credential configuration boundaries without a public email address.
vite.config.ts - TanStack Start, React, Tailwind, and Cloudflare SSR plugin composition.
wrangler.jsonc - `realmodel-check` Worker entry, compatibility date, and Node.js runtime flags without a personal account ID.
public/AGENTS.md - Static asset map for brand icons, social image, analytics isolation, and the Web App Manifest.
</config>

## Language Policy

- English is the default language for documentation, architecture maps, code comments, issue and pull-request text, release notes, and Git commit subjects and bodies.
- Preserve non-English text only when it is required product copy, source data, a proper name, or a fixed external protocol marker.
- New or rewritten commits must use concise imperative English and follow Conventional Commits when practical.

## Architecture Decisions

- The browser only collects temporary credentials and displays progress. An API key enters Worker memory for one server-function request and is never logged or persisted.
- Shared results include the verdict, score, reference model, rank, probe count, and actual request endpoint with query and hash removed. API keys, probe text, and private upstream aliases never enter copied text or 1200x630 share cards.
- `src/lib/provider-endpoint.ts` performs pure provider URL parsing. `src/server/provider-adapter.ts` isolates protocol differences. `src/server/verify-model.ts` owns SSRF boundaries and probe orchestration, while the scoring core never accesses the network.
- Model selection uses a searchable in-project listbox. Navigation and footer use a single boundary line so decorative guides do not interfere with the primary workflow.
- The first-viewport verifier has its own stacking layer above later content, ensuring the expanded model menu always covers downstream text.
- The model catalog exposes all 176 scoreable fingerprints and places current official model families first. Models without a direct fingerprint may still run probes, but their report must display `No direct fingerprint yet` and must not claim identity.
- `Claimed model` describes the reference identity being tested. The visible `Custom endpoint model ID` independently overrides the request field for provider aliases, deployment IDs, and nonstandard slugs without contaminating the scoring target.
- The endpoint field accepts base URLs and full endpoints. Known OpenAI-compatible providers receive Chat Completions completion, APIMart homepage URLs normalize to the API host and unwrap `data` responses, KIE selects Chat, Messages, or Responses by model, and native adapters cover Anthropic Messages, OpenAI Responses, Google GenerateContent, Cohere Chat, and Azure API Key authentication. AWS Bedrock is rejected because its SigV4 credential model is incompatible.
- Reasoning models receive a 128-token probe budget. DeepSeek V4, GLM 5.2, and MiniMax M3 disable optional thinking where supported so hidden reasoning does not consume a 16-token response budget and create false failures.
- The hero displays only verifiable product facts. Decorative coordinates were replaced with a `176 model fingerprints` benchmark link to the dataset.
- Search results, browser tabs, installed app icons, and social previews share the REALMODEL fingerprint visual. Domain and brand facts live in `src/data/site-metadata.ts`.
- The public GitHub repository is linked from header and footer icons. The footer also keeps the creator's X attribution.
- The public repository excludes local design-review captures, generated source artwork, deployment evidence, personal Cloudflare account data, and scaffold metadata. Only runtime assets that are actually referenced remain.
- Runtime secrets belong only in Cloudflare Secrets. The browser analytics ID is public; its script runs in a sandboxed frame without same-origin access, is pinned by SHA-384 SRI, and receives only the parent URL with query and hash removed.
- SEO and GEO use `https://isyouraimodelreal.com/` as the homepage canonical. SSR emits WebSite, Organization, WebApplication, and FAQPage JSON-LD. About, Contact, Privacy, and Terms have their own canonicals and appear in the sitemap and llms.txt.
- The published dataset does not include original prompt text. The site identifies the current probes as an experimental reconstruction of the task definitions and must never present them as an exact reproduction of the paper pipeline.

[PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
