# Master 3-Week Curriculum Index (All Content Preserved · Tech & Non-Tech Friendly)

All **9 Parts, 38 Lessons, 9 Quizzes, and 109 Downloadable Resources** are structured cleanly into a **3-Week Self-Paced Format** (**2-Week Core Track** + optional **Week 3 Production & Capstone Track**) — starting with **plain-English concepts and prompting (zero coding required)** and progressing through **Python, AWS Bedrock, RAG, LangChain, LangGraph, MCP, Guardrails, MLflow, AWS Cloud, and Docker**.

> **Week 1 (Parts 1–2, Lessons `00`–`09`):** Foundations, Prompting, Python/Pydantic & AWS Bedrock  
> **Week 2 (Parts 3–5, Lessons `10`–`23`):** Enterprise RAG, LangChain Agents, LangGraph Multi-Agent & FastMCP *(2-Week Core Completes Here)*  
> **Week 3 (Parts 6–9, Lessons `24`–`37`):** Loop Engineering, Guardrails, RAGAS/MLflow, AWS Cloud Stack, Projects & Capstone

### Track Tags
- **`[Everyone / No-Code]`** — Plain-English slides, concepts, and prompting; ideal for non-tech teams, managers, and beginners.
- **`[Guided Code]`** — Beginner-friendly notebooks and starter labs with step-by-step TODOs.
- **`[Builder Track]`** — Production engineering, multi-agent graphs, evaluation, and Docker deployment.

---

## Section 1: Understanding GenAI & LLMs `[Everyone / No-Code]`
| Module | Topic | Slides | Materials |
| :---: | :--- | :--- | :--- |
| **M1** | Introduction to AI, ML, Deep Learning & GenAI | [`M1_Intro_to_GenAI.pptx`](week-01/slides/M1_Intro_to_GenAI.pptx) | [`week-01/README.md`](week-01/README.md) |
| **M2** | How LLMs Work (Tokens, Context Windows, Temperature) | [`M2_Understanding_LLMs.pptx`](week-01/slides/M2_Understanding_LLMs.pptx) | [`cheatsheet_week1.md`](week-01/resources/cheatsheet_week1.md) |

## Section 2: Prompt Engineering `[Everyone / No-Code]`
| Module | Topic | Slides | Hands-On |
| :---: | :--- | :--- | :--- |
| **M3** | Prompt Anatomy, Zero/Few-Shot, Chain-of-Thought & JSON | [`M3_Prompt_Engineering.pptx`](week-01/slides/M3_Prompt_Engineering.pptx) | [`02_prompting_and_json.ipynb`](week-01/notebooks/02_prompting_and_json.ipynb) |

## Section 3: Gentle Python & Environment Setup `[Guided Code]`
| Module | Topic | Materials & Notebooks |
| :---: | :--- | :--- |
| **M0.1** | Environment Setup (Windows/Mac, `.venv`, `.env`) | [`00_environment_setup.md`](course-launch/00_environment_setup.md) • [`troubleshooting_faq.md`](course-launch/troubleshooting_faq.md) |
| **M0.2** | Python Basics for GenAI (Dicts, `.get()`, JSON, f-strings) | [`01_python_prerequisites.ipynb`](week-00-python-and-setup/notebooks/01_python_prerequisites.ipynb) |
| **M0.3** | `Pydantic` & `TypedDict` (Data Validation & Agent State) | [`02_pydantic_and_typeddict.ipynb`](week-00-python-and-setup/notebooks/02_pydantic_and_typeddict.ipynb) |

## Section 4: Cloud AI Platforms — AWS Bedrock & Databricks `[Guided Code]`
| Module | Topic | Slides & Notebooks | Lab & Quiz |
| :---: | :--- | :--- | :--- |
| **M4** | AWS Bedrock (`converse()` API) & Databricks Mosaic AI | [`M4_Bedrock_and_Databricks.pptx`](week-01/slides/M4_Bedrock_and_Databricks.pptx) • [`01_bedrock_basics.ipynb`](week-01/notebooks/01_bedrock_basics.ipynb) • [`03_databricks_intro.ipynb`](week-01/notebooks/03_databricks_intro.ipynb) | [`lab1_starter.py`](week-01/labs/lab1_starter.py) • [`week1_quiz.md`](week-01/quizzes/week1_quiz.md) |

