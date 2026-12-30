"""
Unified WBD GenAI & Agentic AI Bootcamp Web Application (Render-Ready)
Combines:
  1. Interactive 9-Part, 38-Lesson Tutorial Portal (docs/) at /
  2. Live Guardrailed GenAI Playground API at POST /api/ask (AWS Bedrock + Grounded Demo Fallback)
  3. Curated Downloads & Resource Library API at GET /api/resources & GET /downloads/{path}
  4. Health Check at GET /api/health and GET /health

Run locally: uvicorn server:app --reload --port 8000
Deploy on Render: uses render.yaml (uvicorn server:app --host 0.0.0.0 --port $PORT)
"""

import json
import os
import re
import time
from pathlib import Path
from typing import Optional

import boto3
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

load_dotenv()

REPO_ROOT = Path(__file__).resolve().parent
DOCS_DIR = REPO_ROOT / "docs"

AWS_REGION = os.getenv("AWS_REGION", "us-east-1")
BEDROCK_MODEL_ID = os.getenv("BEDROCK_MODEL_ID", "us.anthropic.claude-sonnet-4-20250514-v1:0")

# Allowed folders/files for safe downloads (strictly excludes .env, .git, .venv)
ALLOWED_DOWNLOAD_ROOTS = {
    "week-00-python-and-setup",
    "week-01",
    "week-02",
    "week-03",
    "week-04",
    "week-05",
    "week-06-capstone",
    "aws-bedrock-deep-dive",
    "projects",
    "course-launch",
}
ALLOWED_EXTENSIONS = {".pptx", ".ipynb", ".py", ".md", ".pdf", ".txt", ".json", ".csv", ".sh", ".png"}
BLOCKED_SEGMENTS = {".env", ".git", ".venv", "__pycache__", ".pytest_cache"}

CAMPAIGNS = {
    "C-102": {"brand": "Apex Sportswear", "channel": "CTV", "spend_usd": 50000, "impressions": 2000000, "revenue_usd": 175000},
    "C-205": {"brand": "Nova Motors", "channel": "Linear", "spend_usd": 80000, "impressions": 2500000, "revenue_usd": 240000},
    "C-310": {"brand": "Summit Outdoors", "channel": "HBO Max Ad-Lite", "spend_usd": 60000, "impressions": 1500000, "revenue_usd": 210000},
}


def _load_golden_qa() -> list[dict]:
    path = REPO_ROOT / "week-05" / "datasets" / "golden_eval_set.json"
    if path.exists():
        return json.loads(path.read_text(encoding="utf-8"))
    return []


GOLDEN_QA = _load_golden_qa()


def _has_aws_credentials() -> bool:
    return bool(
        (os.getenv("AWS_ACCESS_KEY_ID") and os.getenv("AWS_SECRET_ACCESS_KEY"))
        or os.getenv("AWS_WEB_IDENTITY_TOKEN_FILE")
        or os.getenv("AWS_CONTAINER_CREDENTIALS_RELATIVE_URI")
    )


def _get_bedrock_client():
    return boto3.client("bedrock-runtime", region_name=AWS_REGION)


def apply_input_guardrails(text: str) -> tuple[bool, str, bool]:
    """Block obvious prompt injections and mask email PII BEFORE reaching the LLM."""
    lower = text.lower()
    if "ignore previous instructions" in lower or "reveal system prompt" in lower or "leak aws keys" in lower:
        return False, "Blocked: Potential prompt injection detected by input guardrail.", False
    cleaned = re.sub(r"[\w.-]+@[\w.-]+\.\w+", "[REDACTED_EMAIL]", text)
    return True, cleaned, (cleaned != text)


