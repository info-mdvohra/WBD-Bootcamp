# Week 3 Assessment Quiz (10 Questions)

**Pass Threshold:** 7 / 10  
**Format:** MCQ, True/False, Short Answer, Debug Task  

---

## Questions

1. **[MCQ]** In tool calling, what does the LLM actually execute?
   - A) The Python function on the server
   - B) A structured JSON request specifying tool name & arguments
   - C) Direct SQL commands
   - D) Shell scripts

2. **[MCQ]** Why is Pydantic recommended when defining agent tools?
   - A) Speeds up GPUs
   - B) Enforces typed input schemas & validation
   - C) Replaces vector DBs
   - D) Lowers token cost to zero

3. **[MCQ]** What is the main risk of an agent loop without a step limit (like `range(4)`)?
   - A) Lower JSON quality
   - B) Infinite loops causing runaway token cost & latency
   - C) Lost embeddings
   - D) Disabled IAM

4. **[MCQ]** What tells the LLM WHEN to call a specific `@tool` function?
   - A) Variable color
   - B) The function's name, type hints, and docstring
   - C) File size
   - D) Git branch name

5. **[MCQ]** Which pattern describes `'Reason -> Act -> Observe -> Repeat'`?
   - A) Zero-shot
   - B) ReAct loop
   - C) Cosine similarity
   - D) Chunk overlap

6. **[True/False]** Short-term memory holds the active session's conversation history.

7. **[True/False]** A sequential chain dynamically chooses which tool to call at runtime.

8. **[True/False]** Using a Python calculator tool is usually more reliable for exact math than asking an LLM to calculate mentally.

9. **[Short Answer]** Give one practical difference between a chain and an agent.

10. **[Debug]** Your agent calls `lookup_campaign('C-999')` which isn't found, then crashes with a `KeyError`. How should the tool handle missing IDs?