## Section 5: Enterprise Knowledge — Embeddings, Vector DBs & RAG `[Guided Code]`
| Module | Topic | Slides & Notebooks | Lab & Quiz |
| :---: | :--- | :--- | :--- |
| **M5** | Embeddings & Vector Databases (Cosine Similarity, Filters) | [`M5_Embeddings_and_Vector_DBs.pptx`](week-02/slides/M5_Embeddings_and_Vector_DBs.pptx) • [`01_embeddings_similarity.ipynb`](week-02/notebooks/01_embeddings_similarity.ipynb) | — |
| **M6** | Core RAG Pipeline (Chunking, Overlap, Citations) | [`M6_Core_RAG_Pipeline.pptx`](week-02/slides/M6_Core_RAG_Pipeline.pptx) • [`02_chunking_and_rag.ipynb`](week-02/notebooks/02_chunking_and_rag.ipynb) | [`lab2_starter.py`](week-02/labs/lab2_starter.py) |
| **M7** | Advanced & Adaptive Self-Corrective RAG | [`M7_Advanced_RAG_Concepts.pptx`](week-02/slides/M7_Advanced_RAG_Concepts.pptx) • [`03_adaptive_self_corrective_rag.ipynb`](week-02/notebooks/03_adaptive_self_corrective_rag.ipynb) | [`rag_cheatsheet.md`](week-02/resources/rag_cheatsheet.md) |
| **M8** | Enterprise RAG (Bedrock KB vs. Databricks Vector Search) | [`M8_Enterprise_RAG_Platforms.pptx`](week-02/slides/M8_Enterprise_RAG_Platforms.pptx) | [`week2_quiz.md`](week-02/quizzes/week2_quiz.md) |

## Section 6: AI Agents & LangChain Frameworks `[Guided Code -> Builder Track]`
| Module | Topic | Slides & Notebooks | Lab & Quiz |
| :---: | :--- | :--- | :--- |
| **M9** | GenAI vs. Agentic AI & The ReAct Loop (`[Everyone / No-Code]`) | [`M9_Intro_to_Agentic_AI.pptx`](week-03/slides/M9_Intro_to_Agentic_AI.pptx) | [`agents_cheatsheet.md`](week-03/resources/agents_cheatsheet.md) |
| **M10** | Tool & Function Calling with Pydantic | [`M10_Tool_and_Function_Calling.pptx`](week-03/slides/M10_Tool_and_Function_Calling.pptx) • [`01_tool_calling_basics.ipynb`](week-03/notebooks/01_tool_calling_basics.ipynb) | — |
| **M11** | Building Tool-Using Agents with LangChain | [`M11_LangChain_Agents.pptx`](week-03/slides/M11_LangChain_Agents.pptx) | [`lab3_starter.py`](week-03/labs/lab3_starter.py) |
| **M12** | Agent Memory & Context Trimming | [`M12_Agent_Memory_and_Context.pptx`](week-03/slides/M12_Agent_Memory_and_Context.pptx) • [`02_agent_with_memory.ipynb`](week-03/notebooks/02_agent_with_memory.ipynb) | [`week3_quiz.md`](week-03/quizzes/week3_quiz.md) |

## Section 7: Multi-Agent Systems (LangGraph) & MCP `[Builder Track]`
| Module | Topic | Slides & Notebooks | Lab & Quiz |
| :---: | :--- | :--- | :--- |
| **M13** | LangGraph Fundamentals (`StateGraph`, Nodes, Edges) | [`M13_LangGraph_Fundamentals.pptx`](week-04/slides/M13_LangGraph_Fundamentals.pptx) • [`01_langgraph_basics.ipynb`](week-04/notebooks/01_langgraph_basics.ipynb) | — |
| **M14** | Multi-Agent Supervisor–Worker Architecture | [`M14_Multi_Agent_Architecture.pptx`](week-04/slides/M14_Multi_Agent_Architecture.pptx) • [`02_supervisor_worker.ipynb`](week-04/notebooks/02_supervisor_worker.ipynb) | [`lab4_starter.py`](week-04/labs/lab4_starter.py) |
| **M15** | Human-in-the-Loop, Reflection & Graph Debugging | [`M15_Advanced_Agent_Patterns.pptx`](week-04/slides/M15_Advanced_Agent_Patterns.pptx) • [`03_debugging_and_visualization.ipynb`](week-04/notebooks/03_debugging_and_visualization.ipynb) | [`langgraph_mcp_cheatsheet.md`](week-04/resources/langgraph_mcp_cheatsheet.md) |
| **M16** | Model Context Protocol (MCP) & Custom FastMCP Server | [`M16_Model_Context_Protocol_MCP.pptx`](week-04/slides/M16_Model_Context_Protocol_MCP.pptx) | [`mcp_inventory_server.py`](week-04/labs/mcp_inventory_server.py) • [`week4_quiz.md`](week-04/quizzes/week4_quiz.md) |

