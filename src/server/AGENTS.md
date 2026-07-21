# server/

> L2 | Parent: ../AGENTS.md

Member inventory
provider-adapter.test.ts: Verifies protocol authentication, request bodies, reasoning budgets, standard responses, and APIMart wrapped-response extraction without network access.
provider-adapter.ts: Builds OpenAI Chat and Responses, Anthropic, Google, Cohere, and Azure requests on the server and normalizes standard or `data`-wrapped responses and errors.
verify-model.ts: Validates public HTTPS endpoints, orchestrates bounded cross-provider probes, and passes the actual query/hash-free request endpoint to the pure scoring core.

[PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
