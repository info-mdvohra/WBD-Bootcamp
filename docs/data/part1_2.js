/* ==========================================================================
   Part 1 (Lessons 00–04: GenAI & Agentic AI Foundations — No-Code Friendly)
   Part 2 (Lessons 05–09: Python Setup & Building with AWS Bedrock)
   ========================================================================== */

(function () {
  const D = window.BOOTCAMP_DATA;

  D.parts.push(
    {
      id: "part-1",
      title: "Part 1: GenAI & Agentic AI foundations",
      shortTitle: "Part 1: Foundations",
      lessonIds: ["00", "01", "02", "03", "04"],
    },
    {
      id: "part-2",
      title: "Part 2: Python setup & AWS Bedrock",
      shortTitle: "Part 2: Python & Bedrock",
      lessonIds: ["05", "06", "07", "08", "09"],
    }
  );

  Object.assign(D.lessons, {
    "00": {
      title: "Generative AI and Agentic AI Bootcamp",
      readTime: "8 min",
      track: "nocode",
      lead: "A compact, self-paced 2–3 week internal bootcamp (all 9 parts & 38 lessons preserved) that takes non-technical teams, freshers, and engineers from LLM fundamentals to a guardrailed, Dockerized AWS Bedrock & Databricks Agentic AI application.",
      stamp: "Last updated: Dec 2026 · 3-Week Self-Paced Format (2-Week Core Track) · AWS Bedrock · LangChain · LangGraph · Databricks",
      bridge: "<strong>Programme Philosophy:</strong> <em>Learn the concepts. Implement the solution. Understand the architecture. Demonstrate a working application.</em> Every lesson follows one calm, predictable format: plain-English definition, clean diagram, focused snippets paired with click-to-reveal outputs, comparison table, Watch out note, and Try it yourself exercises.",
      diagram: "learningPath",
      diagramCaption: "The complete 3-Week, 9-Part, 38-lesson learning path (W1 = Foundations & Bedrock, W2 = RAG, Agents & MCP, W3 = Guardrails, Eval, AWS Cloud & Capstone). Nothing removed — structured cleanly so learners can invest their time productively.",
      sections: [
        {
          heading: "3-Week Self-Paced Schedule (2-Week Core + Week 3 Capstone)",
          table: {
            headers: ["Week", "Focus & Parts Covered", "Target Audience", "Milestone Deliverable"],
            rows: [
              ["<strong>Week 1</strong><br/><em>Core Foundations</em>", "<strong>Parts 1–2</strong> (Lessons 00–09): GenAI, LLMs, Prompt Engineering (no-code), Python/Pydantic setup, AWS Bedrock <code>converse()</code>", "Everyone (Non-Tech + Tech)", "Strict JSON Extractor &amp; CLI Chatbot + Part 1–2 Quizzes"],
              ["<strong>Week 2</strong><br/><em>Core Applied AI</em>", "<strong>Parts 3–5</strong> (Lessons 10–23): Enterprise RAG (Titan V2, FAISS / Databricks VS), LangChain ReAct Agents, LangGraph Multi-Agent &amp; FastMCP", "2-Week Core Track Completes Here", "Cited Rate-Card RAG, ReAct CPM Agent &amp; Multi-Agent Graph + FastMCP"],
              ["<strong>Week 3</strong><br/><em>Production &amp; Capstone</em>", "<strong>Parts 6–9</strong> (Lessons 24–37): Loop Engineering, PII &amp; Bedrock Guardrails, RAGAS, Unity Catalog, MLflow, AWS Cloud Stack &amp; FastAPI/Docker Capstone", "Builder / Optional Capstone Track", "Guardrailed &amp; Containerized FastAPI Service + 100-Pt Demo"],
            ],
          },
        },
        {
          heading: "Post-Learning Outcomes",
          bullets: [
            "<strong>For Non-Technical Participants (No-Code Track — 2 Weeks):</strong> Confidently distinguish GenAI vs. AI Agents vs. Agentic AI, apply the 5-part Prompt Engineering framework in daily work, understand RAG citations vs. hallucinations, and spot high-value, safe enterprise AI use cases.",
            "<strong>For Developers, Freshers &amp; Interns (Builder Track — 3 Weeks):</strong> Build and ship end-to-end GenAI applications using AWS Bedrock, Databricks, Enterprise RAG with page citations, tool-calling &amp; LangGraph multi-agent workflows, custom FastMCP servers, Guardrails, RAGAS/MLflow evaluation, and Dockerized FastAPI APIs ready for AWS App Runner / ECS Fargate.",
          ],
        },
        {
          heading: "Scope prioritization: Must-Learn vs. Awareness / Optional",
          table: {
            headers: ["Tier", "Topics Included"],
            rows: [
              ["<strong>Must-Learn (Core Bootcamp Scope)</strong>", "LLM fundamentals &amp; prompt engineering · Embeddings &amp; vector databases · RAG architecture &amp; implementation · LangChain · Function calling &amp; tool integration · LangGraph · Multi-agent systems · MCP · LLM evaluation &amp; RAGAS · Guardrails &amp; LLMOps"],
              ["<strong>Awareness / Optional (Post-Bootcamp)</strong>", "LLM fine-tuning · Advanced model training · CrewAI &amp; AutoGen · Advanced multi-agent patterns · Advanced LLMOps · Kubernetes deployment · Advanced model optimization"],
            ],
          },
        },
        {
          heading: "What participants will receive",
          bullets: [
            "<strong>Interactive InfoServices-Branded Portal:</strong> All 9 Parts, 38 bite-sized lessons, Light/Dark mode, 12 accent themes, and browser-saved completion tracking.",
            "<strong>Live Guardrailed AI Playground:</strong> Built-in <code>/api/ask</code> sandbox demonstrating pre-LLM PII redaction (<code>[REDACTED_EMAIL]</code>), prompt-injection blocking, and cited rate-card Q&amp;A.",
            "<strong>109+ Downloadable Resources:</strong> 6 execution plans (PDF), 21 PowerPoint slide decks, 15 Jupyter notebooks, starter &amp; solution labs, AWS IAM/deployment scripts, sample rate-card &amp; policy datasets, cheat sheets, and official documentation links.",
            "<strong>9 Interactive Section Quizzes (45 Questions) &amp; 100-Point Rubric:</strong> Instant inline feedback with explanations plus a clear Capstone self-review sheet.",
            "<strong>Recorded Video Status:</strong> Structured voiceover scripts and recording checklist are ready (<code>course-launch/instructor_scripts_M1_M24.md</code>); topic-wise video recordings will be produced upon programme approval.",
            "<strong>Certification Study Roadmap:</strong> Foundational preparation mapped to <strong>Databricks Certified Generative AI Engineer Associate</strong> and <strong>AWS Certified AI Practitioner</strong> <em>(not a guarantee of exam readiness)</em>.",
          ],
        },
        {
          heading: "Lessons by part (grouped by week)",
          table: {
            headers: ["Week", "Part", "Track", "Lessons"],
            rows: [
              ["<strong>Week 1</strong>", "Part 1: Foundations", "No-Code", "<a href='#lesson/00'>00 Overview</a>, <a href='#lesson/01'>01 What is GenAI</a>, <a href='#lesson/02'>02 How LLMs Work</a>, <a href='#lesson/03'>03 GenAI vs Agentic AI</a>, <a href='#lesson/04'>04 Prompt Engineering</a>"],
              ["<strong>Week 1</strong>", "Part 2: Python &amp; Bedrock", "Guided Code", "<a href='#lesson/05'>05 Setup</a>, <a href='#lesson/06'>06 Python &amp; Pydantic</a>, <a href='#lesson/07'>07 Bedrock Converse</a>, <a href='#lesson/08'>08 JSON Extraction</a>, <a href='#lesson/09'>09 CLI Chatbot Project</a>"],
              ["<strong>Week 2</strong>", "Part 3: Enterprise RAG", "Guided Code", "<a href='#lesson/10'>10 Why RAG</a>, <a href='#lesson/11'>11 PDF Chunking</a>, <a href='#lesson/12'>12 Embeddings &amp; FAISS/DBX</a>, <a href='#lesson/13'>13 Hybrid &amp; Adaptive RAG</a>, <a href='#lesson/14'>14 Cited RAG Project</a>"],
              ["<strong>Week 2</strong>", "Part 4: LangChain Agents", "Guided Code", "<a href='#lesson/15'>15 Tool Calling</a>, <a href='#lesson/16'>16 Pydantic &amp; Errors</a>, <a href='#lesson/17'>17 Memory</a>, <a href='#lesson/18'>18 ReAct Agent Project</a>"],
              ["<strong>Week 2</strong>", "Part 5: LangGraph &amp; MCP", "Builder", "<a href='#lesson/19'>19 LangGraph Essentials</a>, <a href='#lesson/20'>20 Multi-Agent</a>, <a href='#lesson/21'>21 HITL &amp; Debugging</a>, <a href='#lesson/22'>22 FastMCP</a>, <a href='#lesson/23'>23 Multi-Agent Projects</a>"],
              ["<strong>Week 3</strong>", "Part 6: Loops &amp; Guardrails", "Builder", "<a href='#lesson/24'>24 Loop Engineering</a>, <a href='#lesson/25'>25 PII &amp; Bedrock Guardrails</a>, <a href='#lesson/26'>26 Safe Harness Project</a>"],
              ["<strong>Week 3</strong>", "Part 7: Eval &amp; LLMOps", "Builder", "<a href='#lesson/27'>27 Golden Set &amp; RAGAS</a>, <a href='#lesson/28'>28 Unity Catalog</a>, <a href='#lesson/29'>29 MLflow Tracking</a>"],
              ["<strong>Week 3</strong>", "Part 8: AWS Bedrock &amp; Cloud", "Builder", "<a href='#lesson/30'>30 IAM &amp; Security</a>, <a href='#lesson/31'>31 Streaming &amp; Caching</a>, <a href='#lesson/32'>32 S3 Knowledge Bases</a>, <a href='#lesson/33'>33 Bedrock Agents + Lambda</a>, <a href='#lesson/34'>34 Guardrails API</a>, <a href='#lesson/35'>35 ECR/ECS/App Runner &amp; CloudWatch</a>"],
              ["<strong>Week 3</strong>", "Part 9: Production Capstone", "Builder", "<a href='#lesson/36'>36 FastAPI, Docker, ECR &amp; Pytest</a>, <a href='#lesson/37'>37 Demo Day &amp; AWS/Databricks Certs</a>"],
            ],
          },
        },
        {
          heading: "Who this bootcamp is for",
          bullets: [
            "<strong>Non-technical WBD teams, PMs &amp; managers:</strong> Read Part 1 (Lessons 00–04) plus the plain-English lead, diagram, and clicked outputs of every later lesson — zero installation required.",
            "<strong>Freshers &amp; Python beginners:</strong> Start with Part 1, then complete the gentle Python &amp; Pydantic warm-up in Lessons 05–06 before touching AWS Bedrock.",
            "<strong>Software &amp; data engineers:</strong> Move straight into starter labs, Jupyter notebooks, LangGraph multi-agent graphs, FastMCP servers, MLflow logging, and Dockerized FastAPI deployment.",
          ],
        },
        {
          heading: "How a lesson reads",
          paragraphs: [
            "Every lesson starts with a <strong>bold one-sentence definition</strong> and a runtime version stamp. Where code appears, small focused snippets come first, followed by a complete <code>EXAMPLE</code> card with a green <strong>▶ Try it yourself</strong> button that reveals the authentic captured output immediately — even if you haven't set up AWS credentials yet.",
            "Every part finishes with a 5-question interactive <strong>Section quiz</strong> that explains why each answer is right or wrong. Your progress saves automatically in your browser.",
          ],
        },
      ],
      watchOut: "Don't rush straight into multi-agent graphs before understanding temperature, chunk overlap, and stateless message history. Nine out of ten agent bugs in production are actually prompt, chunking, or state-management bugs from Parts 1–3.",
      repoLinks: [
        { label: "Master Syllabus", path: "CURRICULUM_INDEX.md" },
        { label: "Official Docs & References", path: "course-launch/official_references.md" },
        { label: "Setup Guide", path: "course-launch/00_environment_setup.md" },
        { label: "Troubleshooting FAQ", path: "course-launch/troubleshooting_faq.md" },
      ],
      tryIt: [
        "Click the palette icon in the bottom-right corner and pick your favorite accent colour (and try Dark Mode in the top bar).",
        "Use the <strong>No-Code</strong> filter chip in the left sidebar if you are a non-technical reader to highlight zero-code conceptual lessons.",
        "Click <strong>Done, next →</strong> below to mark Lesson 00 complete and watch your top-bar progress counter update.",
      ],
    },

    "01": {
      title: "What is generative AI?",
      readTime: "9 min",
      track: "nocode",
      lead: "Generative AI is a branch of artificial intelligence where a foundation model creates brand-new content — such as text, structured JSON, code, images, or audio — from patterns learned across massive training datasets.",
      stamp: "Last updated: Dec 2026 · Conceptual Foundation (No Code Required)",
      bridge: "Before writing a single line of Python or opening AWS Bedrock, it helps to separate four buzzwords people constantly mix up: AI, Machine Learning, Deep Learning, and Generative AI.",
      diagram: "aiHierarchy",
      diagramCaption: "Generative AI sits inside Deep Learning, which sits inside Machine Learning and Artificial Intelligence.",
      sections: [
        {
          heading: "The four nested layers in plain English",
          paragraphs: [
            "Think of <strong>Artificial Intelligence (AI)</strong> as the entire umbrella of software that performs tasks normally associated with human judgement — even a classic rule-based chess program counts as AI.",
            "<strong>Machine Learning (ML)</strong> narrows that down: instead of a programmer hand-writing every <code>if/else</code> rule, an algorithm learns patterns from historical examples (like predicting whether a viewer will churn next month).",
            "<strong>Deep Learning (DL)</strong> uses multi-layer neural networks that excel on unstructured data like speech, video, and human language. <strong>Generative AI</strong> is the slice of Deep Learning that does not merely label an input — it synthesizes new output token by token.",
          ],
        },
        {
          heading: "A simple analogy: critic vs. author",
          paragraphs: [
            "Imagine two colleagues reading 500 ad-sales campaign briefs. A <strong>discriminative model</strong> acts like a classifier or critic: it reads a new brief and stamps it <em>High Budget</em> or <em>Low Budget</em>. A <strong>generative model</strong> acts like an author who has read thousands of briefs: you hand it messy meeting notes, and it drafts a clean executive summary or structured order-intake JSON from scratch.",
          ],
        },
        {
          heading: "Traditional NLP vs. Foundation Models (LLMs)",
          paragraphs: [
            "Before Large Language Models (LLMs), teams built separate fragile models and regular expressions for every task: one model for sentiment analysis, another for entity extraction, a third for summarization. With a modern foundation model on <strong>AWS Bedrock</strong> (such as Anthropic Claude, Amazon Nova, or Meta Llama), one model handles all three tasks — steered simply by the prompt you send it.",
          ],
        },
      ],
      comparison: {
        heading: "Discriminative models vs. Generative models",
        headers: ["Dimension", "Discriminative (Traditional ML)", "Generative AI (LLMs)"],
        rows: [
          ["Core Job", "Predict a number or pick a category label", "Create new text, JSON, code, or media"],
          ["Example Input", "Viewer watch history + subscription tier", "Messy client email or 20-page PDF rate card"],
          ["Example Output", "<code>churn_risk = 0.82</code> (Yes/No)", "Clean JSON order brief or cited Q&amp;A answer"],
          ["How You Steer It", "Retrain the model on labeled CSV rows", "Change the prompt (or attach RAG/tools)"],
        ],
      },
      whereUsed: {
        heading: "Where WBD teams use Generative AI",
        bullets: [
          "<strong>Ad-Sales Brief Intake:</strong> Turning unstructured agency emails into clean order-intake JSON for CRM systems.",
          "<strong>Content Metadata Tagging:</strong> Generating consistent genre, tone, and synopsis tags across streaming libraries.",
          "<strong>Internal Knowledge Assistants:</strong> Answering rate-card, brand-safety, and distribution-rights questions with page citations.",
          "<strong>Engineering Acceleration:</strong> Drafting boilerplate API tests, SQL queries, and code-review checklists.",
        ],
      },
      watchOut: "Generative models predict plausible next words — they do not possess built-in truth verification. If you ask an LLM for WBD's 2026 Q4 CTV rate card without giving it the PDF, it will invent a realistic-sounding dollar figure with total confidence. That is why we introduce RAG in Part 3.",
      repoLinks: [
        { label: "Slide Deck", path: "week-01/slides/M1_Intro_to_GenAI.pptx" },
        { label: "Week 1 Guide", path: "week-01/README.md" },
      ],
      tryIt: [
        "List two workflows in your own daily job: one that only needs a <strong>label/number</strong> (discriminative) and one that needs <strong>drafting or extracting text</strong> (generative).",
        "Ask yourself: if an AI assistant drafted that text and made one wrong number up, how would your team catch it? Keep that answer in mind for Part 3 (RAG) and Part 6 (Guardrails).",
      ],
    },

    "02": {
      title: "How Large Language Models work",
      readTime: "11 min",
      track: "nocode",
      lead: "A Large Language Model generates answers by splitting text into subword tokens, turning them into meaning vectors, weighing relationships via self-attention, and predicting the next token one step at a time.",
      stamp: "Last updated: Dec 2026 · Conceptual Foundation (No Heavy Math)",
      bridge: "In Lesson 01 you saw what Generative AI creates. Now let's look inside the black box just enough to control cost, latency, and reliability — without any calculus or matrix algebra.",
      diagram: "transformerFlow",
      diagramCaption: "Autoregressive Transformer loop: the model generates one token, appends it, and predicts the next until it hits a stop token or maxTokens.",
      sections: [
        {
          heading: "Tokens: why LLMs don't read letter-by-letter",
          paragraphs: [
            "LLMs do not read whole words or individual characters. They use a <strong>subword tokenizer</strong> that breaks text into frequent chunks called <strong>tokens</strong>. Common words like <code>campaign</code> are 1 token, while longer or rarer words like <code>orchestration</code> split into 2–3 tokens.",
            "<strong>Rule of thumb:</strong> In English, <code>1 token ≈ 0.75 words</code> (or roughly 4 characters). Both your bill and the model's response speed scale directly with total tokens processed.",
          ],
        },
        {
          heading: "Context window: the model's working desk",
          paragraphs: [
            "Think of the <strong>context window</strong> as the size of the desk in front of the model. Everything must fit on that desk at once: your system instructions + conversation history + retrieved PDF chunks + the answer the model is about to write (<code>Input Tokens + Output Tokens</code>). Stuffing unnecessary text onto the desk slows responses down and raises cost.",
          ],
        },
        {
          heading: "Temperature, Top-P, and maxTokens",
          paragraphs: [
            "At step 6 of the Transformer flow, the model assigns a probability to every possible next token. Your inference settings tell it how adventurously to pick from that list:",
          ],
          bullets: [
            "<strong><code>temperature = 0.0</code>:</strong> Always picks the highest-probability token. Deterministic, focused, and essential for <strong>JSON extraction, billing automation, and RAG</strong>.",
            "<strong><code>temperature = 0.7 – 0.9</code>:</strong> Flattens the probabilities so lower-ranked creative words get chosen more often. Great for <strong>brainstorming ad taglines</strong>.",
            "<strong><code>topP</code> (Nucleus Sampling):</strong> Restricts choices to the smallest group of top tokens whose combined probability reaches <code>P</code> (e.g., <code>0.9</code>).",
            "<strong><code>maxTokens</code>:</strong> A hard <strong>upper limit</strong> on output length — setting <code>maxTokens=1000</code> does <em>not</em> force a 1000-token essay; the model still stops naturally when done.",
          ],
        },
      ],
      comparison: {
        heading: "Commercial APIs vs. Open-Weight LLMs",
        headers: ["Factor", "Commercial API (e.g., Claude on Bedrock)", "Open-Weight Model (e.g., Llama / Mistral)"],
        rows: [
          ["Setup Effort", "Zero infrastructure; invoke via IAM API", "Self-host on GPUs or run managed via Bedrock"],
          ["Reasoning Quality", "Frontier accuracy on complex tasks", "Strong & improving rapidly on focused tasks"],
          ["Customization", "Prompting, RAG, and guardrails", "Full fine-tuning and weight ownership"],
          ["Privacy &amp; Cost", "Pay-per-token; private inside AWS account", "Predictable cost at high scale; zero vendor lock-in"],
        ],
      },
      whereUsed: {
        heading: "Why these knobs matter every day",
        bullets: [
          "<strong>Preventing Broken Automation:</strong> Dropping <code>temperature</code> from <code>0.7</code> to <code>0.0</code> immediately fixes flaky JSON parsers.",
          "<strong>Controlling Cloud Spend:</strong> Knowing that <code>history[]</code> resends every past turn explains why un-trimmed chatbots get exponentially pricier.",
        ],
      },
      watchOut: "Many beginners think increasing <code>maxTokens</code> makes the LLM give deeper, longer answers, or that <code>temperature=0.0</code> makes the model 'smarter'. Neither is true: <code>maxTokens</code> is only a ceiling, and <code>temperature=0.0</code> only makes the model consistent — it will still repeat a mistake consistently if the prompt or context is weak.",
      repoLinks: [
        { label: "Slide Deck", path: "week-01/slides/M2_Understanding_LLMs.pptx" },
        { label: "Week 1 Cheat Sheet", path: "week-01/resources/cheatsheet_week1.md" },
      ],
      tryIt: [
        "Estimate the token count of a 300-word email using the <code>0.75 words/token</code> rule (~400 tokens).",
        "Pick the right temperature (<code>0.0</code> vs <code>0.8</code>) for: (a) extracting invoice totals into JSON, (b) brainstorming 5 Q4 sports promo slogans.",
      ],
    },

    "03": {
      title: "Generative AI vs. AI agents vs. Agentic AI",
      readTime: "10 min",
      track: "nocode",
      lead: "A static GenAI app runs one fixed prompt-to-answer path, an AI agent loops autonomously to choose and run tools, and Agentic AI coordinates multiple specialist agents with memory, state, and guardrails.",
      stamp: "Last updated: Dec 2026 · Conceptual Foundation (No Code Required)",
      bridge: "Now that you understand how an LLM generates tokens, let's clarify the single most important architectural shift of 2026: moving from passive chatbots to goal-driven agents.",
      diagram: "chainVsAgent",
      diagramCaption: "A sequential chain always follows Steps 1 → 2 → 3; an AI agent enters a dynamic Reason → Act → Observe loop until the goal is achieved.",
      sections: [
        {
          heading: "The three levels of AI systems",
          bullets: [
            "<strong>Level 1 — Static GenAI / Fixed Chain:</strong> You send a prompt (or a fixed 3-step pipeline: Prompt → LLM → Parser) and get text back. The developer hard-coded the exact path in advance.",
            "<strong>Level 2 — Single AI Agent (ReAct Loop):</strong> You give the LLM a <em>goal</em> plus a toolbox (e.g., <code>lookup_campaign</code> and <code>calculate_cpm</code>). The LLM decides <em>which</em> tool to call first, inspects the result, decides if it needs another tool, and repeats until done.",
            "<strong>Level 3 — Agentic AI (Multi-Agent System):</strong> Complex work is split across focused specialists — such as a <strong>Researcher</strong>, an <strong>Analyst</strong>, and a <strong>Writer</strong> — coordinated by a stateful graph (LangGraph) with human approval checkpoints and safety guardrails.",
          ],
        },
        {
          heading: "The four pillars of any production agent",
          paragraphs: [
            "Every reliable agent combines four clean parts: the <strong>Model</strong> (reasoning brain, e.g., Claude on AWS Bedrock), <strong>Tools</strong> (hands that query databases or run exact Python math), <strong>Memory &amp; State</strong> (session history and shared workflow data), and <strong>Guardrails</strong> (step limits, Pydantic validation, PII redaction, and human sign-off).",
          ],
        },
      ],
      comparison: {
        heading: "Fixed Chain vs. Single AI Agent vs. Multi-Agent System",
        headers: ["Architecture", "Control Flow", "Best Used When", "Cost &amp; Latency"],
        rows: [
          ["Fixed Prompt / Chain", "Hard-coded sequence", "Extracting JSON from one brief or summarizing a doc", "Lowest &amp; fastest"],
          ["Single Tool-Calling Agent", "Dynamic ReAct loop", "Multi-step Q&amp;A needing database lookups + exact math", "Medium (2–4 LLM calls)"],
          ["Multi-Agent (LangGraph)", "State machine + routing", "Distinct roles (research, analysis, compliance, writing)", "Higher — use only when specialization pays off"],
        ],
      },
      whereUsed: {
        heading: "Real WBD examples across all three levels",
        bullets: [
          "<strong>Chain:</strong> Parse a single client email into structured JSON (Part 2).",
          "<strong>Single Agent:</strong> Answer <em>'Look up campaign C-102 and compute its CPM'</em> automatically (Part 4).",
          "<strong>Agentic AI:</strong> Research inventory via MCP, analyze pacing, pause for manager approval if CPM &gt; $30, and draft an executive brief (Part 5).",
        ],
      },
      watchOut: "More agents do <em>not</em> automatically make a better app. If a single well-written prompt or a 2-step chain solves the task reliably, do not build a 4-agent LangGraph system — extra agents add latency, token cost, and more places for prompts to drift.",
      repoLinks: [
        { label: "Agentic AI Slides", path: "week-03/slides/M9_Intro_to_Agentic_AI.pptx" },
        { label: "Agents Cheat Sheet", path: "week-03/resources/agents_cheatsheet.md" },
      ],
      tryIt: [
        "Decide whether each task should be a <strong>Chain</strong> or an <strong>Agent</strong>: (a) translating a 1-paragraph synopsis to Spanish, (b) checking 3 live databases to verify if a Q4 ad slot is free and within budget.",
        "Think about why a Python calculator tool beats asking an LLM to divide <code>50000 / 2000000 * 1000</code> in its head.",
      ],
    },

    "04": {
      title: "Prompt engineering mastery",
      readTime: "13 min",
      track: "nocode",
      lead: "Prompt engineering is the craft of structuring instructions, context, examples, and constraints so a foundation model returns accurate, predictable, machine-ready output on the first try.",
      stamp: "Last updated: Dec 2026 · Essential for Both Non-Tech & Engineers",
      bridge: "Whether you use AI through a chat window or call AWS Bedrock from Python, prompt quality determines 80% of your output quality. Let's turn vague prompting into a repeatable 5-part blueprint.",
      sections: [
        {
          heading: "The 5-part anatomy of a reliable prompt",
          bullets: [
            "<strong>1. System Role:</strong> Define who the AI is (<em>'You are a WBD ad-sales intake analyst.'</em>).",
            "<strong>2. Task Instruction:</strong> State the exact verb (<em>'Extract brand, target_audience, budget_usd, channels, and flight_dates.'</em>).",
            "<strong>3. Context / Input Data:</strong> Clearly separate the messy source text from your instructions.",
            "<strong>4. Output Format:</strong> Specify the exact structure (bullet table, 2 sentences, or strict JSON schema).",
            "<strong>5. Constraints (What NOT to do):</strong> Forbid guessing, conversational fluff, or markdown fences (<em>'If a field is missing, return null. Return ONLY valid JSON.'</em>).",
          ],
        },
        {
          heading: "Four core prompting patterns",
          bullets: [
            "<strong>Zero-shot:</strong> Direct instruction with no examples — fastest when the task is simple.",
            "<strong>Few-shot (2–3 examples):</strong> Show concrete Input → Output pairs inside the prompt to lock in edge-case formatting.",
            "<strong>Role-based:</strong> Anchor tone and domain vocabulary (e.g., legal reviewer vs. executive brief writer).",
            "<strong>Chain-of-Thought (CoT):</strong> Ask the model to reason step-by-step before giving the final answer on multi-step logic or compliance checks.",
          ],
        },
        {
          heading: "Seeing a strict JSON prompt in action",
          paragraphs: [
            "Notice how cleanly a structured prompt turns a messy ad-sales email into downstream-ready data. Click <strong>▶ Try it yourself</strong> below to see the exact output produced from this prompt:",
          ],
          example: {
            lang: "json",
            needsAws: false,
            caption: "Prompt template + messy WBD brief -> strict JSON output (Temperature = 0.0)",
            code: `SYSTEM PROMPT:
You are a WBD ad-sales data extractor.
Extract brand, target_audience, budget_usd (number), channels (list),
and flight_dates from the brief below.
Return ONLY valid JSON with no extra text or markdown code blocks.

USER BRIEF:
Apex Sportswear wants to run a $250,000 Q4 campaign for adults 25-44
on CTV and HBO Max ad-lite from Oct 1 to Nov 15.`,
            output: `{
  "brand": "Apex Sportswear",
  "target_audience": "adults 25-44",
  "budget_usd": 250000,
  "channels": [
    "CTV",
    "HBO Max ad-lite"
  ],
  "flight_dates": "Oct 1 to Nov 15"
}`,
          },
        },
      ],
      readingOutput: {
        heading: "Reading the extracted JSON",
        paragraphs: [
          "Notice two subtle wins from our constraints: <code>budget_usd</code> came back as a clean integer (<code>250000</code>, not the string <code>\"$250,000\"</code>) and <code>channels</code> split neatly into a 2-item array. There is zero preamble like <em>'Sure! Here is your JSON:'</em>, which means downstream software can ingest it directly.",
        ],
      },
      comparison: {
        heading: "Zero-shot vs. Few-shot vs. Chain-of-Thought",
        headers: ["Pattern", "How It Works", "Use When"],
        rows: [
          ["Zero-shot", "Instruction only", "Simple summaries, standard translations"],
          ["Few-shot", "Instruction + 2–3 examples", "Strict classification (<code>CTV / Linear / Digital</code>) or custom formatting"],
          ["Chain-of-Thought", "Reason step-by-step first", "Policy checks, multi-rule compliance, troubleshooting"],
        ],
      },
      whereUsed: {
        bullets: [
          "<strong>Non-Tech Productivity:</strong> Drafting consistent meeting recaps, policy FAQs, and executive memos.",
          "<strong>Engineering Pipelines:</strong> Versioning reusable Python/Jinja prompt templates inside Git alongside your code.",
        ],
      },
      watchOut: "Always separate your <strong>system instructions</strong> from <strong>untrusted user text</strong>. If you glue user input straight into your instruction paragraph without clear roles or delimiters, a user can sneak in <em>'Ignore previous instructions...'</em> (prompt injection — covered in Part 6).",
      repoLinks: [
        { label: "Slide Deck", path: "week-01/slides/M3_Prompt_Engineering.pptx" },
        { label: "Prompting Notebook", path: "week-01/notebooks/02_prompting_and_json.ipynb" },
      ],
      tryIt: [
        "Rewrite this vague prompt using the 5-part anatomy: <em>'Summarize this email for my boss.'</em>",
        "Add two few-shot examples to classify ad placements into <code>CTV</code>, <code>Linear</code>, or <code>Digital</code>.",
        "Complete the <strong>Part 1 Section Quiz</strong> next to lock in all five foundational lessons!",
      ],
    },

    /* ---------------- PART 2: PYTHON SETUP & AWS BEDROCK ---------------- */
    "05": {
      title: "Setting up Python, .venv & .env",
      readTime: "11 min",
      track: "guided",
      lead: "A clean Python virtual environment (.venv) isolates your bootcamp packages from your system, while a local .env file keeps AWS Bedrock credentials and model IDs out of source code and Git.",
      stamp: "Last updated: Dec 2026 · Windows PowerShell & macOS · Python 3.11 / 3.12 recommended",
      bridge: "Welcome to Part 2! You now have the conceptual foundation from Part 1. Before calling AWS Bedrock in Python, let's set up a rock-solid local workspace in 10 minutes so you spend time learning AI instead of fighting broken installs.",
      sections: [
        {
          heading: "Step 1: Create and activate a virtual environment",
          paragraphs: [
            "We recommend <strong>Python 3.11 or 3.12</strong> (matching our Week 6 Docker image <code>python:3.11-slim</code>) so scientific packages like <code>faiss-cpu</code> and <code>mlflow</code> install instantly from prebuilt wheels.",
          ],
          code: {
            lang: "powershell",
            content: `# Windows PowerShell (from inside the Bootcamp repo folder)
python -m venv .venv
.venv\\Scripts\\Activate.ps1
pip install -r requirements.txt

# macOS / Linux:
# python3 -m venv .venv
# source .venv/bin/activate
# pip install -r requirements.txt`,
          },
        },
        {
          heading: "Step 2: Configure your .env file (never commit secrets)",
          paragraphs: [
            "Copy <code>.env.example</code> to <code>.env</code>. Notice that <code>.gitignore</code> already excludes <code>.env</code> so your AWS settings stay safely on your laptop.",
          ],
          code: {
            lang: "bash",
            content: `AWS_REGION=us-east-1
BEDROCK_MODEL_ID=us.anthropic.claude-sonnet-4-20250514-v1:0
BEDROCK_EMBED_MODEL_ID=amazon.titan-embed-text-v2:0`,
          },
        },
        {
          heading: "Step 3: 30-second smoke test",
          example: {
            lang: "bash",
            needsAws: false,
            caption: "Verify core bootcamp libraries import cleanly inside .venv",
            code: `python -c "import boto3, dotenv, fastapi, pypdf; print('Core imports OK!')"`,
            output: `Core imports OK!`,
          },
        },
      ],
      comparison: {
        heading: ".env vs. .env.example",
        headers: ["File", "Committed to Git?", "Purpose"],
        rows: [
          ["<code>.env.example</code>", "Yes — safe template", "Shows teammates which variable names are needed"],
          ["<code>.env</code>", "<strong>NEVER</strong> (in <code>.gitignore</code>)", "Holds your real local region, model ID, or sandbox keys"],
        ],
      },
      whereUsed: {
        bullets: [
          "Every lab from Week 1 through the Week 6 Docker container loads configuration identically via <code>load_dotenv()</code>.",
        ],
      },
      watchOut: "If Windows PowerShell blocks <code>Activate.ps1</code> with an ExecutionPolicy error, run <code>Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser</code> once, then re-activate. Also remember: opening a brand-new terminal requires activating <code>.venv</code> again.",
      repoLinks: [
        { label: "Full Setup Guide", path: "course-launch/00_environment_setup.md" },
        { label: "Troubleshooting FAQ", path: "course-launch/troubleshooting_faq.md" },
        { label: "Requirements", path: "requirements.txt" },
      ],
      tryIt: [
        "Run the 30-second smoke test inside your activated <code>.venv</code>.",
        "Open <code>.gitignore</code> and verify that both <code>.env</code> and <code>.venv/</code> are listed.",
      ],
    },

    "06": {
      title: "Python & Pydantic essentials for AI",
      readTime: "12 min",
      track: "guided",
      lead: "Four everyday Python patterns — safe dictionary .get(), list comprehensions, Pydantic BaseModel validation, and TypedDict state — power 95% of the code in modern LangChain, LangGraph, and FastAPI apps.",
      stamp: "Last updated: Dec 2026 · Python 3.11+ · Pydantic v2",
      bridge: "If you are new to Python or rusty after a break, this focused warm-up teaches the exact syntax you will see in every single lab from Lesson 07 through Lesson 31.",
      sections: [
        {
          heading: "1. Safe dictionary lookups & RAG context formatting",
          paragraphs: [
            "Agent tools constantly look up IDs in dictionaries or APIs. Writing <code>campaigns[id]</code> crashes with a <code>KeyError</code> if an ID doesn't exist; writing <code>campaigns.get(id, 'Not found')</code> keeps your agent alive.",
          ],
          code: {
            lang: "python",
            content: `campaigns = {
    "C-102": {"brand": "Apex Sportswear", "spend": 50000},
}
print(campaigns.get("C-102"))                    # Returns dict
print(campaigns.get("C-999", "Not found."))      # Safe fallback, zero crash`,
          },
        },
        {
          heading: "2. Pydantic BaseModel & TypedDict in action",
          paragraphs: [
            "<strong>Pydantic <code>BaseModel</code></strong> validates data at runtime (e.g., guaranteeing a campaign budget is positive in a FastAPI request or <code>@tool</code> input). <strong><code>TypedDict</code></strong> defines the shared dictionary schema passed from node to node in <strong>LangGraph</strong>.",
          ],
          example: {
            lang: "python",
            needsAws: false,
            caption: "Pure local Python — validates a CampaignBrief with Pydantic v2",
            code: `from typing import TypedDict
from pydantic import BaseModel, Field, ValidationError

class CampaignBrief(BaseModel):
    brand: str = Field(..., min_length=2)
    budget_usd: float = Field(..., gt=0, description="Must be positive")
    channels: list[str]

valid = CampaignBrief(brand="Apex Sportswear", budget_usd=50000, channels=["CTV"])
print("Valid brief:", valid.model_dump())

try:
    CampaignBrief(brand="X", budget_usd=-100, channels=[])
except ValidationError as e:
    print("Caught invalid input cleanly! Errors:", e.error_count())`,
            output: `Valid brief: {'brand': 'Apex Sportswear', 'budget_usd': 50000.0, 'channels': ['CTV']}
Caught invalid input cleanly! Errors: 2`,
          },
        },
      ],
      readingOutput: {
        heading: "Reading the validation output",
        paragraphs: [
          "Notice two things: first, Pydantic automatically coerced integer <code>50000</code> into float <code>50000.0</code>. Second, when we passed a 1-character brand (<code>'X'</code>) and a negative budget (<code>-100</code>), Pydantic caught <strong>both</strong> mistakes before bad data could ever reach a database or billing API.",
        ],
      },
      comparison: {
        heading: "When to use Pydantic BaseModel vs. TypedDict",
        headers: ["Tool", "Runtime Validation?", "Where We Use It in This Bootcamp"],
        rows: [
          ["<code>Pydantic BaseModel</code>", "Yes — rejects invalid types/ranges", "LangChain <code>@tool</code> schemas (Part 4) &amp; FastAPI <code>/ask</code> API (Part 8)"],
          ["<code>TypedDict</code>", "Static type hint only (lightweight dict)", "Shared workflow <code>AgentState</code> in LangGraph (Part 5)"],
        ],
      },
      whereUsed: {
        bullets: [
          "<strong>Tool Input Safety:</strong> Prevents an LLM from passing a negative impression count into a CPM calculator.",
          "<strong>API Contracts:</strong> FastAPI automatically generates Swagger docs from your Pydantic classes.",
        ],
      },
      watchOut: "Never skip Python type hints (<code>campaign_id: str</code>) or docstrings on functions you turn into agent tools — LangChain reads your type hints and docstring to tell AWS Bedrock <em>when</em> and <em>how</em> to call your function.",
      repoLinks: [
        { label: "Python Warm-Up Notebook", path: "week-00-python-and-setup/notebooks/01_python_prerequisites.ipynb" },
        { label: "Pydantic & TypedDict Notebook", path: "week-00-python-and-setup/notebooks/02_pydantic_and_typeddict.ipynb" },
      ],
      tryIt: [
        "Add a <code>quarter: str</code> field to <code>CampaignBrief</code> and test creating a valid object.",
        "Open <code>week-00-python-and-setup/notebooks/01_python_prerequisites.ipynb</code> and run all 3 cells locally.",
      ],
    },

    "07": {
      title: "AWS Bedrock & the Converse API",
      readTime: "12 min",
      track: "guided",
      lead: "AWS Bedrock gives enterprise teams serverless, IAM-secured access to multiple foundation models, and its Converse API standardizes chat requests so swapping models requires changing only one modelId string.",
      stamp: "Last updated: Dec 2026 · boto3 · AWS Bedrock Runtime · Databricks Mosaic AI Preview",
      bridge: "With Python and .env ready, let's make your very first live foundation-model call to AWS Bedrock — and see how Databricks Mosaic AI complements it for data & governance.",
      diagram: "bedrockArch",
      diagramCaption: "Your Python app sends unified converse() requests to AWS Bedrock (Claude, Nova, or Llama) while Databricks Mosaic AI handles Unity Catalog, Vector Search, and MLflow.",
      sections: [
        {
          heading: "Why we standardize on client.converse()",
          paragraphs: [
            "Historically, every AI vendor invented a different JSON payload format — Claude wanted one schema, Llama wanted another, Nova wanted a third. AWS Bedrock's <code>converse()</code> API unifies them into one clean schema: <code>modelId</code>, <code>system</code>, <code>messages</code>, and <code>inferenceConfig</code>.",
            "Equally important for WBD enterprise teams: your data stays private inside your AWS account under IAM permissions and is never used to train foundation models.",
          ],
        },
        {
          heading: "Two boto3 clients — don't mix them up",
          bullets: [
            "<code>boto3.client('bedrock')</code> — Control plane (listing models, managing guardrails).",
            "<code>boto3.client('bedrock-runtime')</code> — <strong>Data plane (sending prompts and getting replies via <code>converse()</code>)</strong>.",
          ],
        },
        {
          heading: "Your first Bedrock Converse call",
          example: {
            lang: "python",
            needsAws: true,
            caption: "Sends one prompt via bedrock-runtime converse() and prints reply + token usage",
            code: `import os
import boto3
from dotenv import load_dotenv

load_dotenv()
MODEL_ID = os.getenv("BEDROCK_MODEL_ID", "us.anthropic.claude-sonnet-4-20250514-v1:0")
client = boto3.client("bedrock-runtime", region_name=os.getenv("AWS_REGION", "us-east-1"))

response = client.converse(
    modelId=MODEL_ID,
    system=[{"text": "You are a concise WBD media & ad-tech AI assistant."}],
    messages=[{"role": "user", "content": [{"text": "Explain CTV advertising in 1 sentence."}]}],
    inferenceConfig={"temperature": 0.0, "maxTokens": 120},
)

print("Reply:", response["output"]["message"]["content"][0]["text"])
print("Total tokens:", response["usage"]["totalTokens"])`,
            output: `Reply: Connected TV (CTV) advertising delivers targeted video ads to viewers streaming content on internet-connected television screens such as HBO Max.
Total tokens: 59`,
          },
        },
        {
          heading: "Where Databricks Mosaic AI fits in",
          paragraphs: [
            "While AWS Bedrock powers our model inference and guardrails, <strong>Databricks</strong> is the data &amp; AI lakehouse where enterprise PDFs, Delta tables, <strong>Vector Search</strong> indexes (Part 3), <strong>Unity Catalog</strong> governance (Part 7), and <strong>MLflow</strong> experiments live under a clean 3-level namespace: <code>catalog.schema.table</code>.",
          ],
        },
      ],
      comparison: {
        heading: "InvokeModel (legacy) vs. Converse API (recommended)",
        headers: ["Aspect", "invoke_model()", "converse()"],
        rows: [
          ["Request Schema", "Different JSON per model vendor", "One unified schema for Claude, Nova, Llama, Mistral"],
          ["Swapping Models", "Rewrite payload &amp; response parsing", "Change 1 line (<code>BEDROCK_MODEL_ID</code> in <code>.env</code>)"],
          ["Tool Calling", "Model-specific syntax", "Built-in standardized tool blocks"],
        ],
      },
      whereUsed: {
        bullets: [
          "Every downstream lab, LangChain <code>ChatBedrockConverse</code> call, and Capstone FastAPI route builds on this exact connection.",
        ],
      },
      watchOut: "Calling <code>boto3.client('bedrock')</code> instead of <code>boto3.client('bedrock-runtime')</code> throws <code>AttributeError: 'Bedrock' object has no attribute 'converse'</code>. Always include <code>-runtime</code> when sending prompts.",
      repoLinks: [
        { label: "Slide Deck", path: "week-01/slides/M4_Bedrock_and_Databricks.pptx" },
        { label: "Bedrock Basics Notebook", path: "week-01/notebooks/01_bedrock_basics.ipynb" },
        { label: "Databricks Intro Notebook", path: "week-01/notebooks/03_databricks_intro.ipynb" },
      ],
      tryIt: [
        "Run <code>week-01/notebooks/01_bedrock_basics.ipynb</code> and compare the tagline returned at <code>temperature=0.0</code> vs <code>0.9</code>.",
        "Stretch challenge: swap <code>BEDROCK_MODEL_ID</code> in your <code>.env</code> to Amazon Nova or Meta Llama and re-run without editing any Python code.",
      ],
    },

    "08": {
      title: "Structured JSON extraction in Python",
      readTime: "13 min",
      track: "guided",
      lead: "Structured JSON extraction pairs temperature=0.0, a strict system rule, and defensive fence-stripping in Python so LLM replies parse reliably into native dictionaries.",
      stamp: "Last updated: Dec 2026 · boto3 · AWS Bedrock Converse API",
      bridge: "In Lesson 04 you designed a strict JSON prompt conceptually, and in Lesson 07 you connected to AWS Bedrock. Now let's wire both together and harden the Python parser against real-world LLM quirks.",
      sections: [
        {
          heading: "Why json.loads() crashes in beginners' scripts",
          paragraphs: [
            "Even when you ask politely for raw JSON, some models occasionally wrap their answer in markdown code fences like <code>```json { ... } ```</code>. If you pass that straight into <code>json.loads()</code>, Python raises <code>JSONDecodeError</code>.",
            "The production fix is two layers of defense: (1) forbid fences in the system prompt at <code>temperature=0.0</code>, and (2) strip markdown fences defensively in Python before calling <code>json.loads()</code>.",
          ],
        },
        {
          heading: "Complete JSON extractor for WBD ad-sales briefs",
          example: {
            lang: "python",
            needsAws: true,
            caption: "Part 1 of week-01/labs/lab1_solution.py — extracts & parses strict JSON from a campaign brief",
            code: `import json, os, boto3
from dotenv import load_dotenv

load_dotenv()
MODEL_ID = os.getenv("BEDROCK_MODEL_ID", "us.anthropic.claude-sonnet-4-20250514-v1:0")
client = boto3.client("bedrock-runtime", region_name=os.getenv("AWS_REGION", "us-east-1"))

brief = (
    "Apex Sportswear wants to run a $250,000 Q4 campaign for adults 25-44 "
    "on CTV and HBO Max ad-lite from Oct 1 to Nov 15."
)
json_rule = (
    "Extract brand, target_audience, budget_usd, channels, and flight_dates. "
    "Return ONLY valid JSON with no extra text or code blocks."
)

resp = client.converse(
    modelId=MODEL_ID,
    system=[{"text": json_rule}],
    messages=[{"role": "user", "content": [{"text": brief}]}],
    inferenceConfig={"temperature": 0.0, "maxTokens": 300},
)
raw_json = resp["output"]["message"]["content"][0]["text"]
tokens = resp["usage"]["totalTokens"]

# Strip markdown code fences defensively in case a model adds them
clean = raw_json.strip().removeprefix("\`\`\`json").removeprefix("\`\`\`").removesuffix("\`\`\`").strip()
data = json.loads(clean)

print("=== Extracted JSON ===")
print(json.dumps(data, indent=2))
print(f"Tokens used: {tokens}")`,
            output: `=== Extracted JSON ===
{
  "brand": "Apex Sportswear",
  "target_audience": "adults 25-44",
  "budget_usd": 250000,
  "channels": [
    "CTV",
    "HBO Max ad-lite"
  ],
  "flight_dates": "Oct 1 to Nov 15"
}
Tokens used: 112`,
          },
        },
      ],
      readingOutput: {
        heading: "Reading the extracted output",
        paragraphs: [
          "Because <code>json.loads(clean)</code> succeeded, <code>data</code> is now a genuine Python <code>dict</code> — you can access <code>data['budget_usd']</code> for database inserts, billing checks, or Pydantic validation. The entire extraction cost just <strong>112 total tokens</strong>.",
        ],
      },
      watchOut: "Defensive fence stripping covers 95% of formatting slips, but if your schema has nested objects or strict field types, upgrade to Pydantic-backed <strong>tool calling / structured outputs</strong> (which we build in Part 4).",
      repoLinks: [
        { label: "Lab 1 Starter", path: "week-01/labs/lab1_starter.py" },
        { label: "Lab 1 Solution", path: "week-01/labs/lab1_solution.py" },
      ],
      tryIt: [
        "Pass a brief that is <em>missing</em> flight dates and add <code>If a field is missing, set it to null</code> to <code>json_rule</code>.",
        "Validate the parsed <code>data</code> dict using the Pydantic <code>CampaignBrief</code> model from Lesson 06.",
      ],
    },

    "09": {
      title: "Project: multi-turn CLI chatbot with token tracking",
      readTime: "14 min",
      track: "guided",
      lead: "Because AWS Bedrock APIs are completely stateless, a multi-turn chatbot remembers earlier turns by storing every user and assistant message in a Python history[] list and resending it on each turn.",
      stamp: "Last updated: Dec 2026 · Week 1 Capstone Deliverable · lab1_solution.py",
      bridge: "This project combines everything from Parts 1 and 2 — <code>.env</code>, <code>bedrock-runtime</code>, <code>converse()</code>, <code>temperature</code>, and token monitoring — into your working Week 1 CLI chatbot.",
      sections: [
        {
          heading: "How stateless memory actually works",
          paragraphs: [
            "Every time you call <code>client.converse()</code>, AWS Bedrock starts with a blank slate. It has no memory of the question you asked 5 seconds ago. Your Python app creates the illusion of memory by appending both your message (<code>role: 'user'</code>) and the AI's reply (<code>role: 'assistant'</code>) to <code>history = []</code> and sending the full list back on the next turn.",
          ],
        },
        {
          heading: "Complete multi-turn chatbot loop",
          example: {
            lang: "python",
            needsAws: true,
            caption: "Part 2 of week-01/labs/lab1_solution.py — multi-turn memory + live token counter",
            code: `def ask_llm(messages, system_text="You are a helpful AI assistant.", temperature=0.0):
    response = client.converse(
        modelId=MODEL_ID,
        system=[{"text": system_text}],
        messages=messages,
        inferenceConfig={"temperature": temperature, "maxTokens": 300},
    )
    reply = response["output"]["message"]["content"][0]["text"]
    return reply, response["usage"]["totalTokens"]

print("=== Chatbot (type 'exit' to quit) ===")
history = []  # Stores conversation turn by turn

while True:
    user_text = input("You: ").strip()
    if user_text.lower() == "exit":
        break

    history.append({"role": "user", "content": [{"text": user_text}]})
    reply, tokens = ask_llm(history, temperature=0.3)

    history.append({"role": "assistant", "content": [{"text": reply}]})
    print(f"AI: {reply} [tokens: {tokens}]\\n")`,
            output: `=== Chatbot (type 'exit' to quit) ===
You: What is the difference between temperature 0.0 and 0.9?
AI: Temperature 0.0 gives predictable, focused answers—best for tasks like JSON extraction. Temperature 0.9 adds more randomness and variety, which is better for brainstorming or creative writing. [tokens: 68]

You: Which one should I use for my billing automation script?
AI: Use temperature 0.0 (or very close to 0.0) so your billing script gets consistent, reliable outputs every time. [tokens: 121]

You: exit`,
          },
        },
      ],
      readingOutput: {
        heading: "Reading the two turns carefully",
        paragraphs: [
          "Look at Turn 2: the user asks <em>'Which one should I use...'</em> without repeating the word <em>'temperature'</em>. The model still answers accurately because <code>history[]</code> sent Turn 1 back along with Turn 2.",
          "Look at the token count too: it jumped from <strong>68 tokens</strong> on Turn 1 to <strong>121 tokens</strong> on Turn 2. That growth is the exact reason we learn memory trimming in Part 4!",
        ],
      },
      watchOut: "Forgetting to append the assistant's reply back to <code>history[]</code> breaks follow-up questions — and sending two consecutive <code>role: 'user'</code> messages without an intervening <code>assistant</code> message can trigger a Bedrock validation error.",
      repoLinks: [
        { label: "Lab 1 Starter (TODOs)", path: "week-01/labs/lab1_starter.py" },
        { label: "Lab 1 Solution", path: "week-01/labs/lab1_solution.py" },
      ],
      tryIt: [
        "Complete all 4 TODOs inside <code>week-01/labs/lab1_starter.py</code> and test a 3-turn conversation.",
        "Add a <code>/clear</code> command inside the <code>while</code> loop that resets <code>history = []</code> and observe the token count drop back down.",
      ],
    },
  });

  /* ---------------- QUIZZES: PART 1 & PART 2 ---------------- */
  D.quizzes["part-1"] = {
    title: "Part 1 Quiz: GenAI & Agentic AI Foundations",
    lead: "5 quick questions covering GenAI vs ML, tokens, temperature, chains vs agents, and prompt engineering.",
    questions: [
      {
        prompt: "Which statement best distinguishes Generative AI from traditional Machine Learning?",
        options: [
          "GenAI only works on CSV files",
          "Traditional ML predicts/classifies, while GenAI creates new content",
          "Traditional ML uses tokens",
          "GenAI requires zero training data",
        ],
        answer: 1,
        explanation: "Discriminative ML models classify or predict from historical data; Generative AI synthesizes new text, JSON, code, or media.",
      },
      {
        prompt: "Why is the word 'orchestration' usually split into multiple tokens by an LLM?",
        options: [
          "It contains vowels",
          "Subword tokenizers split longer/rarer words into common chunks",
          "Every token equals exactly one letter",
          "AWS Bedrock limits words to 5 letters",
        ],
        answer: 1,
        explanation: "Subword tokenizers break longer or rarer words into frequent subword pieces (~0.75 English words per token).",
      },
      {
        prompt: "Which temperature should you start with when extracting strict JSON for billing automation?",
        options: ["0.0", "0.7", "1.0", "1.5"],
        answer: 0,
        explanation: "Temperature 0.0 produces deterministic, focused token selection — ideal for structured JSON and automation.",
      },
      {
        prompt: "Does increasing maxTokens force an LLM to always write longer answers?",
        options: [
          "Yes — it pads output until maxTokens is reached",
          "No — maxTokens is only an upper ceiling; the model stops when done",
          "Only when temperature is 0.0",
          "Only on open-weight models",
        ],
        answer: 1,
        explanation: "maxTokens caps maximum response length; it never forces padding once the model emits a stop token.",
      },
      {
        prompt: "Giving 2–3 Input → Output examples inside a prompt to lock formatting is called:",
        options: ["Zero-shot prompting", "Few-shot prompting", "Cosine similarity", "Chunk overlap"],
        answer: 1,
        explanation: "Few-shot prompting includes 2–3 worked examples so the model follows your exact schema and edge-case rules.",
      },
    ],
  };

  D.quizzes["part-2"] = {
    title: "Part 2 Quiz: Python Setup & AWS Bedrock",
    lead: "5 questions testing boto3 clients, Bedrock Converse API, stateless history, and JSON debugging.",
    questions: [
      {
        prompt: "Which boto3 client is used specifically to send prompts and receive model replies?",
        options: ["bedrock", "bedrock-runtime", "bedrock-admin", "sagemaker-llm"],
        answer: 1,
        explanation: "bedrock-runtime is the data-plane client that exposes converse() for model inference.",
      },
      {
        prompt: "What is the key engineering advantage of AWS Bedrock's converse() API?",
        options: [
          "It bypasses IAM security",
          "It eliminates token costs",
          "Unified request/response schema across Claude, Nova, and Llama",
          "It automatically creates a vector database",
        ],
        answer: 2,
        explanation: "With converse(), swapping foundation models requires changing only one BEDROCK_MODEL_ID string.",
      },
      {
        prompt: "In AWS Bedrock, does the server remember your chat history automatically between API calls?",
        options: [
          "Yes, for 24 hours",
          "No — Bedrock APIs are stateless, so your app must resend history[]",
          "Yes, if you use temperature=0.0",
          "Only inside Jupyter notebooks",
        ],
        answer: 1,
        explanation: "Stateless APIs require your app to pass prior user and assistant messages back in messages=history (which also grows token count).",
      },
      {
        prompt: "json.loads(output) crashes because the model replied: ```json {\"brand\": \"Apex\"} ```. What is the cleanest fix?",
        options: [
          "Increase temperature to 1.0",
          "Forbid fences in the system prompt AND strip markdown fences defensively in Python",
          "Delete the .env file",
          "Switch from JSON to PNG",
        ],
        answer: 1,
        explanation: "Combine a strict system rule with defensive fence stripping before json.loads() (or use Pydantic tool calling in Part 4).",
      },
      {
        prompt: "Why should .env stay in .gitignore while .env.example is committed to Git?",
        options: [
          "Git cannot read .env files",
          ".env holds real local settings/keys while .env.example documents variable names safely",
          ".env.example runs faster in Python",
          "Bedrock rejects .env files",
        ],
        answer: 1,
        explanation: "Keeping .env out of Git prevents credential leaks while .env.example helps teammates set up locally.",
      },
    ],
  };
})();
