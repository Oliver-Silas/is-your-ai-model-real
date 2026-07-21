# Model Catalog Sources

Checked on 2026-07-21 against provider-owned model catalogs:

- OpenAI: <https://developers.openai.com/api/docs/models>
- Anthropic: <https://platform.claude.com/docs/en/about-claude/models/overview>
- Google Gemini: <https://ai.google.dev/gemini-api/docs/models>
- DeepSeek: <https://api-docs.deepseek.com/quick_start/pricing/>
- Mistral: <https://docs.mistral.ai/models/overview>
- xAI: <https://docs.x.ai/developers/models>

Qwen, Moonshot, Z.ai, Meta, Amazon, ByteDance, MiniMax, NVIDIA, Xiaomi, and the remaining provider families are exposed from the published Zenodo reference catalog rather than guessed from marketing names.

`CURRENT` means the model is both in a current provider family and directly represented in the benchmark. `NO DATA` means the provider currently lists the model, but the Zenodo artifact does not contain an exact behavioral fingerprint. Those models can run probes and receive nearby matches, but cannot receive a direct identity verdict.
