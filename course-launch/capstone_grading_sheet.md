# Week 6 Capstone: 100-Point Evaluation & Self-Review Sheet

**Team / Learner Name:** ___________________________  
**Capstone Track:** [ ] Track A (Ad-Sales)  [ ] Track B (Content Rights)  [ ] Track C (Enterprise Knowledge Hub)

| Evaluation Area | Max Points | Score | Reviewer Checklist |
| :--- | :---: | :---: | :--- |
| **1. Problem Understanding & Architecture** | **15** | ___ | Clear scope, `docs/architecture.png`, sensible component choices |
| **2. RAG Implementation** | **20** | ___ | Accurate chunking (`500/75`), vector search, inline `[Source, p.X]` citations |
| **3. Agent & Tool Integration** | **20** | ___ | Working tool calling / LangGraph routing & graceful error handling |
| **4. Application Functionality** | **20** | ___ | End-to-end working FastAPI (`/health`, `/ask`) or Streamlit + Docker demo |
| **5. Evaluation, Security & Guardrails** | **15** | ___ | Zero hardcoded keys (`.env.example`), PII/injection checks, `eval/eval_report.md` |
| **6. Documentation & Presentation** | **10** | ___ | Clear `README.md`, `pytest` passing, 10-min demo + Q&A clarity |
| **TOTAL** | **100** | **___** | **Pass Threshold: 70 / 100** |

## Pre-Demo Graduation Checklist
- [ ] All core modules (Weeks 1–6) and Labs 1–5 completed
- [ ] Repository pushed with zero hardcoded AWS/Databricks keys
- [ ] `pytest tests/test_api.py -v` passes
- [ ] Backup demo video recorded alongside live slides
