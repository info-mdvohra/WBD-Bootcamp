"""
Week 3 Lab (Reference Solution): Tool-Using Campaign Assistant
Run: python labs/lab3_solution.py
"""

import os
from dotenv import load_dotenv
from langchain_aws import ChatBedrockConverse
from langchain_core.tools import tool
from langchain_core.messages import HumanMessage, ToolMessage

# 1. Load AWS Bedrock settings from .env
load_dotenv()
MODEL_ID = os.getenv("BEDROCK_MODEL_ID", "us.anthropic.claude-sonnet-4-20250514-v1:0")
REGION = os.getenv("AWS_REGION", "us-east-1")

# Sample campaign database (replaces a real CRM/API for this lab)
CAMPAIGNS = {
    "C-102": {"brand": "Apex Sportswear", "spend_usd": 50000, "impressions": 2000000},
    "C-205": {"brand": "Nova Motors", "spend_usd": 80000, "impressions": 2500000},
}


# 2. Define custom Python tools (docstrings tell the AI WHEN to use each tool)
@tool
def lookup_campaign(campaign_id: str) -> str:
    """Look up spend and impressions for a campaign ID like 'C-102'."""
    data = CAMPAIGNS.get(campaign_id.upper())
    return str(data) if data else f"Campaign {campaign_id} not found."


@tool
def calculate_cpm(spend_usd: float, impressions: int) -> float:
    """Calculate CPM (cost per 1,000 impressions) from spend and impressions."""
    if impressions <= 0:
        return 0.0
    return round((spend_usd / impressions) * 1000, 2)


# Map tool names to functions so we can run whichever tool the LLM picks
tools = [lookup_campaign, calculate_cpm]
tool_map = {t.name: t for t in tools}

# 3. Connect the Bedrock model and bind our tools to it
llm = ChatBedrockConverse(model=MODEL_ID, region_name=REGION, temperature=0.0)
agent = llm.bind_tools(tools)

if __name__ == "__main__":
    # 4. Run a simple ReAct loop (max 4 steps to prevent infinite loops)
    messages = [HumanMessage(content="Look up campaign C-102 and calculate its CPM.")]

    for step in range(4):
        reply = agent.invoke(messages)
        messages.append(reply)

        # If the LLM did NOT request a tool call, we have our final answer!
        if not reply.tool_calls:
            print("=== Final Agent Answer ===")
            print(reply.content)
            break

        # Otherwise, execute each tool the LLM asked for and send the result back
        for call in reply.tool_calls:
            result = tool_map[call["name"]].invoke(call["args"])
            print(f"[Tool Called] {call['name']}({call['args']}) -> {result}")
            messages.append(ToolMessage(content=str(result), tool_call_id=call["id"]))
