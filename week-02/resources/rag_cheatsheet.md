# Week 2 Cheat Sheet: Chunking, Vector Search & RAG

## 1. Chunking Guidelines
- **Default starting point:** `chunk_size=500` to `1000` characters, `chunk_overlap=10–15%` (`75–150` chars).
- **Too small (`<200`):** Splits facts from their context; answers lose coherence.
- **Too large (`>2000`):** Dilutes embedding similarity and wastes context window tokens.

## 2. Metadata Filtering
Attach structured metadata during ingestion (`year`, `quarter`, `channel`, `doc_type`, `source`, `page`):
```python
matches = vector_db.similarity_search(
    query,
    k=3,
    filter={"year": 2026, "channel": "CTV"}
)
```

## 3. Managed vs. Custom RAG
- **Managed (AWS Bedrock Knowledge Bases):** Fast setup, low maintenance, built-in S3 sync.
- **Custom (LangChain + Databricks Vector Search / FAISS):** Full control over chunking, hybrid BM25+vector search, reranking, and portability.
