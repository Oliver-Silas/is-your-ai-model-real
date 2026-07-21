# benchmark/

> L2 | Parent: ../AGENTS.md

Member inventory
normalize.test.ts: Covers numeric, letter, coin-flip, and free-text normalization boundaries.
normalize.ts: Compresses endpoint text into canonical answers comparable with reference distributions.
probes.ts: Provides 12 multilingual single-output behavioral probes and their public dataset mappings.
score.test.ts: Verifies reference model parsing, candidate output, and conservative fallback for unknown models.
score.ts: Computes negative log likelihood, candidate rankings, and conservative conclusions from observations.
types.ts: Defines probe inputs, endpoint observations, and serializable verification report contracts.

[PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
