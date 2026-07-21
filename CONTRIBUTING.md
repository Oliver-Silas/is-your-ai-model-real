# Contributing

Thanks for helping improve Is Your AI Model Real?

## Before opening a change

- Search existing issues before filing a duplicate.
- Never include API keys, access tokens, private endpoint URLs, account IDs, or provider responses containing private data.
- Use synthetic credentials and example domains in tests and screenshots.
- Keep provider compatibility changes grounded in public API documentation.

## Development

```bash
npm install
npm run dev
```

Before submitting a pull request:

```bash
npm run lint
npm exec tsc -- --noEmit
npm test
npm run build
```

## Design boundaries

- Keep credential handling inside the server request lifecycle.
- Keep benchmark scoring independent from networking and UI state.
- Preserve conservative endpoint validation and explicit evidence limitations.
- Add regression tests for provider routing, response parsing, and scoring changes.
- Do not commit local design captures, deployment evidence, generated source images, `.env*`, or `.dev.vars*` files.

## Pull requests

Describe the user-visible behavior, the verification performed, and any effect on privacy or provider compatibility. Keep unrelated refactors out of focused fixes.
