# Week 4 Assessment Quiz (10 Questions)

**Pass Threshold:** 7 / 10  
**Format:** MCQ, True/False, Short Answer, Debug Task  

---

## Questions

1. **[MCQ]** In LangGraph, what enables cyclic loops such as `'generate -> critique -> revise'`?
   - A) Linear chains
   - B) Conditional edges routing back to an earlier node
   - C) Disabling state
   - D) Increasing `top_k`

2. **[MCQ]** What is the main role of a Supervisor node in a multi-agent system?
   - A) Store PDFs
   - B) Route tasks to specialist agents & decide when finished
   - C) Tokenize text
   - D) Build Docker images

3. **[MCQ]** What are the three core primitives exposed by an MCP server?
   - A) Models, Weights, Layers
   - B) Resources, Tools, Prompts
   - C) Nodes, Edges, Loops
   - D) IAM, VPC, S3

4. **[MCQ]** Why is a shared `TypedDict` State useful in LangGraph?
   - A) It encrypts passwords
   - B) It gives every node a typed, consistent structure to read/update
   - C) It removes Python imports
   - D) It replaces Bedrock

5. **[MCQ]** Which LangGraph feature allows pausing for human approval and resuming later?
   - A) Checkpointing
   - B) Chunk overlap
   - C) Zero-shot prompting
   - D) Cosine similarity

6. **[True/False]** MCP allows you to expose a tool once and reuse it across multiple compatible AI agent frameworks.

7. **[True/False]** A multi-agent architecture is always better and cheaper than a single simple prompt.

8. **[True/False]** Least-privilege (e.g., read-only tools first) is a recommended security practice for MCP servers.

9. **[Short Answer]** Give one scenario where splitting work into multiple specialist agents helps.

10. **[Debug]** Your LangGraph app runs `researcher -> analyst`, then stops without generating a summary. What line is likely missing?
