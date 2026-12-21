"""
Week 2 Lab (Starter): Enterprise RAG Q&A with Citations
Complete the TODOs below and run: python labs/lab2_starter.py
"""

import os
from pathlib import Path
from dotenv import load_dotenv
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_aws import BedrockEmbeddings, ChatBedrockConverse
from langchain_community.vectorstores import FAISS

# 1. Load AWS settings from .env (same setup as Week 1)
load_dotenv()
REGION = os.getenv("AWS_REGION", "us-east-1")
MODEL_ID = os.getenv("BEDROCK_MODEL_ID", "us.anthropic.claude-sonnet-4-20250514-v1:0")
EMBED_ID = os.getenv("BEDROCK_EMBED_MODEL_ID", "amazon.titan-embed-text-v2:0")

# 2. Load sample PDF and split into overlapping chunks (works from any folder)
pdf_path = Path(__file__).resolve().parent.parent / "datasets" / "ad_rate_card_2026.pdf"
loader = PyPDFLoader(str(pdf_path))
docs = loader.load()

# TODO 1: Initialize RecursiveCharacterTextSplitter with chunk_size=500, chunk_overlap=75
# and split `docs` into `chunks`.
chunks = []

# TODO 2: Create BedrockEmbeddings(model_id=EMBED_ID, region_name=REGION)
# and build a local FAISS vector store using FAISS.from_documents(chunks, embeddings).
vector_db = None

# 3. Ask a question and retrieve Top 2 most relevant chunks
question = "What is the minimum spend for a Q4 CTV campaign?"
# TODO 3: Call vector_db.similarity_search(question, k=2)
matches = []

# Build a context block that includes source filename and page number
context = "\n\n".join(
    f"[Source: {m.metadata.get('source')}, p.{m.metadata.get('page', 0) + 1}]\n{m.page_content}"
    for m in matches
)

# TODO 4: Initialize ChatBedrockConverse(model=MODEL_ID, region_name=REGION, temperature=0.0),
# construct a strict grounding prompt ("Answer the question ONLY using the context below..."),
# invoke the LLM, and print the response content.
