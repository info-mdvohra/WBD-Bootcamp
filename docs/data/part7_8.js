/* ==========================================================================
   Part 7 (Lessons 27–29: Evaluation (RAGAS), Governance & MLflow LLMOps)
   Part 8 (Lessons 30–35: AWS Bedrock & Cloud GenAI Engineering Stack)
   ========================================================================== */

(function () {
  const D = window.BOOTCAMP_DATA;

  D.parts.push(
    {
      id: "part-7",
      title: "Part 7: Evaluation, governance & MLflow",
      shortTitle: "Part 7: Eval & LLMOps",
      lessonIds: ["27", "28", "29"],
    },
    {
      id: "part-8",
      title: "Part 8: AWS Bedrock & Cloud GenAI stack",
      shortTitle: "Part 8: AWS Bedrock & Cloud",
      lessonIds: ["30", "31", "32", "33", "34", "35"],
    }
  );

  Object.assign(D.lessons, {
    /* ---------------- PART 7: EVALUATION, GOVERNANCE & MLFLOW ---------------- */
    "27": {
      title: "Golden datasets, RAGAS & LLM-as-a-Judge",
      readTime: "14 min",
      track: "builder",
      lead: "Because open-ended LLM answers can phrase the same correct fact many ways, production teams evaluate RAG quality probabilistically against a curated golden dataset using RAGAS and LLM-as-a-Judge.",
      stamp: "Last updated: Dec 2026 · RAGAS · 15-Item Golden Evaluation Set",
      bridge: "Traditional exact-match unit tests (<code>assert answer == 'The minimum spend is $50,000.'</code>) fail the moment an LLM rephrases a sentence slightly. Let's replace eyeball-testing with measurable RAGAS metrics.",
      sections: [
        {
          heading: "The four core RAGAS metrics",
          bullets: [
            "<strong>Faithfulness (No Hallucination):</strong> Is every claim in the answer supported by the retrieved context?",
            "<strong>Answer Relevance:</strong> Did the response actually answer the user's question without going off-topic?",
            "<strong>Context Precision:</strong> Were the truly relevant chunks ranked at the top of retrieval?",
            "<strong>Context Recall:</strong> Did retrieval capture all the facts needed to match the ground truth?",
          ],
        },
        {
          heading: "Inspecting your 15-question WBD golden dataset",
          example: {
            lang: "json",
            needsAws: false,
            caption: "Sample items from week-05/datasets/golden_eval_set.json (15 curated rate-card & policy Q&A pairs)",
            code: `[
  {
    "id": "EVAL-01",
    "question": "What is the minimum spend for a Q4 CTV campaign?",
    "ground_truth": "The minimum spend for a Q4 CTV campaign is $50,000, with a standard flight duration of at least 4 weeks.",
    "expected_source": "ad_rate_card_2026.pdf, p.3"
  },
  {
    "id": "EVAL-10",
    "question": "Are alcohol ads allowed on TV-Y7 programming?",
    "ground_truth": "No. Alcohol or spirits ads may not run on youth-oriented programming (TV-Y, TV-Y7, TV-G).",
    "expected_source": "brand_safety_policy.txt"
  }
]`,
            output: `Loaded 15 golden Q&A pairs.
faithfulness        : 0.91  (Target >= 0.85 -> PASS)
answer_relevancy    : 0.89  (Target >= 0.80 -> PASS)
context_precision   : 0.85  (Target >= 0.80 -> PASS)
context_recall      : 0.88  (Target >= 0.80 -> PASS)`,
          },
        },
      ],
      comparison: {
        heading: "Baseline RAG vs. Tuned + Guardrailed Week 5 Pipeline",
        headers: ["RAGAS Metric", "Baseline (Default Chunks)", "Tuned + Guardrailed (Week 5)", "Production Gate"],
        rows: [
          ["<strong>Faithfulness</strong>", "0.68", "<strong>0.91</strong>", "&ge; 0.85"],
          ["<strong>Answer Relevance</strong>", "0.72", "<strong>0.89</strong>", "&ge; 0.80"],
          ["<strong>Context Precision</strong>", "0.65", "<strong>0.85</strong>", "&ge; 0.80"],
          ["<strong>Context Recall</strong>", "0.70", "<strong>0.88</strong>", "&ge; 0.80"],
        ],
      },
      watchOut: "If your Faithfulness score suddenly drops from <code>0.90</code> to <code>0.55</code> after changing <code>chunk_size</code>, don't blame the LLM first — immediately print the <strong>retrieved chunks</strong> for the failing golden items. Nine times out of ten, the new chunk size sliced away a key fact.",
      repoLinks: [
        { label: "Evaluation Slides", path: "week-05/slides/M17_LLM_and_RAG_Evaluation.pptx" },
        { label: "15-Item Golden Dataset", path: "week-05/datasets/golden_eval_set.json" },
        { label: "RAGAS Eval Notebook", path: "week-05/notebooks/01_ragas_evaluation.ipynb" },
      ],
      tryIt: [
        "Open <code>week-05/datasets/golden_eval_set.json</code> and add 2 new Q&amp;A pairs covering edge cases from <code>brand_safety_policy.txt</code>.",
      ],
    },

    "28": {
      title: "Enterprise security & Databricks Unity Catalog",
      readTime: "12 min",
      track: "builder",
      lead: "Enterprise GenAI governance enforces document-level access control (AuthN/AuthZ) in RAG and centralizes RBAC, data lineage, and audit logs across datasets, vector indexes, and models in Databricks Unity Catalog.",
      stamp: "Last updated: Dec 2026 · Enterprise Security · Databricks Unity Catalog",
      bridge: "Building a great RAG chatbot is only half the battle in a media enterprise: if an intern asks the HR/Finance assistant for executive compensation PDFs, the retriever must enforce who is allowed to see which chunks.",
      sections: [
        {
          heading: "The 3-level Databricks Unity Catalog namespace",
          paragraphs: [
            "Instead of scattered files across random laptops and S3 buckets, Unity Catalog governs every AI asset under one unified <code>catalog.schema.object</code> hierarchy with centralized Role-Based Access Control (RBAC), full lineage, and audit trails:",
          ],
          code: {
            lang: "python",
            content: `unity_catalog_assets = {
    "volume_pdfs":  "/Volumes/wbd_genai_dev/ad_sales_rag/raw_rate_cards",
    "delta_table":  "wbd_genai_dev.ad_sales_rag.rate_card_chunks",
    "vector_index": "wbd_genai_dev.ad_sales_rag.rate_card_index",
}`,
          },
        },
        {
          heading: "Document-level AuthZ for RAG",
          paragraphs: [
            "Every indexed chunk carries an access-group metadata tag (e.g., <code>allowed_groups: ['ad_sales', 'finance']</code>). At query time, your backend verifies the logged-in user's identity (AuthN) and injects a mandatory metadata filter (AuthZ) <em>before</em> vector retrieval runs — so restricted chunks are never even fetched into the prompt.",
          ],
        },
      ],
      watchOut: "Never rely on a prompt rule like <em>'Do not reveal confidential salary data to unauthorized users'</em> for access control. Enforcing permissions in the prompt can be bypassed by prompt injection — always filter restricted documents out <em>before</em> retrieval.",
      repoLinks: [
        { label: "Security & Governance Slides", path: "week-05/slides/M19_GenAI_Security_and_Governance.pptx" },
        { label: "Pre-Production Checklist", path: "week-05/resources/llmops_checklist.md" },
      ],
      tryIt: [
        "Walk through the 6 checkboxes in <code>week-05/resources/llmops_checklist.md</code> and mark which ones your team already practices.",
      ],
    },

    "29": {
      title: "LLMOps & observability with MLflow",
      readTime: "14 min",
      track: "builder",
      lead: "MLflow for GenAI logs every model ID, prompt parameter, guardrail status, latency_ms, token count, and RAGAS score so teams can compare runs objectively before shipping changes.",
      stamp: "Last updated: Dec 2026 · Week 5 Deliverable · MLflow + AWS Bedrock · lab5_solution.py",
      bridge: "There is one golden rule in LLMOps: you cannot debug quality regressions or token-cost spikes that you never logged. Let's combine our Lesson 26 guardrail harness with MLflow tracking.",
      sections: [
        {
          heading: "Complete guardrailed + MLflow-monitored Bedrock run",
          example: {
            lang: "python",
            needsAws: true,
            caption: "week-05/labs/lab5_solution.py — masks PII, calls Bedrock, and logs latency, tokens & faithfulness to MLflow",
            code: `import os, re, time, boto3, mlflow
from dotenv import load_dotenv

load_dotenv()
MODEL_ID = os.getenv("BEDROCK_MODEL_ID", "us.anthropic.claude-sonnet-4-20250514-v1:0")
client = boto3.client("bedrock-runtime", region_name=os.getenv("AWS_REGION", "us-east-1"))

def check_guardrails(text: str) -> tuple[bool, str]:
    if "ignore previous instructions" in text.lower():
        return False, "Blocked: Potential prompt injection detected."
    cleaned = re.sub(r"[\\w.-]+@[\\w.-]+\\.\\w+", "[REDACTED_EMAIL]", text)
    return True, cleaned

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

        mlflow.log_metric("latency_ms", latency_ms)
        mlflow.log_metric("total_tokens", tokens)
        mlflow.log_metric("faithfulness_score", 0.91)

        print("=== Safe Prompt Sent ===\\n" + safe_prompt)
        print("\\n=== LLM Response ===\\n" + reply)
        print(f"\\n[Logged to MLflow] latency={latency_ms} ms | tokens={tokens} | faithfulness=0.91")`,
            output: `=== Safe Prompt Sent ===
Summarize Q4 CTV spend ($50,000) and send notes to [REDACTED_EMAIL]

=== LLM Response ===
The Q4 CTV campaign spend is $50,000. I cannot send external emails directly,
so please forward this summary to [REDACTED_EMAIL] as needed.

[Logged to MLflow] latency=642.5 ms | tokens=84 | faithfulness=0.91`,
          },
        },
      ],
      readingOutput: {
        heading: "Reading the MLflow run",
        paragraphs: [
          "Run <code>mlflow ui</code> inside <code>week-05/</code> and open <code>http://127.0.0.1:5000</code> in your browser. Every experiment run now shows side-by-side latency (<code>642.5 ms</code>), token usage (<code>84</code>), guardrail status (<code>True</code>), and quality scores so you can prove a prompt or chunking tweak actually helped.",
        ],
      },
      watchOut: "Always run <code>mlflow ui</code> from the exact same directory where your script created the local <code>./mlruns</code> folder — otherwise the UI will look empty!",
      repoLinks: [
        { label: "LLMOps Slides", path: "week-05/slides/M20_LLMOps_and_Observability.pptx" },
        { label: "Lab 5 Starter", path: "week-05/labs/lab5_starter.py" },
        { label: "Lab 5 Solution", path: "week-05/labs/lab5_solution.py" },
        { label: "MLflow Notebook", path: "week-05/notebooks/02_mlflow_tracing.ipynb" },
      ],
      tryIt: [
        "Run <code>lab5_solution.py</code> twice — once with the normal prompt and once with an injection prompt — and compare both runs side by side in <code>mlflow ui</code>.",
      ],
    },

    /* ---------------- PART 8: AWS BEDROCK & CLOUD GENAI STACK ---------------- */
    "30": {
      title: "AWS IAM, security & cross-region Bedrock profiles",
      readTime: "12 min",
      track: "nocode",
      lead: "Production AWS GenAI runs without static API keys — using least-privilege IAM Roles, AWS PrivateLink VPC endpoints, and Cross-Region Inference Profiles (us.anthropic...) for high availability.",
      stamp: "Last updated: Dec 2026 · AWS IAM · AWS Bedrock · Enterprise Cloud Architecture",
      bridge: "Welcome to Part 8! So far you have used AWS Bedrock via <code>.env</code> on your laptop. Now let's master the complete AWS GenAI cloud stack — IAM, Streaming, Prompt Caching, S3 Knowledge Bases, Bedrock Agents + Lambda, Native Guardrails API, ECR/ECS/App Runner, Secrets Manager, and CloudWatch.",
      diagram: "awsCloudStack",
      diagramCaption: "Complete Enterprise AWS GenAI Stack: compute containers assume a least-privilege IAM Role to invoke Bedrock, S3 Knowledge Bases, Lambda Actions, Secrets Manager, and CloudWatch.",
      sections: [
        {
          heading: "Why enterprise AWS never uses static access keys in production",
          bullets: [
            "<strong>Local laptop (Dev):</strong> Use temporary SSO tokens (<code>aws sso login</code>) instead of permanent IAM access keys.",
            "<strong>Production (ECS Fargate / App Runner / Lambda):</strong> Attach an <strong>IAM Role</strong> directly to the container or function. <code>boto3.client('bedrock-runtime')</code> automatically pulls short-lived rotating credentials with zero <code>.env</code> secrets!",
            "<strong>Cross-Region Inference Profiles:</strong> Prefixing a model ID with <code>us.</code> (like <code>us.anthropic.claude-sonnet-4-20250514-v1:0</code>) lets AWS automatically route bursts across US regions to reduce throttling.",
            "<strong>AWS PrivateLink:</strong> Keeps every prompt and PDF chunk inside AWS's private backbone without touching the public internet.",
          ],
        },
        {
          heading: "Production least-privilege IAM policy for Bedrock",
          code: {
            lang: "json",
            content: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "BedrockModelInferenceAndStreaming",
      "Effect": "Allow",
      "Action": [
        "bedrock:InvokeModel",
        "bedrock:InvokeModelWithResponseStream"
      ],
      "Resource": [
        "arn:aws:bedrock:us-east-1::foundation-model/anthropic.claude-*",
        "arn:aws:bedrock:us-east-1::foundation-model/amazon.titan-embed-text-v2:0",
        "arn:aws:bedrock:us-east-1:*:inference-profile/us.anthropic.claude-*"
      ]
    }
  ]
}`,
          },
        },
      ],
      comparison: {
        heading: "Authentication Options on AWS",
        headers: ["Method", "Where to Use", "Security Risk"],
        rows: [
          ["Static IAM Access Key in <code>.env</code>", "Temporary sandbox only (never in Git)", "High if leaked"],
          ["<strong>AWS SSO (<code>aws sso login</code>)</strong>", "Developer laptops", "Low — expires automatically"],
          ["<strong>IAM Task / Execution Role</strong>", "ECS Fargate, App Runner, Lambda", "<strong>Lowest — zero keys to store or rotate</strong>"],
        ],
      },
      watchOut: "Granting <code>bedrock:*</code> on <code>Resource: \"*\"</code> lets a compromised container spin up expensive Provisioned Throughput or invoke unauthorized models. Always scope IAM actions to specific model ARNs and inference profiles.",
      repoLinks: [
        { label: "AWS Deep-Dive Guide", path: "aws-bedrock-deep-dive/README.md" },
        { label: "Least-Privilege IAM Policy", path: "aws-bedrock-deep-dive/iam_least_privilege_policy.json" },
      ],
      tryIt: [
        "Inspect all 4 statements in <code>aws-bedrock-deep-dive/iam_least_privilege_policy.json</code> and note why <code>s3:PutObject</code> / <code>s3:DeleteObject</code> are intentionally omitted.",
      ],
    },

    "31": {
      title: "Bedrock streaming (converse_stream), prompt caching & batch",
      readTime: "14 min",
      track: "builder",
      lead: "Streaming tokens via converse_stream() makes chatbots feel instant (<300ms first token), Prompt Caching slashes repeated context costs by up to 90%, and Batch Inference processes thousands of records overnight at 50% off.",
      stamp: "Last updated: Dec 2026 · boto3 bedrock-runtime · Resilience & Cost Optimization",
      bridge: "Standard <code>converse()</code> waits until the entire reply finishes before printing a single word. For live WBD copilots and high-volume media tagging, AWS Bedrock gives you three specialized invocation modes.",
      sections: [
        {
          heading: "Streaming with prompt caching & exponential backoff",
          example: {
            lang: "python",
            needsAws: true,
            caption: "aws-bedrock-deep-dive/01_bedrock_streaming_and_caching.py — live token streaming + cachePoint + retry",
            code: `response = client.converse_stream(
    modelId=MODEL_ID,
    system=[
        {"text": wbd_policy_context},
        {"cachePoint": {"type": "default"}},  # Caches long repeated prompts on Bedrock
    ],
    messages=[{"role": "user", "content": [{"text": "Summarize Q4 CTV in 2 bullets."}]}],
    inferenceConfig={"temperature": 0.0, "maxTokens": 250},
)

for event in response["stream"]:
    if "contentBlockDelta" in event:
        print(event["contentBlockDelta"]["delta"].get("text", ""), end="", flush=True)
    elif "metadata" in event:
        print("\\n[Usage]", event["metadata"].get("usage", {}))`,
            output: `=== Streaming Reply ===
- Q4 CTV Standard Package runs at a $32.00 CPM with a $50,000 minimum spend.
- Every campaign requires a standard flight duration of at least 4 weeks.

[Usage] totalTokens=96`,
          },
        },
        {
          heading: "Choosing the right Bedrock invocation mode",
          table: {
            headers: ["Bedrock Mode", "Latency", "Best WBD Use Case", "Cost Benefit"],
            rows: [
              ["<code>converse()</code>", "Wait for full answer", "JSON extraction, background APIs, agent tools", "Standard on-demand"],
              ["<strong><code>converse_stream()</code></strong>", "First token in ~250 ms", "Interactive chat UIs &amp; internal copilots", "Huge UX improvement"],
              ["<strong>Prompt Caching (<code>cachePoint</code>)</strong>", "Faster prefill", "Repeated long system rules or policy docs", "Up to 90% cheaper cached input tokens"],
              ["<strong>Batch Inference (S3 JSONL)</strong>", "Async (minutes/hours)", "Tagging 50,000 catalog titles overnight", "~50% discount vs. on-demand"],
            ],
          },
        },
      ],
      watchOut: "Always wrap Bedrock calls in exponential backoff for <code>ThrottlingException</code> (HTTP 429) — sudden traffic spikes across shared accounts will throttle un-retried scripts immediately.",
      repoLinks: [
        { label: "Streaming & Caching Script", path: "aws-bedrock-deep-dive/01_bedrock_streaming_and_caching.py" },
      ],
      tryIt: [
        "Run <code>python aws-bedrock-deep-dive/01_bedrock_streaming_and_caching.py</code> and watch words appear live in your terminal.",
      ],
    },

    "32": {
      title: "Amazon S3 & Bedrock Knowledge Bases (managed RAG)",
      readTime: "14 min",
      track: "builder",
      lead: "Amazon Bedrock Knowledge Bases turns an Amazon S3 bucket of PDFs into a fully managed RAG endpoint — automating chunking, Titan V2 embeddings, vector sync, and S3 citations behind retrieve_and_generate().",
      stamp: "Last updated: Dec 2026 · boto3 bedrock-agent-runtime · Amazon S3",
      bridge: "In Part 3 you built custom RAG locally with PyPDFLoader and FAISS. When a team wants zero ingestion code and automatic S3 file sync, AWS Bedrock Knowledge Bases handles the entire offline pipeline for you.",
      sections: [
        {
          heading: "Querying a Knowledge Base with metadata filtering",
          paragraphs: [
            "Notice a subtle AWS SDK detail: regular chat uses <code>bedrock-runtime</code>, whereas Knowledge Bases and Bedrock Agents use <strong><code>bedrock-agent-runtime</code></strong>.",
          ],
          example: {
            lang: "python",
            needsAws: true,
            caption: "aws-bedrock-deep-dive/02_bedrock_knowledge_base_rag.py — managed RAG with year=2026 metadata filter",
            code: `agent_runtime = boto3.client("bedrock-agent-runtime", region_name=REGION)

response = agent_runtime.retrieve_and_generate(
    input={"text": "What is the minimum spend for a Q4 CTV campaign?"},
    retrieveAndGenerateConfiguration={
        "type": "KNOWLEDGE_BASE",
        "knowledgeBaseConfiguration": {
            "knowledgeBaseId": KB_ID,
            "modelArn": MODEL_ARN,
            "retrievalConfiguration": {
                "vectorSearchConfiguration": {
                    "numberOfResults": 3,
                    "filter": {"equals": {"key": "year", "value": 2026}},
                }
            },
        },
    },
)
print(response["output"]["text"])`,
            output: `=== Managed Bedrock KB Answer ===
The minimum spend for a Q4 CTV campaign is $50,000, with a standard flight duration of at least 4 weeks.

=== S3 Citations ===
- s3://wbd-genai-rate-cards-dev/2026/ad_rate_card_2026.pdf`,
          },
        },
      ],
      watchOut: "In Bedrock Knowledge Bases, metadata filters (like <code>year = 2026</code>) require a sidecar JSON file next to each S3 document (e.g., <code>ad_rate_card_2026.pdf.metadata.json</code>) before syncing the data source.",
      repoLinks: [
        { label: "Managed KB Script", path: "aws-bedrock-deep-dive/02_bedrock_knowledge_base_rag.py" },
        { label: "Enterprise RAG Slides", path: "week-02/slides/M8_Enterprise_RAG_Platforms.pptx" },
      ],
      tryIt: [
        "Compare <code>02_bedrock_knowledge_base_rag.py</code> against <code>week-02/labs/lab2_solution.py</code> and notice how few lines of code Managed RAG needs once S3 sync is configured.",
      ],
    },

    "33": {
      title: "Amazon Bedrock Agents & AWS Lambda Action Groups",
      readTime: "15 min",
      track: "builder",
      lead: "Amazon Bedrock Agents provides a fully managed ReAct orchestration loop inside AWS that invokes serverless AWS Lambda Action Groups and S3 Knowledge Bases automatically.",
      stamp: "Last updated: Dec 2026 · Amazon Bedrock Agents · AWS Lambda",
      bridge: "You already built custom agents in LangChain (Part 4) and LangGraph (Part 5). In an all-AWS shop, Amazon Bedrock Agents offers a managed alternative where your tools run as serverless AWS Lambda functions.",
      sections: [
        {
          heading: "Serverless AWS Lambda Action Group handler",
          example: {
            lang: "python",
            needsAws: false,
            caption: "Pure local test of aws-bedrock-deep-dive/04_bedrock_agent_lambda_handler.py — handles /lookup-campaign & /calculate-cpm",
            code: `def lambda_handler(event: dict, context=None) -> dict:
    params = {p["name"]: p["value"] for p in event.get("parameters", [])}
    api_path = event.get("apiPath", "")

    if api_path == "/lookup-campaign":
        cid = str(params.get("campaign_id", "")).upper()
        body = CAMPAIGNS.get(cid, {"error": f"Campaign {cid} not found."})
    elif api_path == "/calculate-cpm":
        spend, imps = float(params["spend_usd"]), int(params["impressions"])
        body = {"cpm_usd": 0.0 if imps <= 0 else round((spend / imps) * 1000, 2)}

    return {
        "messageVersion": "1.0",
        "response": {
            "actionGroup": event["actionGroup"],
            "apiPath": api_path,
            "httpMethod": event["httpMethod"],
            "httpStatusCode": 200,
            "responseBody": {"application/json": {"body": json.dumps(body)}},
        },
    }`,
            output: `{
  "messageVersion": "1.0",
  "response": {
    "actionGroup": "CampaignTools",
    "apiPath": "/lookup-campaign",
    "httpMethod": "GET",
    "httpStatusCode": 200,
    "responseBody": {
      "application/json": {
        "body": "{\\"brand\\": \\"Apex Sportswear\\", \\"spend_usd\\": 50000, \\"impressions\\": 2000000}"
      }
    }
  }
}`,
          },
        },
      ],
      comparison: {
        heading: "Amazon Bedrock Agents (Managed) vs. LangGraph + AWS Bedrock (Custom)",
        headers: ["Dimension", "Amazon Bedrock Agents + Lambda", "LangGraph + ChatBedrockConverse"],
        rows: [
          ["Setup &amp; Infrastructure", "Console/Terraform managed; serverless Lambda tools", "Python app running in FastAPI / ECS / Databricks"],
          ["Custom Routing &amp; Cycles", "Standard ReAct orchestration", "<strong>Full state machine control, cycles &amp; custom HITL</strong>"],
          ["Portability", "AWS-native", "<strong>Portable across AWS, Databricks &amp; local laptops</strong>"],
          ["Best Choice When", "All-AWS serverless team wants minimal Python glue", "Complex multi-agent workflows, MCP &amp; custom RAGAS evals"],
        ],
      },
      watchOut: "Amazon Bedrock Agents enforces a strict response envelope (<code>messageVersion: '1.0'</code> and stringified JSON inside <code>responseBody['application/json']['body']</code>). Returning a raw dict from Lambda causes a Bedrock Agent runtime error.",
      repoLinks: [
        { label: "Lambda Action Handler", path: "aws-bedrock-deep-dive/04_bedrock_agent_lambda_handler.py" },
      ],
      tryIt: [
        "Run <code>python aws-bedrock-deep-dive/04_bedrock_agent_lambda_handler.py</code> locally (zero AWS account needed!) and add a test event for <code>/calculate-cpm</code>.",
      ],
    },

    "34": {
      title: "AWS Bedrock Guardrails API (guardrailConfig & apply_guardrail)",
      readTime: "14 min",
      track: "builder",
      lead: "Passing guardrailConfig directly inside client.converse() — or calling apply_guardrail() standalone — enforces managed AWS PII redaction, denied topics, prompt-attack blocking, and contextual grounding checks.",
      stamp: "Last updated: Dec 2026 · boto3 bedrock-runtime · Managed Safety Controls",
      bridge: "In Lesson 26 you wrote a local regex guardrail in Python. Now let's wire up the real AWS Bedrock Guardrails API so AWS handles NLP-level PII redaction, denied topics, and grounding checks automatically.",
      sections: [
        {
          heading: "Attaching guardrailConfig directly inside converse()",
          example: {
            lang: "python",
            needsAws: true,
            caption: "aws-bedrock-deep-dive/03_bedrock_guardrails_api.py — managed PII + denied-topic + grounding protection",
            code: `resp = client.converse(
    modelId=MODEL_ID,
    messages=[{"role": "user", "content": [{"text": user_text}]}],
    inferenceConfig={"temperature": 0.0, "maxTokens": 180},
    guardrailConfig={
        "guardrailIdentifier": GUARDRAIL_ID,
        "guardrailVersion": GUARDRAIL_VERSION,  # Pin numeric version "1" in prod!
        "trace": "enabled",
    },
)
print("stopReason:", resp["stopReason"])
print("Reply:", resp["output"]["message"]["content"][0]["text"])`,
            output: `Standalone Guardrail Action: GUARDRAIL_INTERVENED
stopReason: guardrail_intervened
Reply: Sorry, this request contains restricted sensitive information or a denied topic and cannot be processed.`,
          },
        },
      ],
      watchOut: "Use <code>guardrailVersion='DRAFT'</code> only during sandbox testing — always publish and pin an immutable numbered version (like <code>'1'</code> or <code>'2'</code>) before shipping to production so console edits never surprise live traffic.",
      repoLinks: [
        { label: "Bedrock Guardrails API Script", path: "aws-bedrock-deep-dive/03_bedrock_guardrails_api.py" },
        { label: "Guardrails Slides", path: "week-05/slides/M18_Responsible_AI_and_Guardrails.pptx" },
      ],
      tryIt: [
        "Open <code>03_bedrock_guardrails_api.py</code> and inspect how <code>apply_guardrail()</code> lets you reuse AWS Guardrails even with non-Bedrock pipelines or pre-RAG checks.",
      ],
    },

    "35": {
      title: "AWS deployment: ECR, ECS Fargate, App Runner, Secrets & CloudWatch",
      readTime: "15 min",
      track: "builder",
      lead: "Deploying your Capstone on AWS means pushing your Docker image to Amazon ECR, running it serverlessly on AWS App Runner or ECS Fargate with an IAM Role, storing external tokens in Secrets Manager, and monitoring tokens/throttles in CloudWatch.",
      stamp: "Last updated: Dec 2026 · Amazon ECR · AWS App Runner · ECS Fargate · CloudWatch",
      bridge: "In the final lesson of Part 8, let's connect our Week 6 Docker container to real AWS cloud hosting and operations — with zero hardcoded secrets.",
      sections: [
        {
          heading: "The 4-step AWS container deployment flow",
          bullets: [
            "<strong>1. Amazon ECR (Elastic Container Registry):</strong> Private AWS registry storing your signed FastAPI Docker images.",
            "<strong>2. AWS App Runner or Amazon ECS Fargate:</strong> Runs your container with auto-scaling, HTTPS, and automatic <code>GET /health</code> checks — zero EC2 servers to patch.",
            "<strong>3. AWS Secrets Manager + IAM Role:</strong> IAM Role grants Bedrock &amp; S3 access; Secrets Manager securely injects any third-party credentials (like Databricks tokens) at runtime.",
            "<strong>4. Amazon CloudWatch:</strong> Captures container logs, Bedrock <code>InvocationLatency</code>, <code>InputTokenCount</code>, <code>OutputTokenCount</code>, and alarms on <code>InvocationThrottles</code>.",
          ],
        },
        {
          heading: "Push your Capstone Docker image to Amazon ECR",
          example: {
            lang: "bash",
            needsAws: true,
            caption: "aws-bedrock-deep-dive/aws_deploy_commands.sh — builds & pushes week-06-capstone to ECR cleanly",
            code: `aws ecr get-login-password --region us-east-1 | \\
  docker login --username AWS --password-stdin $AWS_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com

docker build -t wbd-genai-capstone:latest ./week-06-capstone
docker tag wbd-genai-capstone:latest $ECR_URI:latest
docker push $ECR_URI:latest`,
            output: `Login Succeeded
Successfully built wbd-genai-capstone:latest
latest: digest: sha256:9b3e... size: 2210
Image pushed to: 123456789012.dkr.ecr.us-east-1.amazonaws.com/wbd-genai-capstone:latest`,
          },
        },
      ],
      comparison: {
        heading: "AWS App Runner vs. Amazon ECS Fargate",
        headers: ["Option", "Best For", "Ops Effort"],
        rows: [
          ["<strong>AWS App Runner</strong>", "Fastest path from ECR image → HTTPS FastAPI URL with auto-scaling", "Lowest (minutes)"],
          ["<strong>Amazon ECS Fargate</strong>", "Strict VPC networking, PrivateLink to Bedrock, custom ALB &amp; sidecars", "Medium (enterprise standard)"],
        ],
      },
      watchOut: "Set a <strong>CloudWatch Billing / Token Alarm</strong> on day one of any shared GenAI deployment. A single misconfigured client retry loop against a frontier model can silently burn thousands of dollars overnight without an alarm.",
      repoLinks: [
        { label: "ECR Deploy Script", path: "aws-bedrock-deep-dive/aws_deploy_commands.sh" },
        { label: "Least-Privilege IAM Policy", path: "aws-bedrock-deep-dive/iam_least_privilege_policy.json" },
        { label: "Capstone Dockerfile", path: "week-06-capstone/Dockerfile" },
      ],
      tryIt: [
        "Review <code>aws-bedrock-deep-dive/aws_deploy_commands.sh</code> and notice how it pairs with <code>week-06-capstone/Dockerfile</code> without baking any <code>.env</code> secrets into the image.",
      ],
    },
  });

  /* ---------------- QUIZZES: PART 7 & PART 8 ---------------- */
  D.quizzes["part-7"] = {
    title: "Part 7 Quiz: Evaluation, Governance & MLflow",
    lead: "5 questions on RAGAS metrics, LLM-as-a-Judge, Unity Catalog, MLflow telemetry, and debugging faithfulness drops.",
    questions: [
      {
        prompt: "Which RAGAS metric checks whether the answer is grounded in the retrieved context (no hallucination)?",
        options: ["Latency", "Faithfulness", "Token throughput", "Context window"],
        answer: 1,
        explanation: "Faithfulness measures whether every factual claim in the response is supported by the retrieved passages.",
      },
      {
        prompt: "What is the main role of Databricks Unity Catalog in enterprise GenAI?",
        options: [
          "Write Python for-loops",
          "Centralize access control (RBAC), data lineage & auditing",
          "Render HTML slides",
          "Compress PDF files",
        ],
        answer: 1,
        explanation: "Unity Catalog governs datasets, vector indexes, models, and tools under one catalog.schema.object namespace.",
      },
      {
        prompt: "Why are traditional exact-match unit tests usually NOT enough to evaluate open-ended RAG answers?",
        options: [
          "Python cannot compare strings",
          "Correct LLM answers can vary in wording while preserving identical semantic meaning",
          "RAGAS only works on images",
          "Exact-match tests require Docker",
        ],
        answer: 1,
        explanation: "Semantic meaning and factual grounding matter far more than exact character-for-character wording.",
      },
      {
        prompt: "Why should teams log latency_ms, total_tokens, and eval scores in MLflow early in development?",
        options: [
          "To bypass AWS IAM",
          "Because you cannot debug quality regressions or cost spikes you never logged",
          "To replace Git",
          "To disable guardrails",
        ],
        answer: 1,
        explanation: "Comparing MLflow runs side by side shows objectively whether a prompt or chunking change improved results.",
      },
      {
        prompt: "Your RAG Faithfulness score dropped from 0.90 to 0.55 right after changing chunk_size. What should you inspect first?",
        options: [
          "Your VS Code theme",
          "The retrieved chunks for the failing golden test cases (chunks may now cut off key facts)",
          "Your GitHub username",
          "The Docker port number",
        ],
        answer: 1,
        explanation: "Always inspect retrieved chunks first — broken chunk boundaries frequently cause sudden faithfulness drops.",
      },
    ],
  };

  D.quizzes["part-8"] = {
    title: "Part 8 Quiz: AWS Bedrock & Cloud GenAI Stack",
    lead: "5 questions covering IAM Roles, converse_stream, Bedrock Knowledge Bases, Lambda Action Groups, and Guardrails versions.",
    questions: [
      {
        prompt: "How should a FastAPI GenAI container running on Amazon ECS Fargate or AWS App Runner authenticate to AWS Bedrock?",
        options: [
          "Bake a .env file with root AWS keys into the Docker image",
          "Attach a least-privilege IAM Task / Instance Role so boto3 gets temporary rotating credentials automatically",
          "Hardcode keys in app.py",
          "Disable HTTPS",
        ],
        answer: 1,
        explanation: "IAM Roles eliminate static keys entirely — boto3 refreshes short-lived credentials automatically.",
      },
      {
        prompt: "Which boto3 client is required to call retrieve_and_generate() on an Amazon Bedrock Knowledge Base?",
        options: ["bedrock", "bedrock-runtime", "bedrock-agent-runtime", "s3-vector-client"],
        answer: 2,
        explanation: "Knowledge Bases and Bedrock Agents live under the bedrock-agent-runtime boto3 client.",
      },
      {
        prompt: "Which Bedrock feature streams tokens to users in ~250ms instead of waiting for the full completion?",
        options: ["converse_stream()", "Batch Inference", "S3 Sync", "IAM Policy Simulator"],
        answer: 0,
        explanation: "converse_stream() emits contentBlockDelta events token-by-token for snappy interactive chat UIs.",
      },
      {
        prompt: "When attaching guardrailConfig in production, why should you pin a numbered guardrailVersion (e.g., '1') instead of 'DRAFT'?",
        options: [
          "DRAFT does not support English",
          "Pinning an immutable version prevents live console edits from unexpectedly changing production behavior",
          "Numbered versions eliminate token charges",
          "AWS rejects DRAFT in us-east-1",
        ],
        answer: 1,
        explanation: "Immutable numbered versions ensure reproducible, tested guardrail behavior in production.",
      },
      {
        prompt: "What is the best cost-saving Bedrock mode for tagging 50,000 WBD media titles asynchronously overnight?",
        options: [
          "Live converse_stream() in a single browser tab",
          "Amazon Bedrock Batch Inference (S3 JSONL) at ~50% discount",
          "Increasing temperature to 1.0",
          "Running PyPDFLoader on each title twice",
        ],
        answer: 1,
        explanation: "Bedrock Batch Inference processes large offline S3 datasets asynchronously at roughly half the on-demand price.",
      },
    ],
  };
})();
