"""
Week 1 Lab (Starter): Chatbot & Structured JSON Extractor
Complete the TODOs below and run: python labs/lab1_starter.py
"""

import json
import os
import boto3
from dotenv import load_dotenv

# 1. Load AWS settings from .env
load_dotenv()
MODEL_ID = os.getenv("BEDROCK_MODEL_ID", "us.anthropic.claude-sonnet-4-20250514-v1:0")

# TODO 1: Create a boto3 "bedrock-runtime" client using AWS_REGION from .env
client = None  # Replace with boto3.client(...)


def ask_llm(messages, system_text="You are a helpful AI assistant.", temperature=0.0):
    """Send a list of messages to Bedrock and return (reply_text, total_tokens)."""
    # TODO 2: Call client.converse(...) with modelId, system, messages, and inferenceConfig
    # Hint: inferenceConfig={"temperature": temperature, "maxTokens": 300}
    raise NotImplementedError("Complete TODO 2 in ask_llm()")


# --- PART 1: Structured JSON Extraction ---
brief = (
    "Apex Sportswear wants to run a $250,000 Q4 campaign for adults 25-44 "
    "on CTV and HBO Max ad-lite from Oct 1 to Nov 15."
)

# TODO 3: Write a system prompt instructing the AI to extract brand, target_audience,
# budget_usd, channels, and flight_dates as ONLY valid JSON (no extra text or code blocks).
json_rule = ""

raw_json, tokens = ask_llm(
    [{"role": "user", "content": [{"text": brief}]}],
    system_text=json_rule,
)
data = json.loads(raw_json)

print("=== Extracted JSON ===")
print(json.dumps(data, indent=2))
print(f"Tokens used: {tokens}\n")


# --- PART 2: Simple Multi-Turn Chatbot ---
print("=== Chatbot (type 'exit' to quit) ===")
history = []

while True:
    user_text = input("You: ").strip()
    if user_text.lower() == "exit":
        break

    # TODO 4: Append the user message to history, call ask_llm(history, temperature=0.3),
    # append the assistant reply to history, and print the reply + token count.
    pass
