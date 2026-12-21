# Week 2 Assessment — Instructor Answer Key

> **Instructor Only:** Keep separate from learner distribution.

1. **B** â€” Preserve context split across chunk boundaries.
2. **C** â€” Hybrid search.
3. **B** â€” Add metadata filtering on year/quarter.
4. **B** â€” So vectors live in the same semantic space for comparison.
5. **B** â€” Number of top matching chunks returned.
6. **False** â€” It re-scores Top-K candidates *after* initial retrieval.
7. **True**
8. **False** â€” Stale indexes return outdated facts; documents must be re-indexed on updates.
9. Full control over custom chunking, reranking, hybrid search filters, or data residency.
10. Check if the PDF text extracted cleanly (e.g., not scanned images) **and** increase `chunk_size` or `k` (Top-K) value.
