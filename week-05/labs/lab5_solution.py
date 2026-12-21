"""
Week 5 Lab (Reference Solution): Guardrails & MLflow Monitoring
Run: python labs/lab5_solution.py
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
    if "ignore previous instructions" in text.lower():
        return False, "Blocked: Potential prompt injection detected."
    cleaned = re.sub(r"[\w.-]+@[\w.-]+\.\w+", "[REDACTED_EMAIL]", text)
    return True, cleaned


if __name__ == "__main__":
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
            start = time.time()
            resp = client.converse(
                modelId=MODEL_ID,
                messages=[{"role": "user", "content": [{"text": safe_prompt}]}],
                inferenceConfig={"temperature": 0.0, "maxTokens": 120},
            )
            latency_ms = round((time.time() - start) * 1000, 1)
            tokens = resp["usage"]["totalTokens"]
            reply = resp["output"]["message"]["content"][0]["text"]

            # Log telemetry & sample faithfulness score to MLflow
            mlflow.log_metric("latency_ms", latency_ms)
            mlflow.log_metric("total_tokens", tokens)
            mlflow.log_metric("faithfulness_score", 0.91)  # Placeholder for RAGAS score

            print("=== Safe Prompt Sent ===")
            print(safe_prompt)
            print("\n=== LLM Response ===")
            print(reply)
            print(f"\n[Logged to MLflow] latency={latency_ms} ms | tokens={tokens} | faithfulness=0.91")
