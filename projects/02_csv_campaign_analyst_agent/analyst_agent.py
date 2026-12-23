"""
Project 2: CSV Campaign Analyst Agent (LangChain @tool + AWS Bedrock)
Run: python projects/02_csv_campaign_analyst_agent/analyst_agent.py
"""

import csv
import os
from pathlib import Path
from dotenv import load_dotenv
from langchain_aws import ChatBedrockConverse
from langchain_core.tools import tool
from langchain_core.messages import HumanMessage, ToolMessage

load_dotenv()
CSV_PATH = Path(__file__).resolve().parent / "sample_campaigns.csv"


@tool
def get_campaign_row(campaign_id: str) -> str:
    """Fetch spend, impressions, and revenue for a campaign ID from sample_campaigns.csv."""
    with CSV_PATH.open("r", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            if row["campaign_id"].upper() == campaign_id.upper():
                return str(row)
    return f"Campaign {campaign_id} not found."


@tool
def compute_metrics(spend_usd: float, impressions: int, revenue_usd: float) -> str:
    """Compute exact CPM and ROAS from campaign numbers."""
    if spend_usd <= 0 or impressions <= 0:
        return "Invalid spend or impressions (must be > 0)."
    cpm = round((spend_usd / impressions) * 1000, 2)
    roas = round(revenue_usd / spend_usd, 2)
    return f"CPM=${cpm}, ROAS={roas}x"


tools = [get_campaign_row, compute_metrics]
tool_map = {t.name: t for t in tools}

llm = ChatBedrockConverse(
    model=os.getenv("BEDROCK_MODEL_ID", "us.anthropic.claude-sonnet-4-20250514-v1:0"),
    region_name=os.getenv("AWS_REGION", "us-east-1"),
    temperature=0.0,
)
agent = llm.bind_tools(tools)

if __name__ == "__main__":
    messages = [HumanMessage(content="Analyze campaign C-310: get its stats and compute CPM and ROAS.")]
    for _ in range(4):
        reply = agent.invoke(messages)
        messages.append(reply)
        if not reply.tool_calls:
            print("=== Analyst Report ===")
            print(reply.content)
            break
        for call in reply.tool_calls:
            out = tool_map[call["name"]].invoke(call["args"])
            print(f"[Tool] {call['name']} -> {out}")
            messages.append(ToolMessage(content=str(out), tool_call_id=call["id"]))
