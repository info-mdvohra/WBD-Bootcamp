"""
Week 4 Lab (Reference Solution): LangGraph Multi-Agent Workflow
Run: python labs/lab4_solution.py
"""

import os
from typing import TypedDict
from dotenv import load_dotenv
from langchain_aws import ChatBedrockConverse
from langgraph.graph import StateGraph, START, END

# 1. Load AWS Bedrock model settings from .env
load_dotenv()
llm = ChatBedrockConverse(
    model=os.getenv("BEDROCK_MODEL_ID", "us.anthropic.claude-sonnet-4-20250514-v1:0"),
    region_name=os.getenv("AWS_REGION", "us-east-1"),
    temperature=0.0,
)


# 2. Define shared State passed from node to node
class AgentState(TypedDict):
    task: str
    research: str
    analysis: str
    summary: str


# 3. Specialist Agent Nodes
def researcher_node(state: AgentState):
    """Gather key campaign facts (can also call an MCP tool in production)."""
    notes = "Campaign C-102: Apex Sportswear | Spend: $50,000 | Impressions: 2,000,000 | Channel: CTV"
    return {"research": notes}


def analyst_node(state: AgentState):
    """Compute efficiency insights from the research notes."""
    msg = f"Calculate the CPM and give one quick insight from: {state['research']}"
    return {"analysis": llm.invoke(msg).content}


def writer_node(state: AgentState):
    """Turn findings into a short executive summary."""
    msg = f"Write a 2-sentence executive summary for:\n{state['research']}\n{state['analysis']}"
    return {"summary": llm.invoke(msg).content}


# 4. Build and compile the LangGraph workflow
graph = StateGraph(AgentState)
graph.add_node("researcher", researcher_node)
graph.add_node("analyst", analyst_node)
graph.add_node("writer", writer_node)

graph.add_edge(START, "researcher")
graph.add_edge("researcher", "analyst")
graph.add_edge("analyst", "writer")
graph.add_edge("writer", END)

app = graph.compile()

if __name__ == "__main__":
    # 5. Run the multi-agent pipeline
    result = app.invoke({"task": "Prepare brief for campaign C-102"})
    print("=== Final Multi-Agent Summary ===")
    print(result["summary"])
