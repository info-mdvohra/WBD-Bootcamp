# Week 4: Advanced Agentic AI, LangGraph Multi-Agent Systems & MCP

**Schedule:** Monday – Friday | **Commitment:** 4–5 Hours (Core Track)  
**Tech Stack:** Python • LangGraph • AWS Bedrock • MCP (`fastmcp`)  

---

## Core Objective & Friday Deliverable
- **Objective:** Understand LangGraph state machines (nodes, edges, conditional routing, checkpoints), Supervisor–Worker multi-agent patterns, human-in-the-loop approvals, and MCP client–server basics.
- **Deliverable (Due Friday):** A working LangGraph multi-agent research assistant (Researcher, Analyst & Writer nodes) paired with a minimal custom Python MCP server (`labs/lab4_starter.py` + `labs/mcp_inventory_server.py`).

## Weekly Schedule (Mon–Fri)
| Day | Activity | Duration | Outcome |
| :--- | :--- | :--- | :--- |
| **Monday** | Modules 13 & 14 (LangGraph & Multi-Agent Patterns) | 1–1.5 hrs | `StateGraph`, `TypedDict`, Supervisor–Worker |
| **Tuesday** | Modules 15 & 16 (HITL, Reflection & MCP) | 1–1.5 hrs | `interrupt_before` & FastMCP server |
| **Wednesday** | Group Meetup #4 (Doubt Clearing) | 30–45 min | Fix StateGraph edges, routing & MCP setup |
| **Thursday** | Expert-Led Technical Session | 60–90 min | Live multi-agent + MCP server walkthrough |
| **Friday** | Hands-on Lab 4 + Week 4 Quiz | 1–2 hrs | Push `lab4_starter.py` & score ≥ 7/10 on quiz |

## Prerequisites & Setup
```bash
pip install boto3 python-dotenv langgraph langchain-aws mcp
```
