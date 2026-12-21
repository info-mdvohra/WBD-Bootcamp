# Week 3: AI Agents, Tool Calling & Agentic AI Fundamentals

**Schedule:** Monday – Friday | **Commitment:** 4–5 Hours (Core Track)  
**Tech Stack:** Python • LangChain • Pydantic • AWS Bedrock  

---

## Core Objective & Friday Deliverable
- **Objective:** Understand agent architectures (ReAct loop), function/tool calling, Pydantic validation, LangChain tool integration, and agent memory/state fundamentals.
- **Deliverable (Due Friday):** A working single-agent Python script using AWS Bedrock + LangChain that autonomously chooses between custom Python tools (`lookup_campaign` + `calculate_cpm`) to answer multi-step prompts (`labs/lab3_starter.py`).

## Weekly Schedule (Mon–Fri)
| Day | Activity | Duration | Outcome |
| :--- | :--- | :--- | :--- |
| **Monday** | Modules 9 & 10 (Agentic AI & Tool Calling) | 1–1.5 hrs | ReAct loop & Pydantic tool schemas |
| **Tuesday** | Modules 11 & 12 (LangChain Agents & Memory) | 1–1.5 hrs | `@tool` decorators, `bind_tools` & session state |
| **Wednesday** | Group Meetup #3 (Doubt Clearing) | 30–45 min | Fix `@tool` schemas & Pydantic errors |
| **Thursday** | Expert-Led Technical Session | 60–90 min | Live coding multi-step tool-calling agent |
| **Friday** | Hands-on Lab 3 + Week 3 Quiz | 1–2 hrs | Push `lab3_starter.py` & score ≥ 7/10 on quiz |

## Prerequisites & Setup
```bash
pip install boto3 python-dotenv langchain langchain-aws pydantic
```
