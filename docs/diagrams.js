/* ==========================================================================
   Custom Vector SVG Diagrams for WBD GenAI & Agentic AI Bootcamp Portal
   All diagrams use clean light-neutral fills and crisp typography so they
   stay legible inside white/elevated figure cards in both light & dark mode.
   ========================================================================== */

window.BOOTCAMP_DIAGRAMS = {
  learningPath: `
    <svg viewBox="0 0 760 595" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="9-Part Learning Path from GenAI Foundations through AWS Bedrock Cloud Stack to Production Capstone">
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
        </marker>
      </defs>
      <g font-family="Inter, sans-serif">
        <!-- Row 1: Parts 1 to 3 -->
        <rect x="16" y="16" width="224" height="162" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
        <rect x="16" y="16" width="224" height="32" rx="10" fill="#0f3057"/>
        <text x="128" y="37" text-anchor="middle" fill="#fff" font-size="11.2" font-weight="700">W1 · 1. Foundations (No-Code)</text>
        <text x="28" y="66" fill="#334155" font-size="10.5">00–02 GenAI &amp; How LLMs Work</text>
        <text x="28" y="86" fill="#334155" font-size="10.5">03 GenAI vs Agents vs Agentic AI</text>
        <text x="28" y="106" fill="#334155" font-size="10.5">04 Prompt Engineering Mastery</text>
        <text x="28" y="162" fill="#059669" font-size="10" font-weight="700">5 Lessons · ⚡ Quiz (5 Qs)</text>

        <line x1="240" y1="97" x2="266" y2="97" stroke="#64748b" stroke-width="2" marker-end="url(#arr)"/>

        <rect x="268" y="16" width="224" height="162" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
        <rect x="268" y="16" width="224" height="32" rx="10" fill="#1e6091"/>
        <text x="380" y="37" text-anchor="middle" fill="#fff" font-size="11.2" font-weight="700">W1 · 2. Python &amp; AWS Bedrock</text>
        <text x="280" y="66" fill="#334155" font-size="10.5">05–06 Setup, Python &amp; Pydantic</text>
        <text x="280" y="86" fill="#334155" font-size="10.5">07 Bedrock Converse &amp; Databricks</text>
        <text x="280" y="106" fill="#334155" font-size="10.5">08–09 JSON &amp; CLI Chatbot Project</text>
        <text x="280" y="162" fill="#059669" font-size="10" font-weight="700">5 Lessons · ⚡ Quiz (5 Qs)</text>

        <line x1="492" y1="97" x2="518" y2="97" stroke="#64748b" stroke-width="2" marker-end="url(#arr)"/>

        <rect x="520" y="16" width="224" height="162" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
        <rect x="520" y="16" width="224" height="32" rx="10" fill="#0d9488"/>
        <text x="632" y="37" text-anchor="middle" fill="#fff" font-size="11.2" font-weight="700">W2 · 3. Enterprise RAG</text>
        <text x="532" y="66" fill="#334155" font-size="10.5">10–11 Why RAG &amp; PDF Chunking</text>
        <text x="532" y="86" fill="#334155" font-size="10.5">12 Titan V2 &amp; FAISS / Databricks VS</text>
        <text x="532" y="106" fill="#334155" font-size="10.5">13–14 Hybrid, Adaptive &amp; Cited RAG</text>
        <text x="532" y="162" fill="#059669" font-size="10" font-weight="700">5 Lessons · ⚡ Quiz (5 Qs)</text>

        <path d="M 632 178 L 632 198 L 128 198 L 128 214" fill="none" stroke="#64748b" stroke-width="2" marker-end="url(#arr)"/>

        <!-- Row 2: Parts 4 to 6 -->
        <rect x="16" y="216" width="224" height="162" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
        <rect x="16" y="216" width="224" height="32" rx="10" fill="#2563eb"/>
        <text x="128" y="237" text-anchor="middle" fill="#fff" font-size="11.2" font-weight="700">W2 · 4. LangChain Agents</text>
        <text x="28" y="266" fill="#334155" font-size="10.5">15–16 Tool Calling &amp; Pydantic</text>
        <text x="28" y="286" fill="#334155" font-size="10.5">17 Memory &amp; Context Trimming</text>
        <text x="28" y="306" fill="#334155" font-size="10.5">18 Project: ReAct CPM Agent</text>
        <text x="28" y="362" fill="#059669" font-size="10" font-weight="700">4 Lessons · ⚡ Quiz (5 Qs)</text>

        <line x1="240" y1="297" x2="266" y2="297" stroke="#64748b" stroke-width="2" marker-end="url(#arr)"/>

        <rect x="268" y="216" width="224" height="162" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
        <rect x="268" y="216" width="224" height="32" rx="10" fill="#4f46e5"/>
        <text x="380" y="237" text-anchor="middle" fill="#fff" font-size="11.2" font-weight="700">W2 · 5. LangGraph &amp; MCP</text>
        <text x="280" y="266" fill="#334155" font-size="10.5">19–20 StateGraph &amp; Multi-Agent</text>
        <text x="280" y="286" fill="#334155" font-size="10.5">21 HITL Checkpoints &amp; Debugging</text>
        <text x="280" y="306" fill="#334155" font-size="10.5">22–23 FastMCP &amp; Projects</text>
        <text x="280" y="362" fill="#059669" font-size="10" font-weight="700">5 Lessons · ⚡ Quiz (5 Qs)</text>

        <line x1="492" y1="297" x2="518" y2="297" stroke="#64748b" stroke-width="2" marker-end="url(#arr)"/>

        <rect x="520" y="216" width="224" height="162" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
        <rect x="520" y="216" width="224" height="32" rx="10" fill="#d97706"/>
        <text x="632" y="237" text-anchor="middle" fill="#fff" font-size="11.2" font-weight="700">W3 · 6. Loops &amp; Guardrails</text>
        <text x="532" y="266" fill="#334155" font-size="10.5">24 Verifiers &amp; Stop Conditions</text>
        <text x="532" y="286" fill="#334155" font-size="10.5">25 PII, Injection &amp; Guardrails</text>
        <text x="532" y="306" fill="#334155" font-size="10.5">26 Project: Safe Harness</text>
        <text x="532" y="362" fill="#059669" font-size="10" font-weight="700">3 Lessons · ⚡ Quiz (5 Qs)</text>

        <path d="M 632 378 L 632 398 L 128 398 L 128 414" fill="none" stroke="#64748b" stroke-width="2" marker-end="url(#arr)"/>

        <!-- Row 3: Parts 7 to 9 -->
        <rect x="16" y="416" width="224" height="162" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
        <rect x="16" y="416" width="224" height="32" rx="10" fill="#7c3aed"/>
        <text x="128" y="437" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">W3 · 7. Eval, Gov &amp; MLflow</text>
        <text x="28" y="466" fill="#334155" font-size="10.5">27 Golden Eval Set &amp; RAGAS</text>
        <text x="28" y="486" fill="#334155" font-size="10.5">28 Databricks Unity Catalog</text>
        <text x="28" y="506" fill="#334155" font-size="10.5">29 MLflow LLMOps Tracking</text>
        <text x="28" y="562" fill="#059669" font-size="10" font-weight="700">3 Lessons · ⚡ Quiz (5 Qs)</text>

        <line x1="240" y1="497" x2="266" y2="497" stroke="#64748b" stroke-width="2" marker-end="url(#arr)"/>

        <rect x="268" y="416" width="224" height="162" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="1.8"/>
        <rect x="268" y="416" width="224" height="32" rx="10" fill="#ea580c"/>
        <text x="380" y="437" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">W3 · 8. AWS Bedrock &amp; Cloud</text>
        <text x="280" y="466" fill="#334155" font-size="10.5">30–31 IAM, Streaming &amp; Caching</text>
        <text x="280" y="486" fill="#334155" font-size="10.5">32–33 S3 KB, Agents &amp; Lambda</text>
        <text x="280" y="506" fill="#334155" font-size="10.5">34–35 Guardrails API, ECR/ECS/CW</text>
        <text x="280" y="562" fill="#ea580c" font-size="10" font-weight="700">6 Lessons · ⚡ Quiz (5 Qs)</text>

        <line x1="492" y1="497" x2="518" y2="497" stroke="#64748b" stroke-width="2" marker-end="url(#arr)"/>

        <rect x="520" y="416" width="224" height="162" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
        <rect x="520" y="416" width="224" height="32" rx="10" fill="#059669"/>
        <text x="632" y="437" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">W3 · 9. Production Capstone</text>
        <text x="532" y="466" fill="#334155" font-size="10.5">36 FastAPI, Docker, ECR &amp; Pytest</text>
        <text x="532" y="486" fill="#334155" font-size="10.5">37 Demo Day, 100-Pt Rubric &amp;</text>
        <text x="532" y="504" fill="#334155" font-size="10.5">    AWS / Databricks Certs</text>
        <text x="532" y="562" fill="#059669" font-size="10" font-weight="700">2 Lessons · ⚡ Final Quiz (5 Qs)</text>
      </g>
    </svg>
  `,

  aiHierarchy: `
    <svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nested boxes showing AI containing Machine Learning, Deep Learning, and Generative AI">
      <g font-family="Inter, sans-serif" text-anchor="middle">
        <rect x="20" y="12" width="640" height="256" rx="16" fill="#eff6ff" stroke="#1e6091" stroke-width="2"/>
        <text x="340" y="38" fill="#0f3057" font-size="14" font-weight="700">Artificial Intelligence (AI)</text>
        <text x="340" y="55" fill="#475569" font-size="11.5">Broad systems that mimic human reasoning &amp; decision-making</text>

        <rect x="55" y="68" width="570" height="184" rx="14" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
        <text x="340" y="92" fill="#1e3a8a" font-size="13.5" font-weight="700">Machine Learning (ML)</text>
        <text x="340" y="108" fill="#334155" font-size="11">Learns patterns from historical data (predict / classify)</text>

        <rect x="95" y="120" width="490" height="118" rx="12" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.6"/>
        <text x="340" y="143" fill="#1e3a8a" font-size="13" font-weight="700">Deep Learning (DL)</text>
        <text x="340" y="159" fill="#1e293b" font-size="11">Multi-layer neural networks for vision, speech &amp; language</text>

        <rect x="140" y="170" width="400" height="56" rx="10" fill="#0f3057"/>
        <text x="340" y="194" fill="#ffffff" font-size="13.5" font-weight="700">Generative AI &amp; LLMs</text>
        <text x="340" y="212" fill="#cbd5e1" font-size="11">Creates new text, JSON, code &amp; media (AWS Bedrock)</text>
      </g>
    </svg>
  `,

  transformerFlow: `
    <svg viewBox="0 0 740 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Six-step Transformer pipeline from input text to next token prediction">
      <defs>
        <marker id="arrT" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e6091"/>
        </marker>
      </defs>
      <g font-family="Inter, sans-serif" text-anchor="middle">
        <rect x="10" y="28" width="106" height="68" rx="8" fill="#eff6ff" stroke="#1e6091" stroke-width="1.6"/>
        <text x="63" y="54" fill="#0f3057" font-size="11.5" font-weight="700">1. Input Text</text>
        <text x="63" y="74" fill="#475569" font-size="10">"WBD ad brief"</text>
        <line x1="116" y1="62" x2="132" y2="62" stroke="#1e6091" stroke-width="2" marker-end="url(#arrT)"/>

        <rect x="134" y="28" width="106" height="68" rx="8" fill="#eff6ff" stroke="#1e6091" stroke-width="1.6"/>
        <text x="187" y="54" fill="#0f3057" font-size="11.5" font-weight="700">2. Tokenize</text>
        <text x="187" y="74" fill="#475569" font-size="10">["WBD"," ad"]</text>
        <line x1="240" y1="62" x2="256" y2="62" stroke="#1e6091" stroke-width="2" marker-end="url(#arrT)"/>

        <rect x="258" y="28" width="106" height="68" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
        <text x="311" y="54" fill="#1e3a8a" font-size="11.5" font-weight="700">3. Embed</text>
        <text x="311" y="74" fill="#334155" font-size="10">[0.12, -0.45..]</text>
        <line x1="364" y1="62" x2="380" y2="62" stroke="#1e6091" stroke-width="2" marker-end="url(#arrT)"/>

        <rect x="382" y="28" width="110" height="68" rx="8" fill="#1e6091"/>
        <text x="437" y="54" fill="#fff" font-size="11.5" font-weight="700">4. Self-Attention</text>
        <text x="437" y="74" fill="#dbeafe" font-size="10">Context weights</text>
        <line x1="492" y1="62" x2="508" y2="62" stroke="#1e6091" stroke-width="2" marker-end="url(#arrT)"/>

        <rect x="510" y="28" width="102" height="68" rx="8" fill="#1e40af"/>
        <text x="561" y="54" fill="#fff" font-size="11.5" font-weight="700">5. Reasoning</text>
        <text x="561" y="74" fill="#dbeafe" font-size="10">Feed-forward</text>
        <line x1="612" y1="62" x2="628" y2="62" stroke="#1e6091" stroke-width="2" marker-end="url(#arrT)"/>

        <rect x="630" y="28" width="100" height="68" rx="8" fill="#059669"/>
        <text x="680" y="54" fill="#fff" font-size="11.5" font-weight="700">6. Next Token</text>
        <text x="680" y="74" fill="#d1fae5" font-size="10">Temp / Top-P</text>

        <path d="M 680 96 C 680 132, 63 132, 63 98" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5,4" marker-end="url(#arrT)"/>
        <text x="370" y="146" fill="#475569" font-size="11" font-style="italic">Repeats autoregressively until stop token or maxTokens limit</text>
      </g>
    </svg>
  `,

  chainVsAgent: `
    <svg viewBox="0 0 720 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparison between a fixed sequential chain and a dynamic looping AI agent">
      <defs>
        <marker id="arrC" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
        </marker>
      </defs>
      <g font-family="Inter, sans-serif">
        <text x="16" y="48" fill="#0f3057" font-size="12.5" font-weight="700">Fixed Chain:</text>
        <rect x="130" y="22" width="118" height="44" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
        <text x="189" y="49" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="600">1. Prompt</text>
        <line x1="248" y1="44" x2="274" y2="44" stroke="#475569" stroke-width="2" marker-end="url(#arrC)"/>

        <rect x="276" y="22" width="118" height="44" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
        <text x="335" y="49" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="600">2. Bedrock LLM</text>
        <line x1="394" y1="44" x2="420" y2="44" stroke="#475569" stroke-width="2" marker-end="url(#arrC)"/>

        <rect x="422" y="22" width="118" height="44" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
        <text x="481" y="49" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="600">3. Parse JSON</text>
        <line x1="540" y1="44" x2="566" y2="44" stroke="#475569" stroke-width="2" marker-end="url(#arrC)"/>

        <rect x="568" y="22" width="128" height="44" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
        <text x="632" y="49" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Final Output</text>

        <text x="16" y="138" fill="#059669" font-size="12.5" font-weight="700">AI Agent Loop:</text>
        <rect x="130" y="110" width="112" height="50" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
        <text x="186" y="139" text-anchor="middle" fill="#065f46" font-size="11.5" font-weight="700">User Goal</text>
        <line x1="242" y1="135" x2="268" y2="135" stroke="#059669" stroke-width="2" marker-end="url(#arrC)"/>

        <rect x="270" y="110" width="126" height="50" rx="8" fill="#0f3057"/>
        <text x="333" y="133" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">LLM Reason</text>
        <text x="333" y="149" text-anchor="middle" fill="#cbd5e1" font-size="10">Pick next tool</text>
        <line x1="396" y1="135" x2="422" y2="135" stroke="#059669" stroke-width="2" marker-end="url(#arrC)"/>

        <rect x="424" y="110" width="120" height="50" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
        <text x="484" y="133" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="700">Act (Python)</text>
        <text x="484" y="149" text-anchor="middle" fill="#334155" font-size="10">Run @tool</text>
        <line x1="544" y1="135" x2="570" y2="135" stroke="#059669" stroke-width="2" marker-end="url(#arrC)"/>

        <rect x="572" y="110" width="124" height="50" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
        <text x="634" y="133" text-anchor="middle" fill="#065f46" font-size="11.5" font-weight="700">Observe</text>
        <text x="634" y="149" text-anchor="middle" fill="#047857" font-size="10">Done or repeat?</text>

        <path d="M 634 160 C 634 198, 333 198, 333 162" fill="none" stroke="#059669" stroke-width="1.8" stroke-dasharray="5,4" marker-end="url(#arrC)"/>
        <text x="484" y="206" text-anchor="middle" fill="#047857" font-size="11" font-weight="600">Repeats until task complete (or max_steps reached)</text>
      </g>
    </svg>
  `,

  bedrockArch: `
    <svg viewBox="0 0 720 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Python app connecting to AWS Bedrock Converse API and Databricks Mosaic AI">
      <defs>
        <marker id="arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e6091"/>
        </marker>
      </defs>
      <g font-family="Inter, sans-serif" text-anchor="middle">
        <rect x="20" y="60" width="150" height="96" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="1.6"/>
        <text x="95" y="92" fill="#0f3057" font-size="12.5" font-weight="700">WBD Learner</text>
        <text x="95" y="114" fill="#475569" font-size="10.5">CLI / Jupyter</text>
        <text x="95" y="132" fill="#475569" font-size="10.5">Git /week-01</text>

        <line x1="170" y1="108" x2="205" y2="108" stroke="#1e6091" stroke-width="2" marker-end="url(#arrB)"/>

        <rect x="207" y="54" width="175" height="108" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
        <text x="294" y="84" fill="#1e3a8a" font-size="12.5" font-weight="700">Python 3.11+ App</text>
        <text x="294" y="106" fill="#334155" font-size="10.5">boto3 bedrock-runtime</text>
        <text x="294" y="124" fill="#334155" font-size="10.5">.env Credentials</text>
        <text x="294" y="142" fill="#334155" font-size="10.5">history[] Memory</text>

        <line x1="382" y1="86" x2="436" y2="68" stroke="#1e6091" stroke-width="2" marker-end="url(#arrB)"/>
        <text x="410" y="64" fill="#0f3057" font-size="10" font-weight="700">converse()</text>

        <rect x="438" y="16" width="262" height="94" rx="10" fill="#0f3057"/>
        <text x="569" y="42" fill="#ffffff" font-size="12.5" font-weight="700">AWS Bedrock (Converse API)</text>
        <text x="569" y="60" fill="#cbd5e1" font-size="10">Unified Schema · IAM-Secured · Private Data</text>
        <rect x="454" y="72" width="70" height="24" rx="5" fill="#1e6091"/>
        <text x="489" y="88" fill="#fff" font-size="10.5" font-weight="600">Claude</text>
        <rect x="534" y="72" width="70" height="24" rx="5" fill="#1e6091"/>
        <text x="569" y="88" fill="#fff" font-size="10.5" font-weight="600">Nova</text>
        <rect x="614" y="72" width="70" height="24" rx="5" fill="#1e6091"/>
        <text x="649" y="88" fill="#fff" font-size="10.5" font-weight="600">Llama</text>

        <line x1="382" y1="132" x2="436" y2="162" stroke="#64748b" stroke-width="1.8" stroke-dasharray="4,3" marker-end="url(#arrB)"/>

        <rect x="438" y="128" width="262" height="74" rx="10" fill="#f0fdf4" stroke="#059669" stroke-width="1.6"/>
        <text x="569" y="154" fill="#065f46" font-size="12.5" font-weight="700">Databricks Mosaic AI</text>
        <text x="569" y="174" fill="#047857" font-size="10.5">Unity Catalog · Vector Search · MLflow</text>
      </g>
    </svg>
  `,

  ragPipeline: `
    <svg viewBox="0 0 740 245" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two-lane RAG architecture separating Offline Indexing from Online Query">
      <defs>
        <marker id="arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e6091"/>
        </marker>
      </defs>
      <g font-family="Inter, sans-serif">
        <text x="16" y="22" fill="#1e6091" font-size="11.5" font-weight="700">OFFLINE INDEXING PIPELINE (ONE-TIME / ON UPDATE)</text>
        <rect x="16" y="32" width="150" height="64" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
        <text x="91" y="56" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="700">1. Enterprise Docs</text>
        <text x="91" y="75" text-anchor="middle" fill="#475569" font-size="10">Rate Cards &amp; Policies</text>
        <line x1="166" y1="64" x2="192" y2="64" stroke="#1e6091" stroke-width="2" marker-end="url(#arrR)"/>

        <rect x="194" y="32" width="154" height="64" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
        <text x="271" y="56" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="700">2. Chunk Text</text>
        <text x="271" y="75" text-anchor="middle" fill="#475569" font-size="10">500 chars · 75 overlap</text>
        <line x1="348" y1="64" x2="374" y2="64" stroke="#1e6091" stroke-width="2" marker-end="url(#arrR)"/>

        <rect x="376" y="32" width="154" height="64" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
        <text x="453" y="56" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="700">3. Embed Chunks</text>
        <text x="453" y="75" text-anchor="middle" fill="#78350f" font-size="10">Bedrock Titan V2</text>
        <line x1="530" y1="64" x2="556" y2="64" stroke="#1e6091" stroke-width="2" marker-end="url(#arrR)"/>

        <rect x="558" y="32" width="166" height="64" rx="8" fill="#0f3057"/>
        <text x="641" y="56" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">4. Vector Store</text>
        <text x="641" y="75" text-anchor="middle" fill="#cbd5e1" font-size="10">FAISS / Databricks VS</text>

        <text x="16" y="136" fill="#059669" font-size="11.5" font-weight="700">ONLINE QUERY PIPELINE (REAL-TIME PER QUESTION)</text>
        <rect x="16" y="148" width="150" height="68" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
        <text x="91" y="174" text-anchor="middle" fill="#065f46" font-size="11.5" font-weight="700">1. User Question</text>
        <text x="91" y="193" text-anchor="middle" fill="#047857" font-size="10">"Q4 CTV min spend?"</text>
        <line x1="166" y1="182" x2="192" y2="182" stroke="#1e6091" stroke-width="2" marker-end="url(#arrR)"/>

        <rect x="194" y="148" width="154" height="68" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
        <text x="271" y="174" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="700">2. Embed Query</text>
        <text x="271" y="193" text-anchor="middle" fill="#78350f" font-size="10">Same Titan V2 model</text>
        <line x1="348" y1="182" x2="374" y2="182" stroke="#1e6091" stroke-width="2" marker-end="url(#arrR)"/>

        <rect x="376" y="148" width="154" height="68" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
        <text x="453" y="174" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="700">3. Top-K Retrieve</text>
        <text x="453" y="193" text-anchor="middle" fill="#334155" font-size="10">Cosine + Metadata Filter</text>
        <line x1="530" y1="182" x2="556" y2="182" stroke="#1e6091" stroke-width="2" marker-end="url(#arrR)"/>

        <rect x="558" y="148" width="166" height="68" rx="8" fill="#059669"/>
        <text x="641" y="174" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">4. Cited Answer</text>
        <text x="641" y="193" text-anchor="middle" fill="#d1fae5" font-size="10">[Source: file, p.3]</text>

        <path d="M 641 96 L 641 120 L 453 120 L 453 146" fill="none" stroke="#1e6091" stroke-width="1.8" stroke-dasharray="4,3" marker-end="url(#arrR)"/>
      </g>
    </svg>
  `,

  chunkOverlap: `
    <svg viewBox="0 0 700 165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Document chunking showing 15 percent overlap between adjacent 500-character chunks">
      <g font-family="Inter, sans-serif" text-anchor="middle">
        <rect x="30" y="14" width="640" height="36" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>
        <text x="350" y="37" fill="#334155" font-size="12" font-weight="600">Source PDF Text (WBD Ad-Sales Rate Card 2026 — 3 Pages)</text>

        <rect x="30" y="72" width="215" height="50" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
        <text x="122" y="95" fill="#1e3a8a" font-size="12" font-weight="700">Chunk 1</text>
        <text x="122" y="112" fill="#334155" font-size="10.5">Chars 0–500</text>

        <rect x="245" y="72" width="215" height="50" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
        <text x="352" y="95" fill="#1e3a8a" font-size="12" font-weight="700">Chunk 2</text>
        <text x="352" y="112" fill="#334155" font-size="10.5">Chars 425–925</text>

        <rect x="460" y="72" width="210" height="50" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
        <text x="580" y="95" fill="#1e3a8a" font-size="12" font-weight="700">Chunk 3</text>
        <text x="580" y="112" fill="#334155" font-size="10.5">Chars 850–1350</text>

        <rect x="220" y="72" width="50" height="50" rx="4" fill="#0f3057"/>
        <text x="245" y="142" fill="#0f3057" font-size="10.5" font-weight="700">15% Overlap (75 chars)</text>

        <rect x="435" y="72" width="50" height="50" rx="4" fill="#0f3057"/>
        <text x="460" y="142" fill="#0f3057" font-size="10.5" font-weight="700">15% Overlap (75 chars)</text>
      </g>
    </svg>
  `,

  langgraphMultiAgent: `
    <svg viewBox="0 0 740 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="LangGraph Multi-Agent Workflow connecting Researcher, Analyst, Writer, and MCP Server">
      <defs>
        <marker id="arrL" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e6091"/>
        </marker>
      </defs>
      <g font-family="Inter, sans-serif" text-anchor="middle">
        <rect x="14" y="84" width="110" height="60" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
        <text x="69" y="110" fill="#0f3057" font-size="11.5" font-weight="700">User Task</text>
        <text x="69" y="128" fill="#475569" font-size="10">"Brief C-102"</text>
        <line x1="124" y1="114" x2="152" y2="114" stroke="#1e6091" stroke-width="2" marker-end="url(#arrL)"/>

        <rect x="154" y="64" width="146" height="100" rx="10" fill="#0f3057"/>
        <text x="227" y="96" fill="#fff" font-size="12.5" font-weight="700">LangGraph State</text>
        <text x="227" y="116" fill="#cbd5e1" font-size="10">Shared TypedDict</text>
        <text x="227" y="134" fill="#cbd5e1" font-size="10">Conditional Router</text>
        <text x="227" y="152" fill="#34d399" font-size="10">+ Checkpointer HITL</text>

        <line x1="300" y1="88" x2="348" y2="46" stroke="#1e6091" stroke-width="2" marker-end="url(#arrL)"/>
        <line x1="300" y1="114" x2="348" y2="114" stroke="#1e6091" stroke-width="2" marker-end="url(#arrL)"/>
        <line x1="300" y1="140" x2="348" y2="182" stroke="#059669" stroke-width="2" marker-end="url(#arrL)"/>

        <rect x="350" y="16" width="174" height="54" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
        <text x="437" y="40" fill="#1e3a8a" font-size="12" font-weight="700">1. Researcher Node</text>
        <text x="437" y="57" fill="#334155" font-size="10">Fetches campaign facts</text>

        <rect x="350" y="88" width="174" height="54" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
        <text x="437" y="112" fill="#1e3a8a" font-size="12" font-weight="700">2. Analyst Node</text>
        <text x="437" y="129" fill="#334155" font-size="10">Calculates CPM &amp; pacing</text>

        <rect x="350" y="160" width="174" height="54" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
        <text x="437" y="184" fill="#065f46" font-size="12" font-weight="700">3. Writer Node</text>
        <text x="437" y="201" fill="#047857" font-size="10">Formats 2-sentence brief</text>

        <line x1="524" y1="43" x2="564" y2="43" stroke="#d97706" stroke-width="2" marker-end="url(#arrL)"/>
        <rect x="566" y="16" width="160" height="82" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
        <text x="646" y="42" fill="#92400e" font-size="12" font-weight="700">FastMCP Server</text>
        <text x="646" y="61" fill="#78350f" font-size="10">get_ad_inventory_slots()</text>
        <text x="646" y="78" fill="#78350f" font-size="10">Standardized JSON-RPC</text>
      </g>
    </svg>
  `,

  guardrailsLlmops: `
    <svg viewBox="0 0 740 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Production architecture wrapping RAG and Agents in Input/Output Guardrails, MLflow, and RAGAS">
      <defs>
        <marker id="arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e6091"/>
        </marker>
      </defs>
      <g font-family="Inter, sans-serif" text-anchor="middle">
        <rect x="14" y="24" width="130" height="72" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
        <text x="79" y="52" fill="#0f3057" font-size="11.5" font-weight="700">User Prompt</text>
        <text x="79" y="72" fill="#475569" font-size="10">May contain PII</text>
        <line x1="144" y1="60" x2="170" y2="60" stroke="#1e6091" stroke-width="2" marker-end="url(#arrG)"/>

        <rect x="172" y="24" width="160" height="72" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
        <text x="252" y="50" fill="#92400e" font-size="11.5" font-weight="700">Input Guardrails</text>
        <text x="252" y="68" fill="#78350f" font-size="10">Mask Email/SSN PII</text>
        <text x="252" y="83" fill="#78350f" font-size="10">Block Injection</text>
        <line x1="332" y1="60" x2="358" y2="60" stroke="#1e6091" stroke-width="2" marker-end="url(#arrG)"/>

        <rect x="360" y="24" width="160" height="72" rx="8" fill="#0f3057"/>
        <text x="440" y="52" fill="#fff" font-size="11.5" font-weight="700">Bedrock RAG/Agent</text>
        <text x="440" y="72" fill="#cbd5e1" font-size="10">Safe Prompt Only</text>
        <line x1="520" y1="60" x2="546" y2="60" stroke="#1e6091" stroke-width="2" marker-end="url(#arrG)"/>

        <rect x="548" y="24" width="176" height="72" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
        <text x="636" y="50" fill="#065f46" font-size="11.5" font-weight="700">Output Guardrails</text>
        <text x="636" y="68" fill="#047857" font-size="10">Contextual Grounding</text>
        <text x="636" y="83" fill="#047857" font-size="10">Safe Cited Reply</text>

        <line x1="415" y1="96" x2="290" y2="132" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4,3" marker-end="url(#arrG)"/>
        <line x1="465" y1="96" x2="555" y2="132" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4,3" marker-end="url(#arrG)"/>

        <rect x="140" y="134" width="245" height="62" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
        <text x="262" y="159" fill="#1e3a8a" font-size="12" font-weight="700">MLflow Observability</text>
        <text x="262" y="179" fill="#334155" font-size="10.5">latency_ms · total_tokens · prompt version</text>

        <rect x="415" y="134" width="255" height="62" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.6"/>
        <text x="542" y="159" fill="#5b21b6" font-size="12" font-weight="700">RAGAS + Golden Dataset (15 Qs)</text>
        <text x="542" y="179" fill="#4c1d95" font-size="10.5">Faithfulness · Relevance · Precision · Recall</text>
      </g>
    </svg>
  `,

  awsCloudStack: `
    <svg viewBox="0 0 740 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Enterprise AWS GenAI Cloud Stack: IAM, App Runner/ECS, Bedrock, S3 Knowledge Bases, Lambda Action Groups, Secrets Manager, and CloudWatch">
      <defs>
        <marker id="arrA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/>
        </marker>
      </defs>
      <g font-family="Inter, sans-serif" text-anchor="middle">
        <!-- AWS Account Boundary -->
        <rect x="12" y="10" width="716" height="230" rx="14" fill="#fffbf5" stroke="#fdba74" stroke-width="1.8" stroke-dasharray="6,4"/>
        <text x="28" y="30" text-anchor="start" fill="#c2410c" font-size="11" font-weight="700">AWS VPC / PRIVATE ACCOUNT (IAM-SECURED)</text>

        <!-- Compute: App Runner / ECS + ECR -->
        <rect x="28" y="46" width="166" height="84" rx="9" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
        <text x="111" y="72" fill="#1e3a8a" font-size="12" font-weight="700">App Runner / ECS Fargate</text>
        <text x="111" y="90" fill="#334155" font-size="10">FastAPI + Docker (from ECR)</text>
        <text x="111" y="107" fill="#059669" font-size="10" font-weight="600">IAM Task Role (Zero Keys!)</text>

        <line x1="194" y1="88" x2="230" y2="88" stroke="#ea580c" stroke-width="2" marker-end="url(#arrA)"/>

        <!-- Center: Amazon Bedrock Hub -->
        <rect x="232" y="42" width="256" height="94" rx="10" fill="#0f3057"/>
        <text x="360" y="65" fill="#ffffff" font-size="13" font-weight="700">Amazon Bedrock Hub</text>
        <rect x="246" y="76" width="108" height="22" rx="4" fill="#1e6091"/>
        <text x="300" y="91" fill="#fff" font-size="9.8" font-weight="600">Converse + Stream</text>
        <rect x="366" y="76" width="108" height="22" rx="4" fill="#1e6091"/>
        <text x="420" y="91" fill="#fff" font-size="9.8" font-weight="600">Guardrails API</text>
        <rect x="246" y="104" width="108" height="22" rx="4" fill="#ea580c"/>
        <text x="300" y="119" fill="#fff" font-size="9.8" font-weight="600">Knowledge Bases</text>
        <rect x="366" y="104" width="108" height="22" rx="4" fill="#ea580c"/>
        <text x="420" y="119" fill="#fff" font-size="9.8" font-weight="600">Bedrock Agents</text>

        <line x1="488" y1="70" x2="526" y2="70" stroke="#ea580c" stroke-width="2" marker-end="url(#arrA)"/>
        <line x1="488" y1="112" x2="526" y2="112" stroke="#ea580c" stroke-width="2" marker-end="url(#arrA)"/>

        <!-- Right: S3 & Lambda -->
        <rect x="528" y="42" width="184" height="44" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
        <text x="620" y="61" fill="#065f46" font-size="11.5" font-weight="700">Amazon S3 + Vectors</text>
        <text x="620" y="76" fill="#047857" font-size="9.8">Rate Cards · OpenSearch / S3</text>

        <rect x="528" y="94" width="184" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
        <text x="620" y="113" fill="#92400e" font-size="11.5" font-weight="700">AWS Lambda Actions</text>
        <text x="620" y="128" fill="#78350f" font-size="9.8">lookup_campaign · calc_cpm</text>

        <!-- Bottom: Operations & Security -->
        <rect x="28" y="160" width="212" height="62" rx="9" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
        <text x="134" y="185" fill="#5b21b6" font-size="11.5" font-weight="700">AWS Secrets Manager &amp; IAM</text>
        <text x="134" y="204" fill="#4c1d95" font-size="10">Least-Privilege · No .env in Prod</text>

        <rect x="264" y="160" width="212" height="62" rx="9" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
        <text x="370" y="185" fill="#1e3a8a" font-size="11.5" font-weight="700">Amazon CloudWatch</text>
        <text x="370" y="204" fill="#334155" font-size="10">Token Alarms · Throttle &amp; Latency</text>

        <rect x="500" y="160" width="212" height="62" rx="9" fill="#f0fdf4" stroke="#059669" stroke-width="1.5"/>
        <text x="606" y="185" fill="#065f46" font-size="11.5" font-weight="700">Databricks Lakehouse</text>
        <text x="606" y="204" fill="#047857" font-size="10">Unity Catalog · Vector Search · MLflow</text>
      </g>
    </svg>
  `,

  capstoneArch: `
    <svg viewBox="0 0 740 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="End-to-end Capstone Production Architecture with FastAPI, Docker, LangGraph, Bedrock, Vector Search, and MLflow">
      <defs>
        <marker id="arrP" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e6091"/>
        </marker>
      </defs>
      <g font-family="Inter, sans-serif" text-anchor="middle">
        <rect x="14" y="24" width="144" height="72" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
        <text x="86" y="52" fill="#1e3a8a" font-size="12" font-weight="700">User / Client</text>
        <text x="86" y="72" fill="#475569" font-size="10">POST /ask · GET /health</text>
        <line x1="158" y1="60" x2="184" y2="60" stroke="#1e6091" stroke-width="2" marker-end="url(#arrP)"/>

        <rect x="186" y="24" width="160" height="72" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
        <text x="266" y="50" fill="#1e3a8a" font-size="12" font-weight="700">FastAPI + Docker</text>
        <text x="266" y="68" fill="#334155" font-size="10">Pydantic + Input Guardrails</text>
        <text x="266" y="83" fill="#334155" font-size="10">python:3.11-slim</text>
        <line x1="346" y1="60" x2="372" y2="60" stroke="#1e6091" stroke-width="2" marker-end="url(#arrP)"/>

        <rect x="374" y="24" width="168" height="72" rx="8" fill="#0f3057"/>
        <text x="458" y="50" fill="#fff" font-size="12" font-weight="700">LangGraph + MCP</text>
        <text x="458" y="68" fill="#cbd5e1" font-size="10">Multi-Agent Orchestrator</text>
        <text x="458" y="83" fill="#34d399" font-size="10">+ Tool Calling</text>
        <line x1="542" y1="60" x2="568" y2="60" stroke="#1e6091" stroke-width="2" marker-end="url(#arrP)"/>

        <rect x="570" y="24" width="154" height="72" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
        <text x="647" y="50" fill="#065f46" font-size="12" font-weight="700">AWS Bedrock</text>
        <text x="647" y="68" fill="#047857" font-size="10">Claude / Nova LLM</text>
        <text x="647" y="83" fill="#047857" font-size="10">+ Bedrock Guardrails</text>

        <line x1="425" y1="96" x2="290" y2="138" stroke="#1e6091" stroke-width="1.8" marker-end="url(#arrP)"/>
        <line x1="490" y1="96" x2="555" y2="138" stroke="#1e6091" stroke-width="1.8" marker-end="url(#arrP)"/>

        <rect x="130" y="140" width="250" height="62" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
        <text x="255" y="165" fill="#92400e" font-size="12" font-weight="700">Databricks Vector Search / FAISS</text>
        <text x="255" y="185" fill="#78350f" font-size="10.5">PDF Chunks · Titan V2 · Citations</text>

        <rect x="420" y="140" width="250" height="62" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
        <text x="545" y="165" fill="#065f46" font-size="12" font-weight="700">MLflow + RAGAS + Pytest</text>
        <text x="545" y="185" fill="#047857" font-size="10.5">3/3 Automated API &amp; Eval Checks</text>
      </g>
    </svg>
  `,
};
