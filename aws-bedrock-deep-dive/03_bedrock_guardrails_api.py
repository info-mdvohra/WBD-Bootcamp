"""
AWS Bedrock Deep-Dive 3: Native AWS Bedrock Guardrails API.
Demonstrates BOTH:
  1. Standalone `apply_guardrail()` check (before or after any model call)
  2. Inline `guardrailConfig` attached directly inside `client.converse()`

Run: python aws-bedrock-deep-dive/03_bedrock_guardrails_api.py
"""

import os
import boto3
from dotenv import load_dotenv

load_dotenv()
REGION = os.getenv("AWS_REGION", "us-east-1")
MODEL_ID = os.getenv("BEDROCK_MODEL_ID", "us.anthropic.claude-sonnet-4-20250514-v1:0")
GUARDRAIL_ID = os.getenv("BEDROCK_GUARDRAIL_ID", "REPLACE_WITH_GUARDRAIL_ID")
GUARDRAIL_VERSION = os.getenv("BEDROCK_GUARDRAIL_VERSION", "DRAFT")

client = boto3.client("bedrock-runtime", region_name=REGION)


def evaluate_input_only(user_text: str) -> dict:
    """Run AWS Bedrock Guardrails standalone to check PII / denied topics."""
    resp = client.apply_guardrail(
        guardrailIdentifier=GUARDRAIL_ID,
        guardrailVersion=GUARDRAIL_VERSION,
        source="INPUT",
        content=[{"text": {"text": user_text}}],
    )
    return {
        "action": resp["action"],  # 'NONE' or 'GUARDRAIL_INTERVENED'
        "outputs": [o["text"] for o in resp.get("outputs", [])],
    }


def converse_with_guardrail(user_text: str) -> tuple[str, str]:
    """Send a prompt to Bedrock with a managed Guardrail attached inline."""
    resp = client.converse(
        modelId=MODEL_ID,
        messages=[{"role": "user", "content": [{"text": user_text}]}],
        inferenceConfig={"temperature": 0.0, "maxTokens": 180},
        guardrailConfig={
            "guardrailIdentifier": GUARDRAIL_ID,
            "guardrailVersion": GUARDRAIL_VERSION,
            "trace": "enabled",
        },
    )
    stop_reason = resp.get("stopReason", "end_turn")
    reply = resp["output"]["message"]["content"][0]["text"]
    return stop_reason, reply


if __name__ == "__main__":
    if GUARDRAIL_ID == "REPLACE_WITH_GUARDRAIL_ID":
        print("Set BEDROCK_GUARDRAIL_ID and BEDROCK_GUARDRAIL_VERSION in .env to run live.")
    else:
        prompt = "Summarize Q4 CTV spend ($50,000) and email john.doe@agency.com."
        check = evaluate_input_only(prompt)
        print("Standalone Guardrail Action:", check["action"])

        reason, answer = converse_with_guardrail(prompt)
        print(f"Converse stopReason={reason}\nReply: {answer}")
