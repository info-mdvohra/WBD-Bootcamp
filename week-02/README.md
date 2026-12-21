# Week 2: Embeddings, Vector Databases & Enterprise RAG

**Schedule:** Monday – Friday | **Commitment:** 4–5 Hours (Core Track)  
**Tech Stack:** Python • LangChain • AWS Bedrock (Titan V2 + Claude) • Databricks Vector Search / FAISS  

---

## Core Objective & Friday Deliverable
- **Objective:** Understand embeddings, vector similarity search, document chunking, and RAG architecture using LangChain, AWS Bedrock, and Databricks Vector Search / FAISS.
- **Deliverable (Due Friday):** A working enterprise document Q&A RAG script that loads PDF/TXT files, retrieves the most relevant chunks, and returns answers with `[Source: filename, p.X]` citations (`labs/lab2_starter.py`).

## Weekly Schedule (Mon–Fri)
| Day | Activity | Duration | Outcome |
| :--- | :--- | :--- | :--- |
| **Monday** | Modules 5 & 6 (Embeddings, Vector DBs & Core RAG) | 1–1.5 hrs | Cosine similarity, chunking & citations |
| **Tuesday** | Modules 7 & 8 (Advanced RAG & Enterprise Platforms) | 1–1.5 hrs | Hybrid search, reranking, Bedrock KB vs. Custom |
| **Wednesday** | Group Meetup #2 (Doubt Clearing) | 30–45 min | Fix chunking, FAISS & Bedrock embedding issues |
| **Thursday** | Expert-Led Technical Session | 60–90 min | Live RAG build & chunk-size tuning demo |
| **Friday** | Hands-on Lab 2 + Week 2 Quiz | 1–2 hrs | Push `lab2_starter.py` & score ≥ 7/10 on quiz |

## Prerequisites & Setup
```bash
pip install boto3 python-dotenv pypdf faiss-cpu langchain-aws langchain-community langchain-text-splitters
```
Ensure `BEDROCK_EMBED_MODEL_ID=amazon.titan-embed-text-v2:0` is set in `.env`.
