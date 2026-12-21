# Week 1 Assessment — Instructor Answer Key

> **Instructor Only:** Keep separate from learner distribution.

1. **B** â€” Traditional ML predicts/classifies, while GenAI creates new content.
2. **B** â€” Subword tokenizers split longer/rarer words into common chunks.
3. **B** â€” `bedrock-runtime`
4. **C** â€” Unified schema across models (swap `modelId` without changing code).
5. **A** â€” `0.0` (deterministic output).
6. **True**
7. **False** â€” `maxTokens` is only an upper limit, not a target length.
8. **False** â€” Bedrock APIs are stateless; your application must pass `history[]`.
9. **Any two:** Data privacy/residency, customization/fine-tuning, predictable self-hosted costs, avoiding vendor lock-in.
10. Tighten the system prompt to forbid markdown fences/preamble **and** strip markdown fences defensively in Python before `json.loads()` (or use structured tool calling in Week 3).