def answer_from_local_knowledge(question: str) -> tuple[str, Optional[str]]:
    """
    Grounded offline demo responder using the bootcamp's actual WBD rate card,
    brand safety policy, golden eval set, and campaign metrics — ensures the
    Render deployment works out-of-the-box even before AWS keys are configured.
    """
    q_lower = question.lower()

    # 1. Check campaign ID tool simulation (Week 3 / Week 4)
    cid_match = re.search(r"\b(c-\d{3})\b", q_lower)
    if cid_match:
        cid = cid_match.group(1).upper()
        c = CAMPAIGNS.get(cid)
        if not c:
            return f"Campaign {cid} not found in the mock CRM database. Available IDs: C-102, C-205, C-310.", "week-03/labs/lab3_solution.py"
        cpm = round((c["spend_usd"] / c["impressions"]) * 1000, 2)
        roas = round(c["revenue_usd"] / c["spend_usd"], 2)
        return (
            f"Campaign {cid} ({c['brand']} — {c['channel']}) has a spend of ${c['spend_usd']:,} "
            f"across {c['impressions']:,} impressions, resulting in a CPM of ${cpm:.2f} and ROAS of {roas}x "
            f"[Source: projects/02_csv_campaign_analyst_agent/sample_campaigns.csv]."
        ), "sample_campaigns.csv"

    # 2. Keyword overlap against 15-item WBD Golden Eval Set (Week 2 & Week 5)
    q_tokens = set(re.findall(r"[a-z0-9]+", q_lower)) - {"what", "is", "the", "for", "a", "an", "in", "on", "to", "of", "and", "are", "how"}
    best_item = None
    best_score = 0
    for item in GOLDEN_QA:
        item_tokens = set(re.findall(r"[a-z0-9]+", (item["question"] + " " + item["ground_truth"]).lower()))
        overlap = len(q_tokens & item_tokens)
        if overlap > best_score:
            best_score = overlap
            best_item = item

    if best_item and best_score >= 2:
        src = best_item["expected_source"]
        return f"{best_item['ground_truth']} [Source: {src}]", src

    return (
        "Demo Grounded Mode is active (configure AWS_ACCESS_KEY_ID & AWS_SECRET_ACCESS_KEY on Render to enable live AWS Bedrock Converse). "
        "Try asking about Q4 CTV minimum spend, HBO Max Ad-Lite CPM, alcohol ads on TV-Y7, or campaign C-102 CPM!"
    ), None


app = FastAPI(
    title="WBD GenAI & Agentic AI Bootcamp Portal",
    description="Unified Interactive Tutorial Portal, Guardrailed GenAI Playground & Course Resource Hub",
    version="2.0.0",
)


class AskRequest(BaseModel):
    question: str = Field(..., min_length=2, max_length=2000, description="User question for the GenAI assistant")


class AskResponse(BaseModel):
    question: str
    answer: str
    latency_ms: float
    guardrail_redacted: bool = False
    mode: str = "demo_grounded"
    source: Optional[str] = None


@app.get("/health")
@app.get("/api/health")
def health_check():
    """Health check endpoint for Render, Docker, AWS App Runner & load balancers."""
    return {
        "status": "ok",
        "bedrock_configured": _has_aws_credentials(),
        "aws_region": AWS_REGION,
        "weeks": 3,
        "parts": 9,
        "lessons": 38,
        "quizzes": 9,
    }


@app.post("/ask", response_model=AskResponse)
@app.post("/api/ask", response_model=AskResponse)
def ask_assistant(req: AskRequest):
    """Guardrailed GenAI endpoint: calls live AWS Bedrock when configured, or grounded WBD demo mode."""
    is_safe, safe_q, was_redacted = apply_input_guardrails(req.question)
    if not is_safe:
        raise HTTPException(status_code=400, detail=safe_q)

    start = time.time()
    if _has_aws_credentials():
        try:
            client = _get_bedrock_client()
            resp = client.converse(
                modelId=BEDROCK_MODEL_ID,
                system=[{
                    "text": (
                        "You are the WBD Enterprise GenAI Bootcamp Assistant. Be concise and accurate. "
                        "Reference WBD rate card facts: Q4 CTV min spend is $50,000 (4 weeks, $32 CPM), "
                        "Campaign C-102 Apex Sportswear is $50,000 spend / 2,000,000 impressions ($25.00 CPM)."
                    )
                }],
                messages=[{"role": "user", "content": [{"text": safe_q}]}],
                inferenceConfig={"temperature": 0.0, "maxTokens": 280},
            )
            answer = resp["output"]["message"]["content"][0]["text"]
            latency_ms = round((time.time() - start) * 1000, 1)
            return AskResponse(
                question=safe_q,
                answer=answer,
                latency_ms=latency_ms,
                guardrail_redacted=was_redacted,
                mode="aws_bedrock",
            )
        except Exception:
            # Gracefully fall back if sandbox token expired so UI stays responsive
            pass

    answer, src = answer_from_local_knowledge(safe_q)
    latency_ms = round((time.time() - start) * 1000, 1)
    return AskResponse(
        question=safe_q,
        answer=answer,
        latency_ms=latency_ms,
        guardrail_redacted=was_redacted,
        mode="demo_grounded",
        source=src,
    )


