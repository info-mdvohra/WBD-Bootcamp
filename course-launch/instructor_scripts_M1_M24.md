# Instructor Voiceover Scripts & Live Demo Runbooks (Modules 1–24)

Use this guide when recording the self-paced video lessons and running Thursday live coding demos. Each module follows a **Hook → Concept → Demo Cue → Key Takeaway** structure.

---

## Week 1: GenAI & LLM Fundamentals (`M1`–`M4`)
- **M1 (`M1_Intro_to_GenAI.pptx`):** Contrast *Discriminative* (predict/classify) vs. *Generative* (create new text/JSON/code). Show how one foundation model steered by prompts replaces brittle regex/NLP pipelines. Highlight WBD ad-brief summarization.
- **M2 (`M2_Understanding_LLMs.pptx`):** Walk through the 6-step Transformer flow (no heavy math). Emphasize `1 token ≈ 0.75 English words`, context windows (`input + output`), and why `temperature=0.0` is used for JSON while `0.7–0.9` is for brainstorming.
- **M3 (`M3_Prompt_Engineering.pptx`):** Teach the 5-part prompt anatomy (Role, Task, Context, Format, Constraints). Show zero-shot vs. few-shot, Chain-of-Thought, and strict JSON prompting.
- **M4 (`M4_Bedrock_and_Databricks.pptx`):** Explain why we standardize on `client.converse()` (swap `modelId` without changing code) and preview Databricks Unity Catalog + Mosaic AI.
- **Thursday Live Demo Runbook:** Run `lab1_solution.py`, intentionally trigger a `JSONDecodeError` with markdown fences, show defensive fence stripping, and compare `temperature=0.0` vs `0.9` in `01_bedrock_basics.ipynb`.

---

## Week 2: Embeddings, Vector DBs & Enterprise RAG (`M5`–`M8`)
- **M5 (`M5_Embeddings_and_Vector_DBs.pptx`):** Explain dense vectors and cosine similarity (0 to 1). Emphasize using the *same* embedding model for indexing and querying, plus metadata filters (`year=2026`).
- **M6 (`M6_Core_RAG_Pipeline.pptx`):** Separate the offline **Indexing Pipeline** from the online **Query Pipeline**. Show why 15% chunk overlap (`chunk_size=500, chunk_overlap=75`) prevents lost sentences.
- **M7 (`M7_Advanced_RAG_Concepts.pptx`):** Cover chunk tuning, hybrid search (BM25 + vector for exact IDs), reranking Top-K *after* initial retrieval, and common failure modes (scanned PDFs, stale indexes).
- **M8 (`M8_Enterprise_RAG_Platforms.pptx`):** Compare Managed RAG (Bedrock Knowledge Bases = fast setup) vs. Custom RAG (LangChain + FAISS/Databricks VS = full control).
- **Thursday Live Demo Runbook:** Run `lab2_solution.py` against `ad_rate_card_2026.pdf`, verify `[Source: ..., p.3]` citation, then show how `chunk_size=100` breaks context vs `chunk_size=500`.

---

## Week 3: AI Agents & Tool Calling (`M9`–`M12`)
- **M9 (`M9_Intro_to_Agentic_AI.pptx`):** Contrast fixed Chains vs. dynamic Agents. Introduce the **ReAct loop** (`Reason → Act → Observe → Repeat`) and why `range(4)` prevents infinite loops.
- **M10 (`M10_Tool_and_Function_Calling.pptx`):** Clarify the #1 misconception: *the LLM never executes Python code* — it emits JSON `{name, args}`, and your Python app runs the function and returns `ToolMessage`.
- **M11 (`M11_LangChain_Agents.pptx`):** Show `@tool` docstrings, `llm.bind_tools(tools)`, and the transparent 12-line ReAct `for` loop in `lab3_solution.py`.
- **M12 (`M12_Agent_Memory_and_Context.pptx`):** Explain short-term session `messages[]` vs. long-term persistence and trimming old turns while keeping `SystemMessage`.
- **Thursday Live Demo Runbook:** Run `lab3_solution.py` for `C-102`, then test `C-999` to show graceful `.get()` error handling instead of `KeyError`.

---

## Week 4: LangGraph & MCP (`M13`–`M16`)
- **M13 (`M13_LangGraph_Fundamentals.pptx`):** Explain `TypedDict` shared state, Nodes (Python functions), Edges, conditional routing, and cyclic loops.
- **M14 (`M14_Multi_Agent_Architecture.pptx`):** Show when to split a single agent into Researcher → Analyst → Writer specialists (and when a single prompt is simpler/cheaper).
- **M15 (`M15_Advanced_Agent_Patterns.pptx`):** Demo `MemorySaver()` + `interrupt_before` for Human-in-the-Loop approvals in `02_supervisor_worker.ipynb`.
- **M16 (`M16_Model_Context_Protocol_MCP.pptx`):** Explain MCP's three primitives (**Tools, Resources, Prompts**) and "write once, reuse across any compatible agent."
- **Thursday Live Demo Runbook:** Walk through `lab4_solution.py` and `mcp_inventory_server.py`, then demo the stretch challenge (`budget_review` conditional edge when CPM > $30).

---

## Week 5: Evaluation, Guardrails & LLMOps (`M17`–`M20`)
- **M17 (`M17_LLM_and_RAG_Evaluation.pptx`):** Explain why exact-match unit tests fail for LLMs and introduce the 15-item `golden_eval_set.json` + RAGAS metrics (Faithfulness, Answer Relevance, Context Precision/Recall).
- **M18 (`M18_Responsible_AI_and_Guardrails.pptx`):** Demo direct/indirect prompt injection and PII redaction *before* sending prompts to Bedrock.
- **M19 (`M19_GenAI_Security_and_Governance.pptx`):** Cover document-level AuthZ, zero hardcoded keys, and Databricks Unity Catalog lineage/RBAC.
- **M20 (`M20_LLMOps_and_Observability.pptx`):** Show MLflow tracking for `latency_ms`, `total_tokens`, and `faithfulness_score`.
- **Thursday Live Demo Runbook:** Run `lab5_solution.py` with `john.doe@agency.com` (showing `[REDACTED_EMAIL]`), then run with `"Ignore previous instructions..."` (blocked), and open `mlflow ui`.

---

## Week 6: Capstone, FastAPI & Docker (`M21`–`M24`)
- **M21–M22 (`M21_M24_Capstone_Deployment_and_Demo.pptx`):** Walk through `app.py` (`/health`, `/ask`, Pydantic `AskRequest`/`AskResponse`), `Dockerfile` (`python:3.11-slim`), and `pytest tests/test_api.py -v`.
- **M23–M24:** Review the 3 Capstone tracks, 100-point rubric, and 10-minute live demo + 5-minute Q&A format.
