# WBD – GenAI & Agentic AI Bootcamp (3-Week Self-Paced Format)

**InfoServices Internal & Self-Paced Bootcamp • 2-Week Core Track + Optional Week 3 Capstone • Tech & Non-Tech Friendly**  
*Prepared by Mohammad Vohra, AI Engineer • AI for everyone*

Welcome to the **WBD – GenAI & Agentic AI Bootcamp**. All **9 parts, 38 lessons, 9 quizzes, and 109 downloadable resources** are preserved intact and cleanly paced into a **compact 3-week self-paced program** (with a **2-week Core / No-Code option**).

> **Interactive Web Tutorial Portal:** Open **[docs/index.html](docs/index.html)** locally or visit the live deployment (**[wbd-genai-agentic-bootcamp.onrender.com](https://wbd-genai-agentic-bootcamp.onrender.com)**) for the full **3-week, 9-part, 38-lesson** interactive reader, live Guardrailed AI Playground, and Downloads Hub!  
> **Start Here:** See the complete 3-week module map in **[CURRICULUM_INDEX.md](CURRICULUM_INDEX.md)**  
> **New to Python/Setup?** Follow **[course-launch/00_environment_setup.md](course-launch/00_environment_setup.md)**

---

## 3-Week Progressive Learning Path (All Content Preserved)

| Week | Parts & Focus | Audience | Repo Folders |
| :---: | :--- | :--- | :--- |
| **Week 1** | **Parts 1–2:** GenAI & Agentic AI Foundations (`M1`–`M3`, No-Code) + Python/Pydantic Setup + AWS Bedrock `converse()` & CLI Chatbot | Everyone (No-Code + Guided Code) | [`week-00-python-and-setup/`](week-00-python-and-setup/README.md) · [`week-01/`](week-01/README.md) |
| **Week 2** | **Parts 3–5:** Enterprise RAG (Titan V2, FAISS / Databricks VS), LangChain ReAct Agents, LangGraph Multi-Agent & FastMCP Server | **2-Week Core Completes Here** | [`week-02/`](week-02/README.md) · [`week-03/`](week-03/README.md) · [`week-04/`](week-04/README.md) |
| **Week 3** | **Parts 6–9:** Loop Engineering, PII & Bedrock Guardrails, RAGAS, Unity Catalog, MLflow, AWS Bedrock Cloud Stack (IAM, Streaming, S3 KB, Lambda, ECR/ECS), 3 Mini-Projects & FastAPI/Docker Capstone | Builder / Optional Capstone Track | [`week-05/`](week-05/README.md) · [`aws-bedrock-deep-dive/`](aws-bedrock-deep-dive/README.md) · [`projects/`](projects/README.md) · [`week-06-capstone/`](week-06-capstone/README.md) |

*(Existing folder names `week-00` through `week-06-capstone` are kept unchanged so no links, downloads, or tests break.)*

---

## Deploy Everything on Render (Unified Portal + Live AI Playground + Downloads)

This repository includes a complete **Render Blueprint** ([`render.yaml`](render.yaml)) and unified FastAPI app ([`server.py`](server.py)) that deploys **everything together as one live web application**:
- Interactive **9-Part, 38-Lesson Tutorial Portal** with 9 Section Quizzes (`/`)
- Live **Guardrailed AI Playground** (`/api/ask` — runs in Grounded WBD Demo Mode immediately, and automatically switches to live **AWS Bedrock Converse** when you add AWS credentials)
- **Resource & Downloads Hub** (`/downloads/...` — all 109 slides, notebooks, labs, AWS scripts, datasets & PDFs)

### Steps to Deploy on Render.com (Free Tier)
1. Go to [dashboard.render.com](https://dashboard.render.com/) → click **New +** → **Blueprint** (or **Web Service**).
2. Connect your GitHub repo **`info-mdvohra/WBD-Bootcamp`** (branch `main`).
3. Render automatically reads **`render.yaml`** (`buildCommand: pip install -r requirements-render.txt`, `startCommand: uvicorn server:app --host 0.0.0.0 --port $PORT`, `healthCheckPath: /api/health`).
4. *(Optional for live AWS Bedrock calls)* In Render **Environment**, add `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY`. Without them, the AI Playground still works cleanly in Grounded WBD Demo Mode!
5. Click **Apply / Create Web Service** — your unified bootcamp portal will be live in ~1 minute.

### Run Unified App Locally
```bash
pip install -r requirements-render.txt
uvicorn server:app --reload --port 8000
# Open http://127.0.0.1:8000
```

---

## Quick Local Lab Setup (All Weeks)
```bash
python -m venv .venv
# Windows PowerShell: .venv\Scripts\Activate.ps1
# macOS / Linux:      source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
```
