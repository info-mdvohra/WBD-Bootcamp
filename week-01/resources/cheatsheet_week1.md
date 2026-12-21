# Week 1 Cheat Sheet: Prompting & AWS Bedrock `converse()`

## 1. Anatomy of a Production Prompt
1. **System Role:** Who the model is (`"You are a WBD ad-sales data extractor."`)
2. **Task Instruction:** What to do (`"Extract brand, budget_usd, and channels."`)
3. **Context / Input Data:** Clearly delimited user text
4. **Output Format:** Exact schema (`"Return ONLY valid JSON with keys: ..."`)
5. **Constraints:** What *not* to do (`"No markdown fences. If unknown, use null."`)

## 2. Inference Parameters Quick Guide
| Parameter | Typical Value | Effect |
| :--- | :--- | :--- |
| `temperature` | `0.0` (JSON/code) / `0.7–0.9` (creative) | Controls randomness of next-token selection |
| `topP` | `0.9` – `1.0` | Nucleus sampling: considers top tokens summing to P |
| `maxTokens` | `300` – `2048` | Upper limit on generated output tokens |

## 3. AWS Bedrock `converse()` Pattern
```python
response = client.converse(
    modelId="us.anthropic.claude-sonnet-4-20250514-v1:0",
    system=[{"text": "Return ONLY valid JSON."}],
    messages=[{"role": "user", "content": [{"text": user_input}]}],
    inferenceConfig={"temperature": 0.0, "maxTokens": 300},
)
reply = response["output"]["message"]["content"][0]["text"]
tokens = response["usage"]["totalTokens"]
```

## 4. Token Rules of Thumb
- **1 token ≈ 0.75 English words** (or ~4 characters).
- **Context Window** = Input tokens + Output tokens.
- Multi-turn chat resends the entire `history[]` on every turn, so token usage grows with conversation length.
