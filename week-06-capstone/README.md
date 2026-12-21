# Week 6 Capstone: Enterprise GenAI & Agentic AI Application

**Schedule:** Monday – Friday | **Commitment:** 4–5 Hours (Capstone Sprint & Demo Day)  
**Tech Stack:** Python • FastAPI • Docker • AWS Bedrock • LangGraph • FAISS / Databricks • MLflow  

---

## Capstone Tracks (Individual or Teams of 2–4)
- **Track A – Ad-Sales Campaign Optimizer (Flagship):** RAG over rate cards + multi-agent routing for campaign metrics and compliance checks.
- **Track B – Content Metadata & Rights Assistant:** RAG over licensing agreements and distribution windows with strict page citations.
- **Track C – Enterprise Knowledge Hub:** Cross-team HR/policy/technical assistant with MCP tools and PII guardrails.

## Quick Start (Local)
```bash
pip install -r requirements.txt
cp .env.example .env
uvicorn app:app --reload
```

Test the endpoints:
```bash
curl http://127.0.0.1:8000/health
curl -X POST http://127.0.0.1:8000/ask -H "Content-Type: application/json" -d '{"question": "What is the minimum Q4 CTV spend?"}'
```

## Run with Docker
```bash
docker build -t wbd-genai-capstone .
docker run --env-file .env -p 8000:8000 wbd-genai-capstone
```

## Run Automated Tests
```bash
pytest tests/test_api.py -v
```

## 100-Point Evaluation Rubric
| Evaluation Area | Weight |
| :--- | :--- |
| Problem understanding & architecture | 15% |
| RAG implementation | 20% |
| Agent & tool integration | 20% |
| Application functionality | 20% |
| Evaluation, security & guardrails | 15% |
| Documentation & presentation | 10% |
