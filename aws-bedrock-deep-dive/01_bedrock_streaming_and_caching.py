"""
AWS Bedrock Deep-Dive 1: Real-Time Streaming (converse_stream),
Prompt Caching & Throttling Backoff.

Run: python aws-bedrock-deep-dive/01_bedrock_streaming_and_caching.py
"""

import os
import time
import boto3
from botocore.exceptions import ClientError
from dotenv import load_dotenv

load_dotenv()
REGION = os.getenv("AWS_REGION", "us-east-1")
MODEL_ID = os.getenv("BEDROCK_MODEL_ID", "us.anthropic.claude-sonnet-4-20250514-v1:0")

client = boto3.client("bedrock-runtime", region_name=REGION)


def stream_bedrock_reply(prompt: str, system_prompt: str, max_retries: int = 3) -> None:
    """Stream tokens live to the terminal with automatic ThrottlingException retry."""
    for attempt in range(max_retries):
        try:
            response = client.converse_stream(
                modelId=MODEL_ID,
                # Adding a cachePoint tells Bedrock to cache long repeated system prompts
                system=[
                    {"text": system_prompt},
                    {"cachePoint": {"type": "default"}},
                ],
                messages=[{"role": "user", "content": [{"text": prompt}]}],
                inferenceConfig={"temperature": 0.0, "maxTokens": 250},
            )

            print("=== Streaming Reply ===")
            for event in response["stream"]:
                if "contentBlockDelta" in event:
                    chunk = event["contentBlockDelta"]["delta"].get("text", "")
                    print(chunk, end="", flush=True)
                elif "metadata" in event:
                    usage = event["metadata"].get("usage", {})
                    print(f"\n\n[Usage] totalTokens={usage.get('totalTokens', 0)}")
            return

        except ClientError as exc:
            code = exc.response["Error"]["Code"]
            if code == "ThrottlingException" and attempt < max_retries - 1:
                wait_sec = 2 ** attempt
                print(f"[Throttled] Retrying in {wait_sec}s...")
                time.sleep(wait_sec)
            else:
                raise


if __name__ == "__main__":
    wbd_policy_context = (
        "You are the WBD Ad-Sales Assistant. Always answer concisely. "
        "Q4 CTV Standard CPM is $32.00 with a $50,000 minimum spend and 4-week minimum flight."
    )
    stream_bedrock_reply(
        prompt="Summarize our Q4 CTV package in 2 bullet points.",
        system_prompt=wbd_policy_context,
    )
