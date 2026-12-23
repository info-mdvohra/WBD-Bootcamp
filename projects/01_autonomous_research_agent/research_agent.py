"""
Project 1: Autonomous Research Brief Generator (LangGraph + AWS Bedrock)
Run: python projects/01_autonomous_research_agent/research_agent.py
"""

import os
from typing import TypedDict
from dotenv import load_dotenv
from langchain_aws import ChatBedrockConverse
from langgraph.graph import StateGraph, START, END

load_dotenv()
llm = ChatBedrockConverse(
    model=os.getenv("BEDROCK_MODEL_ID", "us.anthropic.claude-sonnet-4-20250514-v1:0"),
    region_name=os.getenv("AWS_REGION", "us-east-1"),
    temperature=0.0,
)


class ResearchState(TypedDict):
    topic: str
    notes: str
    draft: str
    approved: bool
    revisions: int


def researcher_node(state: ResearchState):
    """Gather structured background notes on the topic."""
    msg = f"List 3 concise, factual bullet points about: {state['topic']}"
    return {"notes": llm.invoke(msg).content}


def writer_node(state: ResearchState):
    """Draft a short executive brief from the research notes."""
    msg = f"Write a crisp 3-sentence executive brief using these notes:\n{state['notes']}"
    return {"draft": llm.invoke(msg).content}


def reviewer_node(state: ResearchState):
    """Check draft quality (approve if >= 100 chars or max 1 revision reached)."""
    is_ok = len(state["draft"]) >= 100 or state["revisions"] >= 1
    return {"approved": is_ok, "revisions": state["revisions"] + 1}


def route_review(state: ResearchState):
    return END if state["approved"] else "writer"


graph = StateGraph(ResearchState)
graph.add_node("researcher", researcher_node)
graph.add_node("writer", writer_node)
graph.add_node("reviewer", reviewer_node)

graph.add_edge(START, "researcher")
graph.add_edge("researcher", "writer")
graph.add_edge("writer", "reviewer")
graph.add_conditional_edges("reviewer", route_review)

app = graph.compile()

if __name__ == "__main__":
    result = app.invoke({
        "topic": "Connected TV (CTV) programmatic ad measurement",
        "notes": "",
        "draft": "",
        "approved": False,
        "revisions": 0,
    })
    print("=== Final Research Brief ===")
    print(result["draft"])
