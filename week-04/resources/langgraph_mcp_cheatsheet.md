# Week 4 Cheat Sheet: LangGraph & Model Context Protocol (MCP)

## 1. LangGraph Core Primitives
- **State (`TypedDict`):** Shared dictionary passed between nodes.
- **Node:** A Python function `(state) -> dict` returning partial state updates.
- **Edge:** `graph.add_edge("a", "b")` (fixed) or `graph.add_conditional_edges("a", router_fn)` (dynamic).
- **Checkpointer:** `MemorySaver()` enables `interrupt_before=["writer"]` for Human-in-the-Loop approvals.

## 2. Conditional Edge Pattern
```python
def route_after_analyst(state):
    return "budget_review" if state["cpm"] > 30 else "writer"

graph.add_conditional_edges("analyst", route_after_analyst)
```

## 3. MCP (Model Context Protocol)
- **Primitives:** **Tools** (actions), **Resources** (read-only data), **Prompts** (reusable templates).
- **Security:** Start with read-only tools, validate arguments, and apply least-privilege credentials.
