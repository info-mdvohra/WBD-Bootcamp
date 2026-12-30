"""
AWS Bedrock Deep-Dive 2: Managed RAG with Amazon S3 + Bedrock Knowledge Bases.
Uses `bedrock-agent-runtime` (NOT `bedrock-runtime`) to call retrieve_and_generate().

Run: python aws-bedrock-deep-dive/02_bedrock_knowledge_base_rag.py
"""

import os
import boto3
from dotenv import load_dotenv

load_dotenv()
REGION = os.getenv("AWS_REGION", "us-east-1")
KB_ID = os.getenv("BEDROCK_KB_ID", "REPLACE_WITH_YOUR_KB_ID")
MODEL_ARN = os.getenv(
    "BEDROCK_MODEL_ARN",
    f"arn:aws:bedrock:{REGION}::foundation-model/anthropic.claude-3-5-sonnet-20241022-v2:0",
)

# Note: Knowledge Bases use the `bedrock-agent-runtime` boto3 client
agent_runtime = boto3.client("bedrock-agent-runtime", region_name=REGION)


def ask_knowledge_base(question: str, year_filter: int = 2026) -> dict:
    """Query an Amazon S3-backed Bedrock Knowledge Base with metadata filtering."""
    response = agent_runtime.retrieve_and_generate(
        input={"text": question},
        retrieveAndGenerateConfiguration={
            "type": "KNOWLEDGE_BASE",
            "knowledgeBaseConfiguration": {
                "knowledgeBaseId": KB_ID,
                "modelArn": MODEL_ARN,
                "retrievalConfiguration": {
                    "vectorSearchConfiguration": {
                        "numberOfResults": 3,
                        # Metadata filter prevents stale 2024/2025 rate cards from leaking in
                        "filter": {"equals": {"key": "year", "value": year_filter}},
                    }
                },
            },
        },
    )

    answer = response["output"]["text"]
    sources = []
    for citation in response.get("citations", []):
        for ref in citation.get("retrievedReferences", []):
            uri = ref.get("location", {}).get("s3Location", {}).get("uri")
            if uri:
                sources.append(uri)
    return {"answer": answer, "sources": sorted(set(sources))}


if __name__ == "__main__":
    if KB_ID == "REPLACE_WITH_YOUR_KB_ID":
        print("Set BEDROCK_KB_ID in your .env file to query your live S3 Knowledge Base.")
    else:
        res = ask_knowledge_base("What is the minimum spend for a Q4 CTV campaign?")
        print("=== Managed Bedrock KB Answer ===")
        print(res["answer"])
        print("\n=== S3 Citations ===")
        for src in res["sources"]:
            print("-", src)
