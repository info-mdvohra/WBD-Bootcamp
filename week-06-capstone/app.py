"""
Week 6 Capstone: FastAPI REST API wrapping the GenAI Pipeline
Run locally: uvicorn app:app --reload
"""

import os
import re
import time
import boto3
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from dotenv import load_dotenv

# 1. Load environment variables (.env keeps credentials out of Git)
load_dotenv()
REGION = os.getenv("AWS_REGION", "us-east-1")
MODEL_ID = os.getenv("BEDROCK_MODEL_ID", "us.anthropic.claude-sonnet-4-20250514-v1:0")
client = boto3.client("bedrock-runtime", region_name=REGION)

# 2. Create the FastAPI application
app = FastAPI(
    title="WBD GenAI Capstone API",
    description="Enterprise GenAI & Agentic AI Capstone Service",
    version="1.0.0",
)


class AskRequest(BaseModel):
    question: str = Field(..., min_length=2, description="User question for the GenAI assistant")


class AskResponse(BaseModel):
    question: str
    answer: str
    latency_ms: float
    guardrail_redacted: bool = False


def apply_input_guardrails(text: str) -> tuple[bool, str, bool]:
    """Block obvious prompt injections and mask email PII before calling Bedrock."""
    if "ignore previous instructions" in text.lower():
        return False, "Blocked: Potential prompt injection detected.", False
    cleaned = re.sub(r"[\w.-]+@[\w.-]+\.\w+", "[REDACTED_EMAIL]", text)
    return True, cleaned, (cleaned != text)


@app.get("/health")
def health_check():
    """Quick health endpoint for Docker / load balancers."""
    return {"status": "ok"}


@app.post("/ask", response_model=AskResponse)
def ask_assistant(req: AskRequest):
    """Send a question to Bedrock (swap this body with your Week 2-5 RAG/Agent call)."""
    is_safe, safe_q, was_redacted = apply_input_guardrails(req.question)
    if not is_safe:
        raise HTTPException(status_code=400, detail=safe_q)

    start = time.time()
    resp = client.converse(
        modelId=MODEL_ID,
        system=[{"text": "You are the WBD Enterprise GenAI Assistant. Be concise and accurate."}],
        messages=[{"role": "user", "content": [{"text": safe_q}]}],
        inferenceConfig={"temperature": 0.0, "maxTokens": 250},
    )
    latency_ms = round((time.time() - start) * 1000, 1)
    answer = resp["output"]["message"]["content"][0]["text"]

    return AskResponse(
        question=safe_q,
        answer=answer,
        latency_ms=latency_ms,
        guardrail_redacted=was_redacted,
    )
