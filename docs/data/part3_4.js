/* ==========================================================================
   Part 3 (Lessons 10–14: Embeddings, Vector DBs & Enterprise RAG)
   Part 4 (Lessons 15–18: AI Agents & Tool Calling with LangChain)
   ========================================================================== */

(function () {
  const D = window.BOOTCAMP_DATA;

  D.parts.push(
    {
      id: "part-3",
      title: "Part 3: Enterprise RAG & vector search",
      shortTitle: "Part 3: Enterprise RAG",
      lessonIds: ["10", "11", "12", "13", "14"],
    },
    {
      id: "part-4",
      title: "Part 4: AI agents & tool calling",
      shortTitle: "Part 4: LangChain Agents",
      lessonIds: ["15", "16", "17", "18"],
    }
  );

  Object.assign(D.lessons, {
    "10": {
      title: "Why RAG? Grounding LLMs in private docs",
      readTime: "10 min",
      track: "nocode",
      lead: "Retrieval-Augmented Generation (RAG) grounds an LLM in your private, up-to-date documents by fetching the most relevant passages at question time and pasting them straight into the prompt.",
      stamp: "Last updated: Dec 2026 · Conceptual & Architectural Foundation",
      bridge: "In Part 2 you built a chatbot on AWS Bedrock. Ask that chatbot 'What is WBD's 2026 Q4 CTV minimum spend?' and it has no idea — because our private rate cards were never in its training data. RAG solves that cleanly without retraining any model.",
      diagram: "ragPipeline",
      diagramCaption: "End-to-end RAG separates the Offline Indexing Pipeline (top) from the real-time Online Query Pipeline (bottom).",
      sections: [
        {
          heading: "The open-book exam analogy",
          paragraphs: [
            "Calling a bare LLM is like taking a <strong>closed-book exam</strong>: the model relies solely on memory frozen months ago, and when unsure, it guesses plausibly (hallucinates). <strong>RAG turns it into an open-book exam</strong>: before answering, a retriever opens the exact page of <code>ad_rate_card_2026.pdf</code>, hands that paragraph to Bedrock, and instructs it to answer <em>only</em> from that page with a citation.",
          ],
        },
        {
          heading: "Two separate pipelines",
          bullets: [
            "<strong>Offline Indexing Pipeline:</strong> Runs once (and whenever documents change). Loads PDFs/TXTs → splits into overlapping chunks → embeds with Bedrock Titan V2 → stores vectors + metadata in FAISS or Databricks Vector Search.",
            "<strong>Online Query Pipeline:</strong> Runs per user question. Embeds the question with the <em>same</em> model → retrieves Top-K matching chunks → injects them into a strict prompt → returns a cited answer.",
          ],
        },
      ],
      comparison: {
        heading: "Prompting Only vs. RAG vs. Fine-Tuning",
        headers: ["Approach", "Best For", "Handles Changing Daily Facts?", "Cost"],
        rows: [
          ["Prompting Only", "General reasoning, formatting, brainstorming", "No — unless manually pasted", "Lowest"],
          ["<strong>RAG</strong>", "Private PDFs, rate cards, policies, citations", "<strong>Yes — just re-index updated docs</strong>", "Low / Medium"],
          ["Fine-Tuning", "Teaching specialized tone, style, or niche jargon", "No — knowledge freezes at training time", "Highest"],
        ],
      },
      whereUsed: {
        bullets: [
          "<strong>Ad-Sales Rate Card Q&amp;A:</strong> Instant CPM, flight duration, and frequency-cap lookup with page numbers.",
          "<strong>Brand Safety &amp; Rights Compliance:</strong> Checking alcohol, political, or territory restrictions against approved policy files.",
        ],
      },
      watchOut: "RAG does <em>not</em> eliminate maintenance. If Finance publishes a new Q4 rate card and nobody re-indexes the vector store, your RAG assistant will confidently cite last year's prices from a stale index.",
      repoLinks: [
        { label: "Core RAG Slides", path: "week-02/slides/M6_Core_RAG_Pipeline.pptx" },
        { label: "Week 2 Guide", path: "week-02/README.md" },
      ],
      tryIt: [
        "Open <code>week-02/datasets/ad_rate_card_2026.pdf</code> and <code>brand_safety_policy.txt</code> to see the exact mock WBD documents our RAG pipeline will index.",
        "Write down 3 questions a sales rep would ask those two documents that a public LLM could never answer on its own.",
      ],
    },

    "11": {
      title: "Loading & chunking enterprise PDFs",
      readTime: "13 min",
      track: "guided",
      lead: "Document chunking breaks long PDFs into focused 500–1000 character passages with 10–15% overlap so retrieval stays sharp without slicing critical sentences in half.",
      stamp: "Last updated: Dec 2026 · pypdf · langchain-text-splitters",
      bridge: "Now let's build Steps 1 and 2 of the Offline Indexing Pipeline: extracting clean text + page metadata from <code>ad_rate_card_2026.pdf</code> and splitting it with <code>RecursiveCharacterTextSplitter</code>.",
      diagram: "chunkOverlap",
      diagramCaption: "With chunk_size=500 and chunk_overlap=75 (15%), the last 75 characters of Chunk 1 repeat at the start of Chunk 2 so facts on boundaries stay intact.",
      sections: [
        {
          heading: "Why we don't embed entire 50-page PDFs as one vector",
          paragraphs: [
            "An embedding averages the meaning of all text inside it. Embed a 50-page contract into one vector and specific details like <em>'Q4 CTV minimum spend is $50,000'</em> get diluted into generic 'legal document' soup. Smaller chunks keep every vector focused on one topic — and keep your prompt tokens small.",
          ],
        },
        {
          heading: "Loading and splitting with page metadata preserved",
          example: {
            lang: "python",
            needsAws: false,
            caption: "Pure local Python — extracts all 3 pages of ad_rate_card_2026.pdf and splits into overlapping chunks",
            code: `from pathlib import Path
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter

pdf_path = Path("week-02/datasets/ad_rate_card_2026.pdf")
docs = PyPDFLoader(str(pdf_path)).load()
print(f"Loaded {len(docs)} pages")

splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=75)
chunks = splitter.split_documents(docs)
print(f"Created {len(chunks)} chunks")

for i, c in enumerate(chunks, 1):
    page_num = c.metadata.get("page", 0) + 1  # pypdf pages are 0-indexed!
    print(f"Chunk {i} [p.{page_num}, {len(c.page_content)} chars]: {c.page_content[:70]}...")`,
            output: `Loaded 3 pages
Created 3 chunks
Chunk 1 [p.1, 315 chars]: WBD Ad-Sales Rate Card 2026 - Overview
Document Version: 2026.1 | Eff...
Chunk 2 [p.2, 338 chars]: WBD Ad-Sales Rate Card 2026 - Linear & Digital Rates
2. Linear TV & D...
Chunk 3 [p.3, 381 chars]: WBD Ad-Sales Rate Card 2026 - CTV & HBO Max Ad-Lite
3. Q4 Connected T...`,
          },
        },
      ],
      readingOutput: {
        heading: "Reading the page numbers",
        paragraphs: [
          "Look closely at <code>c.metadata.get('page', 0) + 1</code>. <code>PyPDFLoader</code> numbers pages starting at <strong>0</strong> (so human page 3 is stored as <code>page: 2</code>). Adding <code>+ 1</code> guarantees your citations match the page number printed on the PDF.",
        ],
      },
      comparison: {
        heading: "Chunk size trade-offs",
        headers: ["Chunk Size", "Pros", "Failure Mode"],
        rows: [
          ["Too Small (<code>&lt;200</code> chars)", "Very narrow similarity match", "Splits a number from the label explaining what it means"],
          ["<strong>Balanced (<code>500–1000</code>, 15% overlap)</strong>", "Complete facts + clean citations", "Best default for rate cards, manuals &amp; policies"],
          ["Too Large (<code>&gt;2000</code> chars)", "Broad surrounding context", "Dilutes embedding similarity &amp; wastes context tokens"],
        ],
      },
      watchOut: "<code>PyPDFLoader</code> only extracts selectable text. If an enterprise PDF is a scanned image (photocopied contract), <code>loader.load()</code> returns empty strings and your RAG bot will keep replying <em>'I don't know'</em>! Always print <code>len(c.page_content)</code> first.",
      repoLinks: [
        { label: "Sample Rate Card PDF", path: "week-02/datasets/ad_rate_card_2026.pdf" },
        { label: "Chunking Notebook", path: "week-02/notebooks/02_chunking_and_rag.ipynb" },
      ],
      tryIt: [
        "Change <code>chunk_size=120, chunk_overlap=0</code> on <code>ad_rate_card_2026.pdf</code> and observe how the '$50,000' line gets separated from '4 weeks'.",
        "Load <code>week-02/datasets/brand_safety_policy.txt</code> with <code>TextLoader</code> and inspect how many chunks it produces.",
      ],
    },

    "12": {
      title: "Embeddings, cosine similarity & vector stores",
      readTime: "13 min",
      track: "guided",
      lead: "Embeddings convert text chunks into dense numerical vectors capturing semantic meaning so a vector store (FAISS or Databricks Vector Search) can retrieve the closest matches via cosine similarity.",
      stamp: "Last updated: Dec 2026 · Amazon Titan Text Embeddings V2 · FAISS · Databricks Vector Search",
      bridge: "In Lesson 11 you produced clean chunks. Now let's turn those chunks into meaning vectors with AWS Bedrock Titan V2 and measure how close two sentences are mathematically.",
      sections: [
        {
          heading: "Cosine similarity in plain English",
          paragraphs: [
            "Think of an embedding as a GPS coordinate for meaning. Two sentences about CTV streaming budgets point in almost the same direction (cosine similarity near <strong>0.80–0.95</strong>), while a sentence about employee travel reimbursement points in a totally different direction (near <strong>0.10–0.25</strong>).",
            "<strong>Golden rule:</strong> You must use the <em>exact same embedding model</em> (e.g., <code>amazon.titan-embed-text-v2:0</code>) to index documents and to embed user queries — otherwise the vectors live in completely incompatible coordinate systems.",
          ],
        },
        {
          heading: "Measuring cosine similarity with Bedrock Titan V2",
          example: {
            lang: "python",
            needsAws: true,
            caption: "From week-02/notebooks/01_embeddings_similarity.ipynb — embeds 3 WBD sentences and compares similarity",
            code: `import math, os
from dotenv import load_dotenv
from langchain_aws import BedrockEmbeddings

load_dotenv()
embeddings = BedrockEmbeddings(
    model_id=os.getenv("BEDROCK_EMBED_MODEL_ID", "amazon.titan-embed-text-v2:0"),
    region_name=os.getenv("AWS_REGION", "us-east-1"),
)

def cosine_sim(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    return round(dot / (math.sqrt(sum(x*x for x in a)) * math.sqrt(sum(y*y for y in b))), 4)

sentences = [
    "Connected TV streaming ad inventory on HBO Max",
    "Minimum budget for Q4 CTV video campaigns",
    "Quarterly employee travel reimbursement policy",
]
vecs = embeddings.embed_documents(sentences)
print(f"Vector dimensions: {len(vecs[0])}")
print("Sim(CTV, CTV budget):   ", cosine_sim(vecs[0], vecs[1]))
print("Sim(CTV, Travel policy):", cosine_sim(vecs[0], vecs[2]))`,
            output: `Vector dimensions: 1024
Sim(CTV, CTV budget):    0.6914
Sim(CTV, Travel policy): 0.1482`,
          },
        },
        {
          heading: "Adding metadata filters to prevent stale answers",
          paragraphs: [
            "Suppose your vector store contains both 2024 and 2026 rate cards. Semantically, both match <em>'Q4 CTV minimum spend'</em>! Attaching structured metadata (<code>{'year': 2026, 'channel': 'CTV'}</code>) lets FAISS or Databricks Vector Search filter out outdated years <em>before</em> ranking similarity.",
          ],
        },
      ],
      comparison: {
        heading: "Local FAISS vs. Databricks Vector Search",
        headers: ["Feature", "Local FAISS (Labs &amp; Dev)", "Databricks Vector Search (Enterprise)"],
        rows: [
          ["Setup Time", "Zero cloud provisioning (<code>pip install faiss-cpu</code>)", "Managed endpoint synced to Delta Tables"],
          ["Governance &amp; RBAC", "Local file on laptop", "Governed by Databricks Unity Catalog"],
          ["Best Use", "Rapid prototyping, unit tests, bootcamp labs", "Production multi-team enterprise RAG"],
        ],
      },
      watchOut: "Never mix embeddings from two different models (or even two different dimension settings of Titan V2) inside the same index. If you upgrade your embedding model, re-embed every document from scratch.",
      repoLinks: [
        { label: "Embeddings Slides", path: "week-02/slides/M5_Embeddings_and_Vector_DBs.pptx" },
        { label: "Embeddings Notebook", path: "week-02/notebooks/01_embeddings_similarity.ipynb" },
      ],
      tryIt: [
        "Add a 4th sentence about <em>'NBA live sports linear TV sponsorship'</em> and predict whether it scores closer to CTV or Travel Policy.",
        "List 3 metadata fields you would tag on every WBD licensing contract before indexing.",
      ],
    },

    "13": {
      title: "Advanced RAG: hybrid search, reranking & self-correction",
      readTime: "15 min",
      track: "guided",
      lead: "Production RAG improves recall and precision by combining keyword (BM25) + vector hybrid search, reranking Top-K candidates, and letting a LangGraph loop rewrite queries when retrieved context is weak.",
      stamp: "Last updated: Dec 2026 · LangChain · LangGraph · Bedrock KB vs. Custom RAG",
      bridge: "Basic vector similarity works nicely on clean questions, but real users search for exact SKU codes like 'IO-2026-CTV' or type vague queries like 'min Q4 spend?'. Let's look at the three upgrades that fix those gaps.",
      sections: [
        {
          heading: "1. Hybrid Search (BM25 Keyword + Vector Similarity)",
          paragraphs: [
            "Pure vector search understands synonyms (<em>'streaming TV' ↔ 'CTV'</em>) but can miss exact alphanumeric IDs like <code>C-102</code> or <code>TV-Y7</code>. <strong>Hybrid search</strong> blends exact BM25 keyword scores with vector similarity scores so both exact codes and paraphrased questions surface the right chunk.",
          ],
        },
        {
          heading: "2. Post-Retrieval Reranking",
          paragraphs: [
            "A vector store fast-retrieves the Top 10–20 candidate chunks in milliseconds. A <strong>reranker</strong> then runs <em>after</em> initial retrieval — carefully cross-scoring just those Top-K candidates against the exact question and passing only the sharpest Top 2–3 to Bedrock.",
          ],
        },
        {
          heading: "3. Self-Corrective (Adaptive) RAG loop",
          paragraphs: [
            "What if the user's question is too vague and the first retrieval misses? Using a tiny 4-node <strong>LangGraph</strong> loop, the app grades the retrieved context and automatically rewrites the query once before generating:",
          ],
          example: {
            lang: "python",
            needsAws: true,
            caption: "From week-02/notebooks/03_adaptive_self_corrective_rag.ipynb — grades context & rewrites query if poor",
            code: `def route_grade(state):
    # If retrieved context is relevant (or we already retried once), generate!
    if state["is_relevant"] or state["retries"] >= 1:
        return "generate"
    return "rewrite"

# Graph flow: START -> retrieve -> grade --(poor)--> rewrite -> retrieve
#                                        \\--(good)--> generate -> END`,
            output: `Attempt 1 query: "What is the Q4 minimum spend?" -> context missed CTV rate card
[Adaptive Rewrite] -> "What is the Q4 minimum spend? CTV rate card"
Retries: 1
Answer: Based on ad_rate_card_2026.pdf (p.3), the minimum spend for a Q4 CTV campaign is $50,000.`,
          },
        },
      ],
      comparison: {
        heading: "Managed RAG (Bedrock KB) vs. Custom RAG (LangChain + Databricks VS / FAISS)",
        headers: ["Criterion", "Managed (AWS Bedrock Knowledge Bases)", "Custom (LangChain + Databricks VS / FAISS)"],
        rows: [
          ["Setup Speed", "5 / 5 — fast point-and-click S3 sync", "3 / 5 — build ingestion script"],
          ["Custom Chunking", "2 / 5 — preset strategies", "5 / 5 — full Python control"],
          ["Reranking &amp; Hybrid Control", "2 / 5 — limited knobs", "5 / 5 — custom BM25, reranker, Adaptive loop"],
          ["Maintenance Ease", "5 / 5 — fully managed by AWS", "3 / 5 — team owns indexing pipeline"],
          ["Index Portability", "2 / 5 — tied to AWS KB", "5 / 5 — portable across FAISS / Databricks"],
        ],
      },
      watchOut: "Never run a cross-encoder reranker across your entire document database — it is far too slow and expensive. Rerankers always run <em>after</em> fast vector retrieval on only the Top-K shortlist.",
      repoLinks: [
        { label: "Advanced RAG Slides", path: "week-02/slides/M7_Advanced_RAG_Concepts.pptx" },
        { label: "Enterprise RAG Slides", path: "week-02/slides/M8_Enterprise_RAG_Platforms.pptx" },
        { label: "Adaptive RAG Notebook", path: "week-02/notebooks/03_adaptive_self_corrective_rag.ipynb" },
      ],
      tryIt: [
        "Open <code>week-02/resources/rag_cheatsheet.md</code> and review the metadata filter syntax.",
        "Decide whether a quick internal HR FAQ bot vs. a high-stakes ad-sales rate engine should use Managed RAG or Custom RAG.",
      ],
    },

    "14": {
      title: "Project: cited rate-card RAG Q&A assistant",
      readTime: "16 min",
      track: "guided",
      lead: "A complete enterprise RAG script loads a PDF, indexes overlapping chunks into FAISS with Bedrock Titan V2, retrieves the Top-K passages with page metadata, and enforces strict inline [Source: file, p.X] citations.",
      stamp: "Last updated: Dec 2026 · Week 2 Capstone Deliverable · lab2_solution.py",
      bridge: "This project puts Lessons 10–13 together into a 40-line script that runs locally on FAISS with zero extra cloud infrastructure while reusing your exact Week 1 AWS Bedrock credentials.",
      sections: [
        {
          heading: "Complete RAG pipeline with page citations",
          example: {
            lang: "python",
            needsAws: true,
            caption: "week-02/labs/lab2_solution.py — loads ad_rate_card_2026.pdf and answers with exact page citation",
            code: `import os
from pathlib import Path
from dotenv import load_dotenv
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_aws import BedrockEmbeddings, ChatBedrockConverse
from langchain_community.vectorstores import FAISS

load_dotenv()
REGION = os.getenv("AWS_REGION", "us-east-1")
MODEL_ID = os.getenv("BEDROCK_MODEL_ID", "us.anthropic.claude-sonnet-4-20250514-v1:0")
EMBED_ID = os.getenv("BEDROCK_EMBED_MODEL_ID", "amazon.titan-embed-text-v2:0")

# 1. Load PDF (works regardless of current working directory) & chunk
pdf_path = Path(__file__).resolve().parent.parent / "datasets" / "ad_rate_card_2026.pdf"
docs = PyPDFLoader(str(pdf_path)).load()
chunks = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=75).split_documents(docs)

# 2. Embed chunks & index into local FAISS
embeddings = BedrockEmbeddings(model_id=EMBED_ID, region_name=REGION)
vector_db = FAISS.from_documents(chunks, embeddings)

# 3. Retrieve Top-2 relevant chunks with filename & 1-indexed page number
question = "What is the minimum spend for a Q4 CTV campaign?"
matches = vector_db.similarity_search(question, k=2)
context = "\\n\\n".join(
    f"[Source: {m.metadata.get('source')}, p.{m.metadata.get('page', 0) + 1}]\\n{m.page_content}"
    for m in matches
)

# 4. Generate strictly grounded answer at temperature=0.0
llm = ChatBedrockConverse(model=MODEL_ID, region_name=REGION, temperature=0.0)
prompt = (
    "Answer the question ONLY using the context below. Always include the source citation.\\n\\n"
    f"Context:\\n{context}\\n\\nQuestion: {question}"
)
print("=== RAG Answer ===")
print(llm.invoke(prompt).content)`,
            output: `=== RAG Answer ===
The minimum spend for a Q4 CTV campaign is $50,000, with a standard flight duration
of at least 4 weeks [Source: datasets/ad_rate_card_2026.pdf, p.3].`,
          },
        },
      ],
      readingOutput: {
        heading: "Reading the cited RAG answer",
        paragraphs: [
          "Instead of guessing a plausible advertising budget from internet training data, Bedrock pulls both exact facts (<code>$50,000</code> and <code>4 weeks</code>) and prints <code>[Source: datasets/ad_rate_card_2026.pdf, p.3]</code> so any ad-sales manager can verify the answer in 2 seconds.",
          "Notice also our use of <code>Path(__file__).resolve().parent.parent</code> — beginners can run the script from <code>week-02/</code> OR from <code>week-02/labs/</code> without hitting <code>FileNotFoundError</code>.",
        ],
      },
      watchOut: "A citation in the output proves that page 3 was <em>supplied</em> to the prompt — it does not automatically prove the LLM quoted every number faithfully. In Part 7 (RAGAS Faithfulness), we measure grounding automatically across 15 golden questions.",
      repoLinks: [
        { label: "Lab 2 Starter (TODOs)", path: "week-02/labs/lab2_starter.py" },
        { label: "Lab 2 Solution", path: "week-02/labs/lab2_solution.py" },
      ],
      tryIt: [
        "Complete all 4 TODOs in <code>week-02/labs/lab2_starter.py</code>.",
        "Ask an out-of-scope question like <em>'What is the Q4 radio sponsorship rate?'</em> and verify the assistant refuses to hallucinate.",
      ],
    },

    /* ---------------- PART 4: AI AGENTS & TOOL CALLING ---------------- */
    "15": {
      title: "How tool & function calling works",
      readTime: "12 min",
      track: "guided",
      lead: "In tool calling, the LLM never executes Python code itself — it emits a structured JSON request naming the tool and arguments, and your Python app runs the function and returns the result.",
      stamp: "Last updated: Dec 2026 · LangChain @tool · ChatBedrockConverse",
      bridge: "Congratulations on finishing RAG! In Part 4 we give AWS Bedrock 'hands' — custom Python tools so the model can look up live campaign metrics and run exact math instead of guessing.",
      diagram: "chainVsAgent",
      diagramCaption: "Tool calling closes the Reason → Act → Observe loop: the LLM decides what to call, Python runs it safely, and the LLM observes the ToolMessage.",
      sections: [
        {
          heading: "The #1 misconception beginners have about tool calling",
          paragraphs: [
            "Beginners often imagine that AWS Bedrock reaches into their laptop and executes Python functions. It does <strong>not</strong>. When you bind tools with <code>llm.bind_tools(tools)</code>, LangChain sends Bedrock the <strong>function name, type hints, and docstring</strong> of each tool. Bedrock reads them and replies with a JSON block like <code>{'name': 'lookup_campaign', 'args': {'campaign_id': 'C-102'}}</code>. Your own Python code executes that function.",
          ],
        },
        {
          heading: "Defining a tool with @tool",
          code: {
            lang: "python",
            content: `from langchain_core.tools import tool

@tool
def calculate_cpm(spend_usd: float, impressions: int) -> float:
    """Calculate CPM (cost per 1,000 impressions) from spend and impressions."""
    if impressions <= 0:
        return 0.0
    return round((spend_usd / impressions) * 1000, 2)`,
          },
        },
        {
          heading: "Inspecting the JSON tool request emitted by Bedrock",
          example: {
            lang: "python",
            needsAws: true,
            caption: "Shows reply.tool_calls returned by ChatBedrockConverse before Python runs the function",
            code: `agent = llm.bind_tools([calculate_cpm])
reply = agent.invoke("We spent $50,000 across 2,000,000 impressions. What is the CPM?")
print("Tool calls requested:", reply.tool_calls)`,
            output: `Tool calls requested: [{'name': 'calculate_cpm', 'args': {'spend_usd': 50000.0, 'impressions': 2000000}, 'id': 'tooluse_9xK2m'}]`,
          },
        },
      ],
      readingOutput: {
        heading: "Reading reply.tool_calls",
        paragraphs: [
          "Notice that Bedrock did <em>not</em> try to compute <code>50000 / 2000000 * 1000</code> mentally. It recognized the docstring, extracted both numbers cleanly with the exact argument names, and attached a unique <code>id</code> (<code>tooluse_9xK2m</code>) that we will pass back in a <code>ToolMessage</code>.",
        ],
      },
      watchOut: "A vague docstring like <code>\"Helper function\"</code> causes the LLM to ignore your tool or pass the wrong arguments. Treat your tool docstring like a mini prompt: state clearly <em>when</em> to use it and give an example format like <code>'C-102'</code>.",
      repoLinks: [
        { label: "Tool Calling Slides", path: "week-03/slides/M10_Tool_and_Function_Calling.pptx" },
        { label: "Tool Calling Notebook", path: "week-03/notebooks/01_tool_calling_basics.ipynb" },
      ],
      tryIt: [
        "Run <code>week-03/notebooks/01_tool_calling_basics.ipynb</code> to inspect a Pydantic-typed <code>calculate_roas</code> tool call.",
        "Temporarily delete the docstring from a <code>@tool</code> function and see what LangChain raises.",
      ],
    },

    "16": {
      title: "Pydantic schemas & graceful tool errors",
      readTime: "12 min",
      track: "guided",
      lead: "Attaching a Pydantic args_schema validates every argument an LLM generates before your tool runs, while returning plain-English error strings lets the agent recover instead of crashing.",
      stamp: "Last updated: Dec 2026 · Pydantic v2 · LangChain Tools",
      bridge: "In Lesson 15 your agent requested a clean tool call. What happens when a user asks about Campaign 'C-999' (which does not exist) or zero impressions? Let's harden our tools.",
      sections: [
        {
          heading: "Strict typed inputs with args_schema",
          code: {
            lang: "python",
            content: `from pydantic import BaseModel, Field
from langchain_core.tools import tool

class RoasInput(BaseModel):
    revenue_usd: float = Field(gt=0, description="Attributed revenue in USD")
    spend_usd: float = Field(gt=0, description="Campaign ad spend in USD")

@tool(args_schema=RoasInput)
def calculate_roas(revenue_usd: float, spend_usd: float) -> float:
    """Calculate Return on Ad Spend (ROAS = revenue / spend)."""
    return round(revenue_usd / spend_usd, 2)`,
          },
        },
        {
          heading: "Graceful error strings vs. uncaught crashes",
          example: {
            lang: "python",
            needsAws: false,
            caption: "Pure Python comparison: safe .get() lets the agent tell the user politely when C-999 is missing",
            code: `CAMPAIGNS = {
    "C-102": {"brand": "Apex Sportswear", "spend_usd": 50000, "impressions": 2000000},
}

def lookup_campaign_safe(campaign_id: str) -> str:
    data = CAMPAIGNS.get(campaign_id.upper())
    return str(data) if data else f"Campaign {campaign_id} not found."

print(lookup_campaign_safe("c-102"))
print(lookup_campaign_safe("C-999"))`,
            output: `{'brand': 'Apex Sportswear', 'spend_usd': 50000, 'impressions': 2000000}
Campaign C-999 not found.`,
          },
        },
      ],
      comparison: {
        heading: "Crashing vs. Returning Error Strings",
        headers: ["Tool Behavior on Missing ID", "What Happens to the Agent", "User Experience"],
        rows: [
          ["<code>CAMPAIGNS[id]</code> raises <code>KeyError</code>", "Python process terminates mid-loop", "500 Internal Server Error"],
          ["<code>.get()</code> returns <code>'Campaign C-999 not found.'</code>", "LLM reads the ToolMessage and explains politely", "Helpful reply: 'I couldn't find C-999 — please check the ID.'"],
        ],
      },
      watchOut: "Don't forget case normalization (<code>campaign_id.upper()</code>). Users routinely type <code>c-102</code> in lowercase even when your CRM stores <code>C-102</code>.",
      repoLinks: [
        { label: "LangChain Agents Slides", path: "week-03/slides/M11_LangChain_Agents.pptx" },
        { label: "Agents Cheat Sheet", path: "week-03/resources/agents_cheatsheet.md" },
      ],
      tryIt: [
        "Add a <code>spend_usd &lt;= 0</code> guard inside a custom tool so division by zero never crashes an agent loop.",
      ],
    },

    "17": {
      title: "Agent memory & context window management",
      readTime: "11 min",
      track: "guided",
      lead: "Short-term agent memory holds the current session's messages[] list, while context trimming drops old middle turns so long conversations stay fast, affordable, and inside the model's token limit.",
      stamp: "Last updated: Dec 2026 · langchain-core messages",
      bridge: "Remember in Lesson 09 how our chatbot jumped from 68 tokens to 121 tokens in just two turns? In multi-step tool agents, every tool call adds even more messages. Let's manage that cleanly.",
      sections: [
        {
          heading: "Short-term vs. Long-term memory",
          bullets: [
            "<strong>Short-term (Session) Memory:</strong> The active <code>messages[]</code> array holding the current chat turns and tool results. Cleared when the session ends.",
            "<strong>Long-term (Persistent) Memory:</strong> User preferences, past summaries, or facts saved to a database / vector store across separate sessions.",
          ],
        },
        {
          heading: "Trimming history while protecting the SystemMessage",
          example: {
            lang: "python",
            needsAws: false,
            caption: "From week-03/notebooks/02_agent_with_memory.ipynb — keeps SystemMessage + last 3 turns",
            code: `from langchain_core.messages import HumanMessage, AIMessage, SystemMessage

history = [
    SystemMessage(content="You are a WBD ad-sales assistant."),
    HumanMessage(content="What is CTV?"),
    AIMessage(content="Connected TV is streaming video watched on a TV screen."),
    HumanMessage(content="What is the minimum Q4 spend?"),
    AIMessage(content="$50,000 with a 4-week minimum flight."),
    HumanMessage(content="Summarize that in 5 words."),
]

# Always keep index 0 (SystemMessage) and slice the most recent turns
trimmed = [history[0]] + history[-3:]
for m in trimmed:
    print(f"{m.type.upper():6s}: {m.content}")`,
            output: `SYSTEM: You are a WBD ad-sales assistant.
HUMAN : What is the minimum Q4 spend?
AI    : $50,000 with a 4-week minimum flight.
HUMAN : Summarize that in 5 words.`,
          },
        },
      ],
      watchOut: "Never slice a <code>ToolMessage</code> away from the <code>AIMessage</code> (with <code>tool_calls</code>) that requested it — Bedrock requires every <code>ToolMessage</code> to pair cleanly with its preceding tool request.",
      repoLinks: [
        { label: "Memory Slides", path: "week-03/slides/M12_Agent_Memory_and_Context.pptx" },
        { label: "Memory Notebook", path: "week-03/notebooks/02_agent_with_memory.ipynb" },
      ],
      tryIt: [
        "Run <code>week-03/notebooks/02_agent_with_memory.ipynb</code> and change <code>-3</code> to <code>-1</code> to see what context disappears.",
      ],
    },

    "18": {
      title: "Project: ReAct campaign & CPM analyst agent",
      readTime: "15 min",
      track: "guided",
      lead: "A transparent 12-line ReAct loop lets AWS Bedrock autonomously chain lookup_campaign() into calculate_cpm() while enforcing a hard 4-step limit to prevent runaway loops.",
      stamp: "Last updated: Dec 2026 · Week 3 Deliverable · lab3_solution.py",
      bridge: "Instead of hiding everything inside a black-box executor, this Week 3 Capstone shows every single step of a working ReAct agent so you can read and debug every line with confidence.",
      sections: [
        {
          heading: "Complete multi-step tool-calling agent",
          example: {
            lang: "python",
            needsAws: true,
            caption: "week-03/labs/lab3_solution.py — autonomous 2-tool ReAct loop capped at 4 steps",
            code: `import os
from dotenv import load_dotenv
from langchain_aws import ChatBedrockConverse
from langchain_core.tools import tool
from langchain_core.messages import HumanMessage, ToolMessage

load_dotenv()
CAMPAIGNS = {
    "C-102": {"brand": "Apex Sportswear", "spend_usd": 50000, "impressions": 2000000},
    "C-205": {"brand": "Nova Motors", "spend_usd": 80000, "impressions": 2500000},
}

@tool
def lookup_campaign(campaign_id: str) -> str:
    """Look up spend and impressions for a campaign ID like 'C-102'."""
    data = CAMPAIGNS.get(campaign_id.upper())
    return str(data) if data else f"Campaign {campaign_id} not found."

@tool
def calculate_cpm(spend_usd: float, impressions: int) -> float:
    """Calculate CPM (cost per 1,000 impressions) from spend and impressions."""
    return 0.0 if impressions <= 0 else round((spend_usd / impressions) * 1000, 2)

tools = [lookup_campaign, calculate_cpm]
tool_map = {t.name: t for t in tools}

llm = ChatBedrockConverse(
    model=os.getenv("BEDROCK_MODEL_ID", "us.anthropic.claude-sonnet-4-20250514-v1:0"),
    region_name=os.getenv("AWS_REGION", "us-east-1"),
    temperature=0.0,
)
agent = llm.bind_tools(tools)

messages = [HumanMessage(content="Look up campaign C-102 and calculate its CPM.")]
for step in range(4):  # Step cap prevents infinite loops & runaway token spend
    reply = agent.invoke(messages)
    messages.append(reply)
    if not reply.tool_calls:
        print("=== Final Agent Answer ===")
        print(reply.content)
        break
    for call in reply.tool_calls:
        result = tool_map[call["name"]].invoke(call["args"])
        print(f"[Tool Called] {call['name']}({call['args']}) -> {result}")
        messages.append(ToolMessage(content=str(result), tool_call_id=call["id"]))`,
            output: `[Tool Called] lookup_campaign({'campaign_id': 'C-102'}) -> {'brand': 'Apex Sportswear', 'spend_usd': 50000, 'impressions': 2000000}
[Tool Called] calculate_cpm({'spend_usd': 50000, 'impressions': 2000000}) -> 25.0
=== Final Agent Answer ===
Campaign C-102 (Apex Sportswear) has a spend of $50,000 across 2,000,000 impressions,
resulting in a CPM of $25.00.`,
          },
        },
      ],
      readingOutput: {
        heading: "Reading the 3-step autonomous execution",
        paragraphs: [
          "Notice that we never wrote <code>if 'C-102': call lookup then calculate</code>. On Step 1, Bedrock realized it didn't have numbers yet, so it called <code>lookup_campaign</code>. On Step 2, it read the returned <code>50000</code> and <code>2000000</code> and called <code>calculate_cpm</code>. On Step 3, <code>reply.tool_calls</code> was empty, so it printed the crisp final answer and exited the loop cleanly.",
        ],
      },
      watchOut: "Never run an agent loop with <code>while True:</code> without a step ceiling (like <code>range(4)</code>). If a flaky external API keeps returning ambiguous errors, an uncapped agent can burn through hundreds of API calls in minutes.",
      repoLinks: [
        { label: "Lab 3 Starter (TODOs)", path: "week-03/labs/lab3_starter.py" },
        { label: "Lab 3 Solution", path: "week-03/labs/lab3_solution.py" },
        { label: "Bonus CSV Analyst Project", path: "projects/02_csv_campaign_analyst_agent/analyst_agent.py" },
      ],
      tryIt: [
        "Complete <code>week-03/labs/lab3_starter.py</code> and test it with <code>C-999</code> to verify graceful handling.",
        "Run the bonus CSV analyst project (<code>projects/02_csv_campaign_analyst_agent/analyst_agent.py</code>) that reads live rows from <code>sample_campaigns.csv</code>.",
      ],
    },
  });

  /* ---------------- QUIZZES: PART 3 & PART 4 ---------------- */
  D.quizzes["part-3"] = {
    title: "Part 3 Quiz: Enterprise RAG & Vector Search",
    lead: "5 questions covering chunk overlap, embedding consistency, metadata filters, hybrid search, and reranking.",
    questions: [
      {
        prompt: "What is the primary purpose of chunk overlap when splitting documents?",
        options: [
          "Reduce vector storage cost",
          "Preserve context split across chunk boundaries",
          "Encrypt PDF text",
          "Speed up API calls",
        ],
        answer: 1,
        explanation: "A 10–15% overlap repeats boundary text across adjacent chunks so facts aren't cut in half.",
      },
      {
        prompt: "Which search method combines exact keyword matching (BM25) with semantic vector similarity?",
        options: ["Brute-force search", "Metadata filtering", "Hybrid search", "Zero-shot search"],
        answer: 2,
        explanation: "Hybrid search catches both exact campaign/SKU IDs (BM25) and paraphrased meaning (vectors).",
      },
      {
        prompt: "A user asks for Q4 2026 rates, but RAG retrieves Q4 2024 rates. What is the cleanest fix?",
        options: [
          "Increase temperature",
          "Add metadata filtering on year/quarter",
          "Remove citations",
          "Use a larger LLM",
        ],
        answer: 1,
        explanation: "Metadata filtering restricts search to year=2026 before ranking semantic similarity.",
      },
      {
        prompt: "Why must you use the SAME embedding model for indexing documents and embedding user queries?",
        options: [
          "To save disk space",
          "So document and query vectors live in the same semantic space for comparison",
          "Git requires it",
          "To enable JSON mode",
        ],
        answer: 1,
        explanation: "Different embedding models produce incompatible vector coordinate spaces.",
      },
      {
        prompt: "When does a reranker run in a RAG pipeline?",
        options: [
          "Before chunking the PDF",
          "Across the entire database before vector search",
          "After initial vector search, re-scoring only the Top-K candidates",
          "Only when temperature is 0.9",
        ],
        answer: 2,
        explanation: "Vector search fast-filters to Top-K candidates; the reranker then cross-scores just those candidates.",
      },
    ],
  };

  D.quizzes["part-4"] = {
    title: "Part 4 Quiz: AI Agents & Tool Calling",
    lead: "5 questions on tool execution, Pydantic schemas, ReAct step limits, docstrings, and error handling.",
    questions: [
      {
        prompt: "In tool calling, what does the LLM actually produce?",
        options: [
          "It directly executes the Python function on AWS servers",
          "A structured JSON request specifying tool name & arguments",
          "Raw SQL statements executed automatically",
          "Compiled C++ binaries",
        ],
        answer: 1,
        explanation: "The LLM emits structured JSON tool_calls; your Python application executes the function and returns a ToolMessage.",
      },
      {
        prompt: "What tells the LLM WHEN and HOW to call a specific @tool function?",
        options: [
          "Terminal font color",
          "The function's name, type hints, and docstring",
          "File size in kilobytes",
          "Git branch name",
        ],
        answer: 1,
        explanation: "LangChain converts the function name, typed parameters/Pydantic schema, and docstring into the tool definition sent to Bedrock.",
      },
      {
        prompt: "What is the main risk of an agent loop without a step limit (like range(4))?",
        options: [
          "Lower JSON indentation",
          "Infinite loops causing runaway token cost & latency",
          "Deleted .env files",
          "Disabled IAM roles",
        ],
        answer: 1,
        explanation: "Always cap agent iterations so unexpected tool errors cannot trigger endless API calls.",
      },
      {
        prompt: "Which pattern describes 'Reason → Act → Observe → Repeat'?",
        options: ["Zero-shot", "ReAct loop", "Cosine similarity", "Chunk overlap"],
        answer: 1,
        explanation: "ReAct (Reasoning + Acting) interleaves LLM reasoning with tool execution and observation.",
      },
      {
        prompt: "Your agent calls lookup_campaign('C-999') which isn't found, then crashes with KeyError. How should you fix it?",
        options: [
          "Use .get() and return a clear string like 'Campaign C-999 not found.'",
          "Delete the lookup_campaign tool",
          "Increase maxTokens to 4000",
          "Set temperature to 1.0",
        ],
        answer: 0,
        explanation: "Returning a descriptive error string lets the agent inform the user gracefully or try another ID.",
      },
    ],
  };
})();