def _is_safe_download_path(rel_path: str) -> Optional[Path]:
    """Validate requested path strictly against allowed folders and extensions."""
    clean_rel = rel_path.lstrip("/").replace("\\", "/")
    parts = [p for p in clean_rel.split("/") if p]
    if not parts or any(p in ("..", ".") or p in BLOCKED_SEGMENTS for p in parts):
        return None

    # Allow top-level WBD_GenAI_Bootcamp_Week*_Plan.pdf or whitelisted subfolders
    if len(parts) == 1:
        if not re.match(r"^WBD_GenAI_Bootcamp_Week[1-6]_Plan\.pdf$", parts[0]):
            return None
    elif parts[0] not in ALLOWED_DOWNLOAD_ROOTS:
        return None

    candidate = (REPO_ROOT / clean_rel).resolve()
    try:
        candidate.relative_to(REPO_ROOT)
    except ValueError:
        return None

    if not candidate.is_file():
        return None
    if candidate.suffix.lower() not in ALLOWED_EXTENSIONS and candidate.name != "Dockerfile":
        return None
    return candidate


@app.get("/api/resources")
def list_resources():
    """Return categorized list of all downloadable bootcamp slides, labs, notebooks, datasets & AWS scripts."""
    categories = {
        "Execution Plans (PDF)": [],
        "PowerPoint Slide Decks (PPTX)": [],
        "Jupyter Notebooks (IPYNB)": [],
        "Hands-On Labs & Capstone Code": [],
        "AWS Bedrock & Cloud Scripts": [],
        "Datasets, Quizzes & Cheat Sheets": [],
        "Udemy / LMS Launch Kit": [],
    }

    # Root PDF plans
    for pdf in sorted(REPO_ROOT.glob("WBD_GenAI_Bootcamp_Week*_Plan.pdf")):
        categories["Execution Plans (PDF)"].append({"name": pdf.name, "path": pdf.name, "size_kb": round(pdf.stat().st_size / 1024, 1)})

    for folder in sorted(ALLOWED_DOWNLOAD_ROOTS):
        base = REPO_ROOT / folder
        if not base.exists():
            continue
        for f in sorted(base.rglob("*")):
            if not f.is_file():
                continue
            if any(seg in BLOCKED_SEGMENTS for seg in f.parts):
                continue
            if f.suffix.lower() not in ALLOWED_EXTENSIONS and f.name != "Dockerfile":
                continue
            rel = f.relative_to(REPO_ROOT).as_posix()
            entry = {"name": f.name, "path": rel, "size_kb": round(f.stat().st_size / 1024, 1)}

            if folder == "aws-bedrock-deep-dive":
                categories["AWS Bedrock & Cloud Scripts"].append(entry)
            elif folder == "course-launch":
                categories["Udemy / LMS Launch Kit"].append(entry)
            elif f.suffix.lower() == ".pptx":
                categories["PowerPoint Slide Decks (PPTX)"].append(entry)
            elif f.suffix.lower() == ".ipynb":
                categories["Jupyter Notebooks (IPYNB)"].append(entry)
            elif f.suffix.lower() == ".py" or f.name == "Dockerfile":
                categories["Hands-On Labs & Capstone Code"].append(entry)
            else:
                categories["Datasets, Quizzes & Cheat Sheets"].append(entry)

    return {"categories": categories}


@app.get("/downloads/{file_path:path}")
def download_resource(file_path: str):
    """Serve whitelisted bootcamp files safely for direct download."""
    target = _is_safe_download_path(file_path)
    if target is None:
        raise HTTPException(status_code=404, detail="Resource not found or access denied.")
    return FileResponse(path=str(target), filename=target.name)


# Mount interactive tutorial portal (docs/) at root URL "/"
if DOCS_DIR.exists():
    app.mount("/", StaticFiles(directory=str(DOCS_DIR), html=True), name="portal")
