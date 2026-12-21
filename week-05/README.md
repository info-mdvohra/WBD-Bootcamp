# Week 5: Enterprise GenAI, Evaluation (RAGAS), Guardrails & LLMOps

**Schedule:** Monday – Friday | **Commitment:** 4–5 Hours (Core Track)  
**Tech Stack:** Python • RAGAS • AWS Bedrock Guardrails • Databricks Unity Catalog • MLflow  

---

## Core Objective & Friday Deliverable
- **Objective:** Evaluate RAG and agent quality using RAGAS & LLM-as-a-Judge, harden inputs/outputs with AWS Bedrock Guardrails, understand Databricks Unity Catalog governance, and log traces/costs in MLflow.
- **Deliverable (Due Friday):** An evaluated and monitored GenAI script featuring a golden test set, input PII/prompt-injection protection, and MLflow run logging for latency, tokens, and quality scores (`labs/lab5_starter.py`).

## Weekly Schedule (Mon–Fri)
| Day | Activity | Duration | Outcome |
| :--- | :--- | :--- | :--- |
| **Monday** | Modules 17 & 18 (RAGAS & Bedrock Guardrails) | 1–1.5 hrs | Faithfulness, relevance, PII & injection defense |
| **Tuesday** | Modules 19 & 20 (Security, Unity Catalog & MLflow) | 1–1.5 hrs | Governance, lineage & LLMOps metrics |
| **Wednesday** | Group Meetup #5 (Doubt Clearing) | 30–45 min | Fix guardrail configs & MLflow local logs |
| **Thursday** | Expert-Led Technical Session | 60–90 min | Live red-teaming, eval run & MLflow UI tour |
| **Friday** | Hands-on Lab 5 + Week 5 Quiz | 1–2 hrs | Push `lab5_starter.py` & score ≥ 7/10 on quiz |

## Prerequisites & Setup
```bash
pip install boto3 python-dotenv mlflow ragas
```
Run `mlflow ui` from `week-05/` to inspect logged runs in your browser.
