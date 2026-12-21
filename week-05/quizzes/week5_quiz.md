# Week 5 Assessment Quiz (10 Questions)

**Pass Threshold:** 7 / 10  
**Format:** MCQ, True/False, Short Answer, Debug Task  

---

## Questions

1. **[MCQ]** Which RAGAS metric checks whether the answer is grounded in the retrieved context (no hallucination)?
   - A) Latency
   - B) Faithfulness
   - C) Token Throughput
   - D) Context Window

2. **[MCQ]** Which AWS Bedrock Guardrails feature verifies responses are supported by source context?
   - A) Word filters
   - B) Contextual grounding checks
   - C) Batch API
   - D) Cross-region routing

3. **[MCQ]** Why should teams enable logging and tracing (e.g., MLflow) early in GenAI development?
   - A) Increase token limits
   - B) You cannot debug quality/cost issues you did not log
   - C) Bypass IAM
   - D) Replace Git

4. **[MCQ]** What is an `'indirect prompt injection'`?
   - A) Typing slowly
   - B) Malicious instructions hidden inside a retrieved document/webpage
   - C) Changing temperature
   - D) Missing `.env` file

5. **[MCQ]** What is the main role of Databricks Unity Catalog in enterprise GenAI?
   - A) Write Python loops
   - B) Centralize access control, lineage & auditing
   - C) Render HTML
   - D) Compress PDFs

6. **[True/False]** LLM-as-a-Judge uses a capable model to score another model's answers against criteria or ground truth.

7. **[True/False]** PII redaction should happen BEFORE sending user text to an external LLM API.

8. **[True/False]** Traditional exact-match unit tests are usually enough to evaluate open-ended RAG answers.

9. **[Short Answer]** Name two metrics you would track in MLflow to monitor a production GenAI app.

10. **[Debug]** Your RAG faithfulness score dropped from `0.90` to `0.55` after changing `chunk_size`. What is the first thing to check?
