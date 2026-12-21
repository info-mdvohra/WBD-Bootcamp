"""
Week 2 Lab (Reference Solution): Enterprise RAG Q&A with Citations
Run from week-02/: python labs/lab2_solution.py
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

# 2. Load a sample PDF and split it into overlapping chunks (works from any folder)
pdf_path = Path(__file__).resolve().parent.parent / "datasets" / "ad_rate_card_2026.pdf"
loader = PyPDFLoader(str(pdf_path))
docs = loader.load()
splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=75)
chunks = splitter.split_documents(docs)  # Keeps filename & page metadata

# 3. Create embeddings and store them in a local FAISS vector database
embeddings = BedrockEmbeddings(model_id=EMBED_ID, region_name=REGION)
vector_db = FAISS.from_documents(chunks, embeddings)

# 4. Ask a question and retrieve the Top 2 most relevant chunks
question = "What is the minimum spend for a Q4 CTV campaign?"
matches = vector_db.similarity_search(question, k=2)

# Build a context block that includes source filename and page number
context = "\n\n".join(
    f"[Source: {m.metadata.get('source')}, p.{m.metadata.get('page', 0) + 1}]\n{m.page_content}"
    for m in matches
)

# 5. Ask AWS Bedrock to answer strictly from the retrieved context
llm = ChatBedrockConverse(model=MODEL_ID, region_name=REGION, temperature=0.0)
prompt = (
    "Answer the question ONLY using the context below. Always include the source citation.\n\n"
    f"Context:\n{context}\n\nQuestion: {question}"
)
reply = llm.invoke(prompt)

print("=== RAG Answer ===")
print(reply.content)
