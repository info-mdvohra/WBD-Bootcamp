"""
Week 1 Lab (Reference Solution): Chatbot & Structured JSON Extractor
Run: python labs/lab1_solution.py
"""

import json
import os
import boto3
from dotenv import load_dotenv

# 1. Load AWS settings from a .env file (keeps keys and model IDs out of code)
load_dotenv()
MODEL_ID = os.getenv("BEDROCK_MODEL_ID", "us.anthropic.claude-sonnet-4-20250514-v1:0")

# 2. Connect to AWS Bedrock Runtime (this client sends prompts to the model)
client = boto3.client("bedrock-runtime", region_name=os.getenv("AWS_REGION", "us-east-1"))


def ask_llm(messages, system_text="You are a helpful AI assistant.", temperature=0.0):
    """Send a list of messages to Bedrock and return the reply + token usage."""
    response = client.converse(
        modelId=MODEL_ID,
        system=[{"text": system_text}],       # Tells the AI its role/rules
        messages=messages,                    # Full chat history for context
        inferenceConfig={"temperature": temperature, "maxTokens": 300},
    )
    reply = response["output"]["message"]["content"][0]["text"]
    tokens = response["usage"]["totalTokens"]
    return reply, tokens


if __name__ == "__main__":
    # --- PART 1: Structured JSON Extraction ---
    brief = (
        "Apex Sportswear wants to run a $250,000 Q4 campaign for adults 25-44 "
        "on CTV and HBO Max ad-lite from Oct 1 to Nov 15."
    )

    # Instruct the AI to reply ONLY with valid JSON
    json_rule = (
        "Extract brand, target_audience, budget_usd, channels, and flight_dates. "
        "Return ONLY valid JSON with no extra text or code blocks."
    )

    raw_json, tokens = ask_llm(
        [{"role": "user", "content": [{"text": brief}]}],
        system_text=json_rule,
    )
    # Strip markdown code fences defensively in case a model adds ```json ... ```
    clean_json = raw_json.strip().removeprefix("```json").removeprefix("```").removesuffix("```").strip()
    data = json.loads(clean_json)  # Convert the text reply into a Python dictionary

    print("=== Extracted JSON ===")
    print(json.dumps(data, indent=2))
    print(f"Tokens used: {tokens}\n")

    # --- PART 2: Simple Multi-Turn Chatbot ---
    print("=== Chatbot (type 'exit' to quit) ===")
    history = []  # Stores the conversation turn by turn

    while True:
        user_text = input("You: ").strip()
        if user_text.lower() == "exit":
            break

        # Add user message to history and ask the AI
        history.append({"role": "user", "content": [{"text": user_text}]})
        reply, tokens = ask_llm(history, temperature=0.3)

        # Save AI reply back to history so the next turn remembers context
        history.append({"role": "assistant", "content": [{"text": reply}]})
        print(f"AI: {reply} [tokens: {tokens}]\n")
