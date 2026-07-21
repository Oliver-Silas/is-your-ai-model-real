<p align="center">
  <img src="public/icon-192.png" width="112" height="112" alt="Is Your AI Model Real fingerprint icon">
</p>

<h1 align="center">Is Your AI Model Real?</h1>

<p align="center">
  Verify whether an AI API endpoint behaves like the model it claims to be.
</p>

<p align="center">
  <a href="https://isyouraimodelreal.com/"><strong>Open the verifier</strong></a>
  ·
  <a href="https://zenodo.org/records/21278557">Dataset</a>
  ·
  <a href="https://github.com/Oliver-Silas/is-your-ai-model-real/issues">Issues</a>
</p>

<p align="center">
  <img alt="License GPL-3.0" src="https://img.shields.io/badge/license-GPL--3.0-1f55d8">
  <img alt="TanStack Start" src="https://img.shields.io/badge/TanStack_Start-SSR-111311">
  <img alt="Cloudflare Workers" src="https://img.shields.io/badge/Cloudflare-Workers-f38020">
  <img alt="Tests 20 passing" src="https://img.shields.io/badge/tests-20_passing-178457">
</p>

<p align="center">
  <img src="public/og-image.png" width="760" alt="Is Your AI Model Real endpoint fingerprint verifier">
</p>

## Overview

Model names returned by an API are easy to rewrite. Behavioral patterns are harder to fake.

The verifier sends 12 compact probes to a text-generation endpoint, normalizes the responses, and compares them with 176 published behavioral fingerprints. It reports the closest references, the claimed model's rank, and the limits of the evidence instead of treating an API label as proof.

The catalog currently exposes 188 selectable model references. Models without direct fingerprint data can still be tested, but they receive an explicitly inconclusive report.

## Features

- Server-rendered verification flow with TanStack Start
- Searchable model catalog and custom endpoint model IDs
- OpenAI Chat Completions and Responses request formats
- Anthropic Messages, Google GenerateContent, Cohere Chat, and Azure OpenAI adapters
- Conservative completion of recognized API base URLs
- Public HTTPS validation and SSRF boundaries
- Twelve-probe behavioral scoring against versioned reference data
- Inspectable evidence reports with limitations and candidate matches
- Privacy-safe result cards with image copy, native sharing, and PNG download
- Cloudflare Workers deployment without a database

## Quick start

Requirements: Node.js 20 or newer and npm.

```bash
git clone https://github.com/Oliver-Silas/is-your-ai-model-real.git
cd is-your-ai-model-real
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000/).

## How it works

```text
Endpoint + temporary key
          |
          v
  Public HTTPS validation
          |
          v
  Provider request adapter
          |
          v
      12 short probes
          |
          v
 Normalize and score outputs
          |
          v
      Evidence report
```

1. The Worker validates and resolves the submitted endpoint.
2. A protocol adapter builds the provider-specific request.
3. Twelve short probes run in bounded batches.
4. Outputs are normalized into comparable task values.
5. The scoring core ranks 176 reference fingerprints.

Behavioral similarity is evidence, not cryptographic attestation. Routing, quantization, fine-tuning, system prompts, safety layers, and sampling behavior can all change the observed fingerprint.

## Endpoint formats

| Format             | Accepted input                                             |
| ------------------ | ---------------------------------------------------------- |
| OpenAI-compatible  | A recognized base URL or full `/chat/completions` endpoint |
| OpenAI Responses   | A full `/v1/responses` endpoint                            |
| Anthropic Messages | A base URL or full `/v1/messages` endpoint                 |
| Google Gemini      | A base URL or `generateContent` endpoint                   |
| Cohere Chat        | A base URL or `/v2/chat` endpoint                          |
| Azure OpenAI       | A full deployment URL including `api-version`              |

The claimed reference model and the provider's request model ID are separate fields. This keeps aliases and deployment names out of the identity comparison.

## Security and privacy

- Submitted API keys exist only for the active verification request.
- The application does not persist keys, responses, accounts, or test history.
- Keys are not written to analytics events or application logs.
- Shared result cards omit credentials, query parameters, and probe contents.
- Private and local network destinations are rejected server-side.
- The selected upstream provider still receives the prompts and credentials required for its request.

Use a restricted test key and rotate any credential that has been pasted into a public channel.

### Configuration boundary

This repository requires no runtime secret for its default deployment. Future server credentials must be stored with Cloudflare rather than committed:

```bash
npx wrangler secret put SECRET_NAME
```

Local secrets belong in `.dev.vars` or `.env.local`; both are ignored. Never expose a secret through a `VITE_*` variable because Vite embeds those values in browser assets.

Analytics script URLs and site IDs used by browser code are inherently public after rendering. They may be supplied through deployment configuration for operational separation, but they must not be treated as secrets. Private analytics API tokens must remain server-only Cloudflare secrets.

The current page-view script runs inside a sandboxed frame without same-origin access and is locked to an audited SHA-384 Subresource Integrity hash. It receives only the parent page URL after query parameters and fragments are removed; it cannot read the verifier DOM, API key field, or parent storage.

See [SECURITY.md](SECURITY.md) for vulnerability reporting.

## Architecture

```text
src/components/landing/       SSR-visible product sections
src/components/verification/  Form, progress, report, and sharing UI
src/data/                      Model catalog, metadata, and fingerprints
src/lib/benchmark/             Probe definitions, normalization, and scoring
src/lib/provider-endpoint.ts   Provider URL and protocol resolution
src/server/                    Request adapters and verification orchestration
src/routes/                    SSR pages and verification API route
public/                        Runtime icons, social image, sitemap, and llms.txt
```

The benchmark core is pure and does not access the network or credentials. Provider URL parsing is also pure. Only the server orchestration layer can combine a temporary key with an outbound request.

## Quality checks

```bash
npm run lint
npm exec tsc -- --noEmit
npm test
npm run build
```

## Deploy to Cloudflare

```bash
npx wrangler login
npm run deploy
```

`wrangler.jsonc` intentionally contains no personal account ID. Wrangler uses the authenticated account selected in the deployment environment.

## Dataset

Reference data is derived from [Single-token output distributions as behavioral fingerprints of large language models](https://doi.org/10.5281/zenodo.21278557), published under CC BY 4.0.

The archive includes task identifiers, outputs, and probability distributions, but not the original prompt text. This project reconstructs the published task definitions with transparent wording, so it is an experimental implementation rather than an exact reproduction of the research pipeline.

## Contributing

Bug reports and focused pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before proposing changes to the scoring boundary, provider adapters, or privacy model.

## License

Application source is licensed under [GNU GPL v3.0](LICENSE). Distributed modifications must remain available under the GPL terms. The behavioral fingerprint dataset retains its original CC BY 4.0 license.
