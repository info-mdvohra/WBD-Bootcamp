# WBD – GenAI & Agentic AI Bootcamp (6-Week Monorepo)

**Internal Employee Training • 6-Week Bootcamp • Mon–Fri Schedule**  
*Prepared by Mohammad Vohra, AI Engineer • AI for everyone*

Welcome to the complete **WBD – GenAI & Agentic AI Bootcamp** repository. This 6-week curriculum takes participants (developers, freshers, and mixed WBD teams) from LLM fundamentals and prompt engineering all the way to RAG, tool-calling agents, LangGraph multi-agent orchestration, MCP servers, RAGAS evaluation, Bedrock Guardrails, MLflow observability, and a containerized FastAPI Capstone.

---

## Bootcamp Roadmap

| Week | Focus Area | Key Technologies | Friday Deliverable | Folder |
| :--- | :--- | :--- | :--- | :--- |
| **Week 1** | Generative AI & LLM Fundamentals | Python 3.10+, AWS Bedrock (`converse`), Databricks | CLI Chatbot + JSON Extractor | [`week-01/`](week-01/README.md) |
| **Week 2** | Embeddings, Vector DBs & Enterprise RAG | LangChain, Bedrock Titan V2, FAISS / Databricks VS | Source-Cited PDF RAG Q&A | [`week-02/`](week-02/README.md) |
| **Week 3** | AI Agents & Tool Calling | LangChain `@tool`, Pydantic, ReAct Loop | Campaign Lookup + CPM Agent | [`week-03/`](week-03/README.md) |
| **Week 4** | Multi-Agent Systems & MCP | LangGraph `StateGraph`, FastMCP | Supervisor/Specialist + MCP Server | [`week-04/`](week-04/README.md) |
| **Week 5** | Evaluation, Guardrails & LLMOps | RAGAS, Bedrock Guardrails, Unity Catalog, MLflow | Guardrailed & MLflow-Logged App | [`week-05/`](week-05/README.md) |
| **Week 6** | Capstone Project & Deployment | FastAPI, Docker, Pytest | Containerized GenAI API + Demo | [`week-06-capstone/`](week-06-capstone/README.md) |

---

## Quick Setup (All Weeks)

1. **Create a Python 3.10+ virtual environment:**
   ```bash
   python -m venv .venv
   # Windows PowerShell:
   .venv\Scripts\Activate.ps1
   # macOS/Linux:
   source .venv/bin/activate
   ```

2. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Configure environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your AWS Bedrock sandbox region & model IDs
   ```

4. **Weekly Schedule (Mon–Fri Only):**
   - **Monday:** Self-paced recorded lessons (2 modules)
   - **Tuesday:** Self-paced recorded lessons (2 modules)
   - **Wednesday:** Group Meetup (Doubt Clearing & Setup Help)
   - **Thursday:** Expert-Led Technical Session (Live Coding & WBD Use Case)
   - **Friday:** Hands-on Lab + Weekly Quiz Submission (7/10 pass)