## Section 8: Evaluation, Guardrails, Governance & LLMOps `[Builder Track]`
| Module | Topic | Slides & Notebooks | Lab & Quiz |
| :---: | :--- | :--- | :--- |
| **M17** | LLM & RAG Evaluation (RAGAS & 15-Item Golden Dataset) | [`M17_LLM_and_RAG_Evaluation.pptx`](week-05/slides/M17_LLM_and_RAG_Evaluation.pptx) • [`01_ragas_evaluation.ipynb`](week-05/notebooks/01_ragas_evaluation.ipynb) | [`golden_eval_set.json`](week-05/datasets/golden_eval_set.json) |
| **M18** | Responsible AI & Guardrails (PII & Prompt Injection) | [`M18_Responsible_AI_and_Guardrails.pptx`](week-05/slides/M18_Responsible_AI_and_Guardrails.pptx) | [`lab5_starter.py`](week-05/labs/lab5_starter.py) |
| **M19** | Enterprise Security & Databricks Unity Catalog | [`M19_GenAI_Security_and_Governance.pptx`](week-05/slides/M19_GenAI_Security_and_Governance.pptx) | [`llmops_checklist.md`](week-05/resources/llmops_checklist.md) |
| **M20** | LLMOps & Observability with MLflow | [`M20_LLMOps_and_Observability.pptx`](week-05/slides/M20_LLMOps_and_Observability.pptx) • [`02_mlflow_tracing.ipynb`](week-05/notebooks/02_mlflow_tracing.ipynb) | [`week5_quiz.md`](week-05/quizzes/week5_quiz.md) |

## Section 9: AWS Bedrock & Cloud GenAI Engineering `[Builder Track]`
| Topic | AWS Services Covered | Code & Policy Files |
| :--- | :--- | :--- |
| **IAM, Security & Cross-Region Profiles** | AWS IAM Roles, SSO, PrivateLink | [`iam_least_privilege_policy.json`](aws-bedrock-deep-dive/iam_least_privilege_policy.json) |
| **Streaming, Prompt Caching & Batch** | Bedrock `converse_stream()`, `cachePoint`, Backoff | [`01_bedrock_streaming_and_caching.py`](aws-bedrock-deep-dive/01_bedrock_streaming_and_caching.py) |
| **Managed RAG Knowledge Bases** | Amazon S3 + `bedrock-agent-runtime` | [`02_bedrock_knowledge_base_rag.py`](aws-bedrock-deep-dive/02_bedrock_knowledge_base_rag.py) |
| **Bedrock Agents & Lambda Action Groups** | Amazon Bedrock Agents + AWS Lambda | [`04_bedrock_agent_lambda_handler.py`](aws-bedrock-deep-dive/04_bedrock_agent_lambda_handler.py) |
| **Native Bedrock Guardrails API** | `guardrailConfig` & `apply_guardrail()` | [`03_bedrock_guardrails_api.py`](aws-bedrock-deep-dive/03_bedrock_guardrails_api.py) |
| **Cloud Deployment & Monitoring** | Amazon ECR, App Runner / ECS Fargate, Secrets Manager, CloudWatch | [`aws_deploy_commands.sh`](aws-bedrock-deep-dive/aws_deploy_commands.sh) |

## Section 10: Real-World Projects & Production Capstone `[Builder Track]`
| Track / Module | Deliverable | Folder |
| :--- | :--- | :--- |
| **Mini-Projects 1–3** | Autonomous Research Agent, CSV Campaign Analyst, Code-Review Multi-Agent | [`projects/`](projects/README.md) |
| **M21–M24 (Capstone)** | FastAPI REST API + Docker + `pytest` + 100-Point Demo Day | [`week-06-capstone/`](week-06-capstone/README.md) |
| **Course Launch Kit** | Module 0 Setup, FAQ, Udemy Storefront, Promo Script, Scripts, Rubric & Official References | [`course-launch/`](course-launch/udemy_landing_page.md) |

---

## Scope Prioritization
- **Must-Learn Topics (Core Scope):** LLM fundamentals & prompt engineering · Embeddings & vector databases · RAG architecture & implementation · LangChain · Function calling & tool integration · LangGraph · Multi-agent systems · MCP · LLM evaluation & RAGAS · Guardrails & LLMOps.
- **Awareness / Optional Topics (Post-Bootcamp):** LLM fine-tuning · Advanced model training · CrewAI & AutoGen · Advanced multi-agent patterns · Advanced LLMOps · Kubernetes deployment · Advanced model optimization.

## Reference Materials & Programme Philosophy
- **Official Documentation Links:** [`course-launch/official_references.md`](course-launch/official_references.md)
- **Recorded Video Scripts (ready to record post-approval):** [`course-launch/instructor_scripts_M1_M24.md`](course-launch/instructor_scripts_M1_M24.md)
- **Programme Philosophy:** *Learn the concepts. Implement the solution. Understand the architecture. Demonstrate a working application.*
