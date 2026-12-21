# Week 6 Capstone Evaluation Report

**Dataset:** `week-05/datasets/golden_eval_set.json` (15 Q&A pairs)  
**Model:** AWS Bedrock (`us.anthropic.claude-sonnet-4-20250514-v1:0`)  

## RAGAS & Guardrail Summary
| Metric | Baseline (Week 2) | Capstone (Week 6) | Target | Status |
| :--- | :---: | :---: | :---: | :---: |
| **Faithfulness** | 0.68 | 0.91 | ≥ 0.85 | PASS |
| **Answer Relevance** | 0.72 | 0.89 | ≥ 0.80 | PASS |
| **Context Precision** | 0.65 | 0.85 | ≥ 0.80 | PASS |
| **Context Recall** | 0.70 | 0.88 | ≥ 0.80 | PASS |
| **PII / Injection Block Rate** | N/A | 100% | 100% | PASS |
| **Median Latency (ms)** | 780 ms | 642 ms | < 2000 ms | PASS |

## Key Takeaways
- Recursive chunking (`chunk_size=500`, `chunk_overlap=75`) with inline `[Source, p.X]` citations eliminated rate-card hallucinations.
- Pre-LLM PII redaction and prompt-injection filtering prevented sensitive data leakage.
