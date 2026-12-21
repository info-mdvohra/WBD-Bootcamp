# Pre-Production LLMOps & Readiness Checklist

- [ ] **No Hardcoded Secrets:** All keys, regions, and model IDs loaded via `.env` / IAM roles; `.env.example` committed instead of `.env`.
- [ ] **Input & Output Guardrails:** PII redaction (email, SSN, phone) and prompt-injection checks run *before* invoking the LLM.
- [ ] **Golden Evaluation Set:** Minimum 15 curated `(question, ground_truth, expected_source)` pairs tested before every release.
- [ ] **Quality Gates:** RAGAS `faithfulness >= 0.85` and `answer_relevance >= 0.80`.
- [ ] **Observability (MLflow):** Latency (`latency_ms`), token usage (`total_tokens`), prompt version, and eval scores logged per run.
- [ ] **Governance:** Datasets, vector indexes, and models registered with RBAC in Databricks Unity Catalog.
