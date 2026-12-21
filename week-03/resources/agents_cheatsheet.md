# Week 3 Cheat Sheet: ReAct Loop & Pydantic Tool Schemas

## 1. The ReAct Loop
**Reason → Act → Observe → Repeat**
1. User sends a goal (`HumanMessage`).
2. LLM reasons and emits `tool_calls` (JSON with `name`, `args`, `id`).
3. Python executes the matching function and appends a `ToolMessage(content=..., tool_call_id=...)`.
4. Loop repeats (capped at `max_steps`, e.g., `range(4)`) until `reply.tool_calls` is empty.

## 2. Writing Great `@tool` Functions
```python
from pydantic import BaseModel, Field
from langchain_core.tools import tool

class CpmInput(BaseModel):
    spend_usd: float = Field(gt=0, description="Total campaign spend in USD")
    impressions: int = Field(gt=0, description="Total delivered impressions")

@tool(args_schema=CpmInput)
def calculate_cpm(spend_usd: float, impressions: int) -> float:
    """Calculate CPM (cost per 1,000 impressions) from spend and impressions."""
    return round((spend_usd / impressions) * 1000, 2)
```

## 3. Rules of Thumb
- **Always cap iterations** (`for step in range(4):`) to prevent runaway token spend.
- **Never crash on bad inputs** — return descriptive error strings so the LLM can self-correct.
- **Trim long histories** before hitting the model's context window.
