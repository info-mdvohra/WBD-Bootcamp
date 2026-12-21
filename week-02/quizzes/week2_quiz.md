# Week 2 Assessment Quiz (10 Questions)

**Pass Threshold:** 7 / 10  
**Format:** MCQ, True/False, Short Answer, Debug Task  

---

## Questions

1. **[MCQ]** What is the primary purpose of chunk overlap when splitting documents?
   - A) Reduce storage cost
   - B) Preserve context split across chunk boundaries
   - C) Encrypt text
   - D) Speed up API calls

2. **[MCQ]** Which search method combines exact keyword matching (BM25) with semantic vector similarity?
   - A) Brute-force search
   - B) Metadata filtering
   - C) Hybrid search
   - D) Zero-shot search

3. **[MCQ]** A user asks for Q4 2026 rates, but RAG retrieves Q4 2024 rates. What is the cleanest fix?
   - A) Increase temperature
   - B) Add metadata filtering on year/quarter
   - C) Remove citations
   - D) Use a larger LLM

4. **[MCQ]** Why must you use the SAME embedding model for indexing documents and embedding user queries?
   - A) To save disk space
   - B) So vectors live in the same semantic space for comparison
   - C) It is required by Git
   - D) To enable JSON mode

5. **[MCQ]** What does `k=2` in `similarity_search(question, k=2)` control?
   - A) Number of retries
   - B) Number of top matching chunks returned
   - C) Temperature
   - D) Number of PDF pages

6. **[True/False]** A reranker runs BEFORE initial vector search across the entire database.

7. **[True/False]** Cosine similarity measures how close in direction two embedding vectors are.

8. **[True/False]** RAG eliminates the need to ever update or re-index changed enterprise documents.

9. **[Short Answer]** Give one reason to choose Custom RAG over Managed RAG (AWS Bedrock Knowledge Bases).

10. **[Debug]** Your RAG chatbot says `'I don't know'` even though the answer is in the PDF. Name two things to check first.
