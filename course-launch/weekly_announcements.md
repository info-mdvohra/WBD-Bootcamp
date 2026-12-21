# Welcome & Weekly Milestone Announcements (Udemy / LMS)

Copy and schedule these messages for cohort kickoffs or automated Udemy educational announcements.

---

## Welcome Message (Day 0)
**Subject:** Welcome to the WBD GenAI & Agentic AI Bootcamp! (Start Here)  
Welcome! Before jumping into Week 1, please spend 15 minutes completing `course-launch/00_environment_setup.md` (Python, `.venv`, and `.env` setup). If you hit any setup error, check `course-launch/troubleshooting_faq.md` or drop your traceback in Q&A. Let's build!

---

## Week 1 Kickoff: GenAI & LLM Fundamentals
This week you'll move from LLM basics to building a working AWS Bedrock `converse()` CLI chatbot and strict JSON extractor. Focus on **temperature=0.0** for deterministic outputs and complete `week-01/labs/lab1_starter.py` + `week1_quiz.md` by Friday!

## Week 2 Kickoff: Embeddings, Vector DBs & Enterprise RAG
Time to ground LLMs in private enterprise PDFs! This week you'll chunk `ad_rate_card_2026.pdf`, generate Amazon Titan V2 embeddings, store them in FAISS, and ship a Q&A assistant that returns exact `[Source: filename, p.X]` citations.

## Week 3 Kickoff: AI Agents & Tool Calling
This week we move from static chains to autonomous ReAct agents! You'll write `@tool` functions (`lookup_campaign` and `calculate_cpm`), bind them to Bedrock, and watch the agent decide which tool to call next.

## Week 4 Kickoff: LangGraph Multi-Agent Systems & MCP
Welcome to Week 4! You'll orchestrate a Researcher → Analyst → Writer team using **LangGraph** `StateGraph` and build your first custom Python **Model Context Protocol (MCP)** server (`mcp_inventory_server.py`).

## Week 5 Kickoff: Evaluation, Guardrails & LLMOps
Prototype to production! This week you'll benchmark against a 15-question golden dataset (`golden_eval_set.json`), block prompt injections and mask email PII *before* calling Bedrock, and log latency/tokens in **MLflow**.

## Week 6 Kickoff: Capstone Sprint & Demo Day
Final week! Wrap your pipeline in **FastAPI**, containerize it with **Docker**, run `pytest tests/test_api.py -v`, and prepare your 10-minute live demo using the 100-point rubric (`course-launch/capstone_grading_sheet.md`).
