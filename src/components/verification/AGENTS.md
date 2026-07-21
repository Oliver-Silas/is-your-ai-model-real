# verification/

> L2 | Parent: ../AGENTS.md

Member inventory
model-select.tsx: Provides a searchable, keyboard-accessible model selector covering current families and all references while matching the Signal Grid visual system.
progress-track.tsx: Maps connect, probe, compare, and report phases onto an accessible progress track.
share-result-actions.test.ts: Ensures shared summaries include public scoring and the tested endpoint without exposing probe text or upstream model aliases.
share-result-actions.tsx: Renders the verdict and query-free endpoint into a 1200x630 card with image copy, native sharing, and PNG download.
verification-panel.tsx: Owns one-time form state, API requests, and error boundaries; accepts API bases or full endpoints and separates reference identity from the provider request model ID.
verification-report.tsx: Displays the verdict, candidate fingerprints, redacted sharing entry point, observation details, and evidence limitations.

[PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
