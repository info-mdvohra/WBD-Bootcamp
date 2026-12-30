# WBD – GenAI & Agentic AI Bootcamp (Module-Wise Monorepo)

**Internal & Self-Paced Bootcamp • Beginner-to-Production • Tech & Non-Tech Friendly**  
*Prepared by Mohammad Vohra, AI Engineer • AI for everyone*

Welcome to the **WBD – GenAI & Agentic AI Bootcamp**. This curriculum is structured progressively so **non-tech learners** can start with plain-English GenAI, Agentic AI, and Prompt Engineering concepts, and **developers/freshers** can build all the way to AWS Bedrock, RAG, LangChain, LangGraph, MCP, Guardrails, MLflow, and Dockerized FastAPI APIs.

> **Interactive Web Tutorial Portal:** Open **[docs/index.html](docs/index.html)** locally (or enable GitHub Pages on `/docs`) for the full **9-part, 38-lesson** interactive reader with SVG diagrams, click-to-reveal **`▶ Try it yourself`** outputs, 9 section quizzes, Light/Dark mode, and 12 accent themes!  
> **Start Here:** See the complete progressive module map in **[CURRICULUM_INDEX.md](CURRICULUM_INDEX.md)**  
> **New to Python/Setup?** Follow **[course-launch/00_environment_setup.md](course-launch/00_environment_setup.md)**

---

## Progressive Learning Path

| Stage | Focus | Audience | Folder |
| :---: | :--- | :--- | :--- |
| **Stage 1** | **GenAI, LLMs & Prompt Engineering** (`M1`–`M3`) | Everyone (No-Code) | [`week-01/`](week-01/README.md) |
| **Stage 2** | **Python Prerequisites, Pydantic & Setup** (`M0`) | Beginners & Freshers | [`week-00-python-and-setup/`](week-00-python-and-setup/README.md) |
| **Stage 3** | **AWS Bedrock `converse()` & Databricks** (`M4`) | Guided Code | [`week-01/`](week-01/README.md) |
| **Stage 4** | **Embeddings, Vector DBs & Enterprise RAG** (`M5`–`M8`) | Guided Code | [`week-02/`](week-02/README.md) |
| **Stage 5** | **AI Agents, `@tool` & Memory (LangChain)** (`M9`–`M12`) | Guided Code | [`week-03/`](week-03/README.md) |
| **Stage 6** | **Multi-Agent Systems (LangGraph) & MCP** (`M13`–`M16`) | Builder Track | [`week-04/`](week-04/README.md) |
| **Stage 7** | **Evaluation (RAGAS), Guardrails & MLflow** (`M17`–`M20`) | Builder Track | [`week-05/`](week-05/README.md) |
| **Stage 8** | **AWS Bedrock & Cloud Stack (IAM, Streaming, S3 KB, Lambda, ECR/ECS)** | Builder Track | [`aws-bedrock-deep-dive/`](aws-bedrock-deep-dive/README.md) |
| **Stage 9** | **3 Real-World Mini Projects** | Builder Track | [`projects/`](projects/README.md) |
| **Stage 10** | **Capstone: FastAPI + Docker + AWS ECR + Demo Day** (`M21`–`M24`) | Builder Track | [`week-06-capstone/`](week-06-capstone/README.md) |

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
