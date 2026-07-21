# Security Policy

## Reporting a vulnerability

Please use the repository's private security advisory form:

<https://github.com/Oliver-Silas/is-your-ai-model-real/security/advisories/new>

Do not include API keys, access tokens, private endpoints, account identifiers, or unredacted provider responses in a public issue.

## Credential handling

The application accepts a temporary API key only for the active verification request. It does not persist credentials or test history. Upstream providers still receive the prompts, model ID, and credential required to serve the request, so their own security and retention policies apply.

Cloudflare deployment secrets must be configured with `wrangler secret put` or the Cloudflare dashboard. Local secrets belong in ignored `.dev.vars` or `.env.local` files. Values exposed to browser code, including analytics site identifiers, are public by nature and must never be treated as secrets.

The browser analytics script runs inside a sandboxed frame without same-origin access and is pinned with a SHA-384 Subresource Integrity hash. It receives only the parent URL after query parameters and fragments are removed, so it cannot inspect the verifier DOM, API key field, or parent storage. Updating the script hash requires a fresh review before deployment.
