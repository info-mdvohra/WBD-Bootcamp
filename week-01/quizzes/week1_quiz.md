# Week 1 Assessment Quiz (10 Questions)

**Pass Threshold:** 7 / 10  
**Format:** MCQ, True/False, Short Answer, Debug Task  

---

## Questions

1. **[MCQ]** Which statement best distinguishes Generative AI from traditional Machine Learning?
   - A) GenAI only works on CSV files
   - B) Traditional ML predicts/classifies, while GenAI creates new content
   - C) Traditional ML uses tokens
   - D) GenAI requires zero training data

2. **[MCQ]** Why is the word `'orchestration'` usually split into multiple tokens by an LLM?
   - A) It contains vowels
   - B) Subword tokenizers split longer/rarer words into common chunks
   - C) Tokens equal letters
   - D) Bedrock limits words to 5 letters

3. **[MCQ]** Which `boto3` client is used specifically to send prompts and receive model replies?
   - A) `bedrock`
   - B) `bedrock-runtime`
   - C) `bedrock-admin`
   - D) `sagemaker-llm`

4. **[MCQ]** What is the key engineering advantage of AWS Bedrock's `converse()` API?
   - A) Bypasses IAM
   - B) Eliminates token costs
   - C) Unified schema across models
   - D) Builds a vector DB

5. **[MCQ]** Which temperature should you start with when extracting strict JSON for automation?
   - A) `0.0`
   - B) `0.7`
   - C) `1.0`
   - D) `1.5`

6. **[True/False]** Giving 2â€“3 input/output examples inside a prompt is called few-shot prompting.

7. **[True/False]** Increasing `maxTokens` forces the model to always write longer answers.

8. **[True/False]** In Bedrock, the server remembers chat history automatically â€” you don't need to resend messages.

9. **[Short Answer]** Give two reasons an enterprise may choose open-weight models over proprietary cloud APIs.

10. **[Debug]** `json.loads(output)` crashes because the model replied:  
    `Here is your JSON: ```json {"brand": "Apex"} ``` `  
    State two ways to fix this reliably.
