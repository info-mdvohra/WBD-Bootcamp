"""
Project 3: Code-Review & Test-Generator Multi-Agent (LangGraph + AWS Bedrock)
Run: python projects/03_code_review_multi_agent/code_review_graph.py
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


class CodeState(TypedDict):
    code: str
    review_notes: str
    pytest_code: str


def reviewer_agent(state: CodeState):
    """Review the Python function for edge cases and readability."""
    prompt = f"Give 2 concise code-review suggestions for:\n```python\n{state['code']}\n```"
    return {"review_notes": llm.invoke(prompt).content}


def test_writer_agent(state: CodeState):
    """Generate simple pytest unit tests for the reviewed function."""
    prompt = f"Write 2 concise pytest functions for:\n```python\n{state['code']}\n```"
    return {"pytest_code": llm.invoke(prompt).content}


graph = StateGraph(CodeState)
graph.add_node("reviewer", reviewer_agent)
graph.add_node("test_writer", test_writer_agent)
graph.add_edge(START, "reviewer")
graph.add_edge("reviewer", "test_writer")
graph.add_edge("test_writer", END)

app = graph.compile()

if __name__ == "__main__":
    sample = "def calculate_cpm(spend: float, impressions: int) -> float:\n    return round((spend / impressions) * 1000, 2)"
    res = app.invoke({"code": sample, "review_notes": "", "pytest_code": ""})
    print("=== Code Review ===\n", res["review_notes"])
    print("\n=== Generated Pytest ===\n", res["pytest_code"])
