"""
Week 4 Lab (Starter): LangGraph Multi-Agent Workflow
Complete the TODOs below and run: python labs/lab4_starter.py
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
    """Gather key campaign facts."""
    notes = "Campaign C-102: Apex Sportswear | Spend: $50,000 | Impressions: 2,000,000 | Channel: CTV"
    return {"research": notes}


def analyst_node(state: AgentState):
    """Compute efficiency insights from the research notes."""
    # TODO 1: Prompt `llm` to calculate the CPM and give one quick insight from state['research']
    # and return {"analysis": ...}
    raise NotImplementedError("Complete TODO 1 in analyst_node")


def writer_node(state: AgentState):
    """Turn findings into a short executive summary."""
    # TODO 2: Prompt `llm` to write a 2-sentence executive summary using state['research']
    # and state['analysis'], and return {"summary": ...}
    raise NotImplementedError("Complete TODO 2 in writer_node")


# 4. Build and compile the LangGraph workflow
graph = StateGraph(AgentState)
graph.add_node("researcher", researcher_node)
graph.add_node("analyst", analyst_node)
graph.add_node("writer", writer_node)

# TODO 3: Add edges: START -> researcher -> analyst -> writer -> END
# and compile the graph into `app = graph.compile()`.
app = None

if __name__ == "__main__":
    result = app.invoke({"task": "Prepare brief for campaign C-102"})
    print("=== Final Multi-Agent Summary ===")
    print(result["summary"])
