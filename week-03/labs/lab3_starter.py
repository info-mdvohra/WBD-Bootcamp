"""
Week 3 Lab (Starter): Tool-Using Campaign Assistant
Complete the TODOs below and run: python labs/lab3_starter.py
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


# TODO 1: Decorate lookup_campaign with @tool and add a clear docstring.
# Handle missing campaign IDs gracefully (do not raise KeyError).
def lookup_campaign(campaign_id: str) -> str:
    """Look up spend and impressions for a campaign ID like 'C-102'."""
    pass


# TODO 2: Decorate calculate_cpm with @tool and compute round((spend_usd / impressions) * 1000, 2).
def calculate_cpm(spend_usd: float, impressions: int) -> float:
    """Calculate CPM (cost per 1,000 impressions) from spend and impressions."""
    pass


# Note: t.name works once @tool is added in TODO 1 & TODO 2 above
tools = [lookup_campaign, calculate_cpm]
tool_map = {t.name: t for t in tools}

# TODO 3: Connect ChatBedrockConverse(model=MODEL_ID, region_name=REGION, temperature=0.0)
# and bind `tools` using llm.bind_tools(tools).
agent = None

# TODO 4: Run a 4-step ReAct loop starting with:
# messages = [HumanMessage(content="Look up campaign C-102 and calculate its CPM.")]
# On each step: invoke agent, append reply, break if not reply.tool_calls,
# otherwise execute each tool call and append ToolMessage(content=str(result), tool_call_id=call["id"]).
