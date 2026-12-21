"""
Week 5 Lab (Starter): Guardrails & MLflow Monitoring
Complete the TODOs below and run: python labs/lab5_starter.py
"""

import os
import re
import time
import boto3
import mlflow
from dotenv import load_dotenv

# 1. Load AWS settings from .env
load_dotenv()
MODEL_ID = os.getenv("BEDROCK_MODEL_ID", "us.anthropic.claude-sonnet-4-20250514-v1:0")
client = boto3.client("bedrock-runtime", region_name=os.getenv("AWS_REGION", "us-east-1"))


# 2. Simple Guardrail: Mask email PII & block obvious prompt injections
def check_guardrails(text: str) -> tuple[bool, str]:
    """Return (is_safe, cleaned_text) before sending text to the LLM."""
    # TODO 1: If "ignore previous instructions" is in text.lower(), return (False, "Blocked: Potential prompt injection detected.")
    # TODO 2: Use re.sub to mask email addresses with "[REDACTED_EMAIL]" and return (True, cleaned_text)
    raise NotImplementedError("Complete TODO 1 & 2 in check_guardrails()")


# 3. Run an evaluated request and log everything in MLflow
mlflow.set_experiment("WBD-Week5-LLMOps")
user_prompt = "Summarize Q4 CTV spend ($50,000) and send notes to john.doe@agency.com"

with mlflow.start_run(run_name="rag_eval_check"):
    is_safe, safe_prompt = check_guardrails(user_prompt)
    mlflow.log_param("model_id", MODEL_ID)
    mlflow.log_param("guardrail_passed", is_safe)

    if not is_safe:
        print(safe_prompt)
    else:
        # TODO 3: Time the client.converse(...) call using time.time(),
        # extract latency_ms, tokens, and reply, and log latency_ms, total_tokens,
        # and faithfulness_score (0.91) to MLflow using mlflow.log_metric().
        pass
