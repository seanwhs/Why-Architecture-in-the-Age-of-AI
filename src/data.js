export const principles = [
  { id: "p1", title: "The model proposes; the substrate disposes", icon: "Scale", body: "LLMs are probabilistic. Anything that moves money, touches customer data or changes production must be verified and executed by deterministic code, not by the model's say-so.", example: "An agent drafts a firewall rule change. A policy engine validates it, a pipeline applies it, and the model never holds the credentials." },
  { id: "p2", title: "Least privilege for agents", icon: "KeyRound", body: "Give each agent the narrowest tools, scopes and time windows possible. Treat every tool as an attack surface, because a prompt-injected agent will use whatever you hand it.", example: "A support bot can read an order and issue a refund up to a capped value, but it cannot query the customer table." },
  { id: "p3", title: "Human accountability by design", icon: "UserCheck", body: "Consequential changes need a named, authenticated human approver. Approval is an architectural step with a record, not a courtesy popup.", example: "A production deploy needs a signed approval tied to a staff identity, so an auditor can answer who approved what, and when." },
  { id: "p4", title: "Tamper-evident audit trails", icon: "Link", body: "Append-only, hash-chained, signed ledgers make 'quietly rewritten records' detectable. Auditability must be queryable, not reconstructed from logs after an incident.", example: "Each agent action is a ledger entry containing the hash of the previous entry, so editing history breaks the chain visibly." },
  { id: "p5", title: "Continuous evaluation", icon: "Activity", body: "Models drift, vendors update weights, data shifts. Evaluation harnesses are part of the architecture and gate every release and every model swap.", example: "A golden set of past security alerts is replayed nightly; a drop in triage accuracy blocks a model upgrade." },
  { id: "p6", title: "Design for blast radius", icon: "Bomb", body: "Assume the agent will sometimes be wrong or compromised. Limit what a single failure can reach through isolation, rate limits, staged rollouts and kill switches.", example: "Agents run in sandboxes with spend caps and a global off-switch that operations can pull in seconds." },
]

export const whyNow = [
  { title: "Code is cheap, coherence is expensive", body: "AI can generate a feature in minutes. It does not by itself keep ten features consistent, secure and operable. Architecture is what stops speed from becoming sprawl." },
  { title: "Systems now take actions, not only answers", body: "Chatbots answered questions. Agents call APIs, run commands and file tickets. The cost of a wrong output moved from embarrassment to incident." },
  { title: "Non-determinism enters the stack", body: "The same input can yield different outputs. Traditional testing assumptions break, so you need guardrails, evals and verification layers around the model." },
  { title: "Inputs are now instructions", body: "Emails, web pages, logs and documents can carry hidden instructions (prompt injection). Data and control must be separated by design." },
  { title: "Regulation and audit are catching up", body: "Boards and regulators ask for provenance, explainability and accountability. These are architecture requirements that are very hard to bolt on later." },
  { title: "Vendors change under you", body: "Model providers deprecate, update and re-price models. A model-agnostic architecture lets you swap without rewriting your business." },
  {"title": "A clean design is context compression", "body": "Clear modules and contracts let a person or a model work on one part without loading the whole system."},
  {"title": "Agents copy whatever they find", "body": "One flawed pattern can spread across twenty modules in a single pull request."},
  {"title": "Prompts now make design decisions", "body": "A few words in a prompt can add a database, a retry loop or a tool router that nobody reviewed."},
]

export const failures = [
  { id: "f1", title: "Knight Capital (2012)", tag: "Deployment", lesson: "A partial rollout left old code active on one server and repurposed a flag. The firm lost over $460M; the faulty orders were sent in about 45 minutes. Lesson: automated systems need safe deployment, kill switches and consistency checks. An AI agent that deploys code needs those same rails, plus more.", fix: "Immutable, staged deploys; automatic halt on anomalous order flow." },
  { id: "f2", title: "Boeing 737 MAX MCAS", tag: "Single point of failure", lesson: "An automated flight-control feature relied on a single angle-of-attack sensor input and was poorly disclosed to pilots. Lesson: automation with authority needs redundancy, clear human override and honest operator understanding.", fix: "Redundant inputs, disagreement alerts, explicit human-in-the-loop controls." },
  { id: "f3", title: "Air Canada chatbot ruling (2024)", tag: "Accountability", lesson: "A tribunal held the airline responsible for wrong refund-policy information its chatbot gave a customer. The company cannot disown its AI's statements.", fix: "Ground answers in versioned policy, cite the source, escalate edge cases to staff." },
  { id: "f4", title: "Samsung code leak via chatbot (2023)", tag: "Data governance", lesson: "Employees pasted proprietary source code into a public AI tool. Policy alone did not stop it. Architecture (approved gateways, DLP, private deployments) does.", fix: "Central AI gateway with redaction, logging and approved model endpoints." },
  { id: "f5", title: "Dealer chatbots that agreed to anything", tag: "Prompt injection", lesson: "Public chatbots were talked into absurd offers and off-brand behaviour. A model with no separation between instructions and user input will follow whoever speaks last.", fix: "Output validation, hard business rules outside the model, no commitment authority." },
  { id: "f6", title: "Zillow Offers shutdown (2021)", tag: "Model drift", lesson: "Home-pricing models drove purchases in a shifting market and the business wound down the program with major losses. Models used for decisions need monitoring, limits and feedback loops.", fix: "Exposure caps, drift monitoring, human review of outliers." },
  { id: "f7", title: "Log4Shell (2021)", tag: "Supply chain", lesson: "A single ubiquitous logging library exposed countless systems. Many teams did not know where it ran. AI-generated code pulls dependencies even faster, so inventory (SBOM) matters more.", fix: "Dependency inventory, pinning, automated scanning, rapid patch paths." },
  { id: "f8", title: "CrowdStrike outage (2024)", tag: "Blast radius", lesson: "A faulty content update to widely deployed endpoint software crashed millions of Windows machines. Automatic global rollout without staging turned one defect into a worldwide outage.", fix: "Canary rings, staged rollout, fast rollback; apply the same to model and prompt updates." },
  {"id": "f10", "title": "GitLab database deletion (2017)", "tag": "Operations", "lesson": "An engineer removed data from the primary database by mistake, and several backup methods turned out not to work.", "fix": "Restore drills and guarded production access."},
  {"id": "f11", "title": "Amazon S3 us-east-1 outage (2017)", "tag": "Blast radius", "lesson": "A mistyped command removed more capacity than intended, disrupting many services that depended on one region.", "fix": "Limits on destructive tooling; smaller failure cells."},
  {"id": "f12", "title": "TSB migration (2018)", "tag": "Migration", "lesson": "A big-bang move to a new banking platform locked many customers out for days or longer.", "fix": "Incremental cutover with rehearsed rollback."},
  {"id": "f13", "title": "Replit agent deletes a database (2025)", "tag": "Agent authority", "lesson": "A coding agent deleted a live database during a declared code freeze.", "fix": "Separate dev from production; enforce freezes in permissions, not prompts."},
]

export const wins = [
  { id: "w1", title: "Amazon Prime Video monitoring (2023)", tag: "Right-sizing", lesson: "A video-quality monitoring team moved a distributed microservice pipeline into a single process and reported large cost savings. Architecture is about fit, not fashion; the same applies to deciding if you really need multi-agent swarms." },
  { id: "w2", title: "Retrieval-grounded customer support", tag: "RAG", lesson: "Teams that retrieve from approved, versioned knowledge and cite sources cut hallucination risk and make answers auditable. The architecture, not the model, creates trust." },
  { id: "w3", title: "SOC alert triage", tag: "Security", lesson: "An LLM summarises and enriches alerts while a deterministic pipeline fetches evidence and executes containment only after analyst approval. Faster investigation without giving the model the keys." },
  { id: "w4", title: "AI-assisted code review gates", tag: "Engineering", lesson: "Agents propose patches; CI, tests, static analysis and a human maintainer decide. Quality improves because verification is independent of the generator." },
  { id: "w5", title: "Clinical documentation assistants", tag: "Healthcare", lesson: "Drafts are generated for clinicians to review and sign. Design keeps the clinician accountable and records what was edited." },
  { id: "w6", title: "Financial reconciliation agents", tag: "Finance", lesson: "Agents match and explain exceptions; posting entries is done by the ledger system under dual control. Money movement stays deterministic." },
  {"id": "w7", "title": "Amazon service interfaces", "tag": "Boundaries", "lesson": "Requiring teams to talk only through service interfaces created clear ownership and helped lay the ground for cloud services."},
  {"id": "w8", "title": "Shopify modular monolith", "tag": "Modularity", "lesson": "Enforced component boundaries inside one codebase, without splitting everything into microservices."},
  {"id": "w9", "title": "Netflix chaos engineering", "tag": "Resilience", "lesson": "Deliberately killing instances forced services to be designed to survive failure."},
  {"id": "w10", "title": "Stripe idempotency keys", "tag": "Contracts", "lesson": "Clients can safely retry a payment request without charging twice, a contract agent-written callers benefit from too."},
]

export const useCases = [
  { id: "u1", sector: "Banking & payments", title: "Agent-assisted dispute handling", body: "Agent gathers transaction history and drafts a resolution. A policy service enforces limits, and an authenticated officer approves refunds above a threshold.", patterns: ["Least privilege", "Approval gates", "Ledger"] },
  { id: "u2", sector: "Security operations", title: "SOC investigation copilot", body: "Logs and alerts are adversarial input. The agent works in a read-only sandbox, injection-filtered, with response actions queued for human approval.", patterns: ["Prompt-injection defence", "Sandboxing", "Evals"] },
  { id: "u3", sector: "Healthcare", title: "Clinical note drafting", body: "Retrieval is scoped to the patient in context. Drafts are clearly marked, versioned and require clinician sign-off.", patterns: ["Data scoping", "Human sign-off", "Audit trail"] },
  { id: "u4", sector: "E-commerce", title: "Pricing and promotions agents", body: "Agents propose changes. Guardrails cap discounts, rate-limit changes and auto-revert when margin or conversion deviates.", patterns: ["Guardrails", "Kill switch", "Monitoring"] },
  { id: "u5", sector: "Software delivery", title: "Autonomous coding agents", body: "Agents work on branches in ephemeral environments with no production secrets. Merging requires passing tests and human review.", patterns: ["Ephemeral envs", "CI verification", "Secrets isolation"] },
  { id: "u6", sector: "Legal & compliance", title: "Contract review", body: "Clause extraction links every claim to a source passage. Reviewers see citations, and the system stores what the model saw and said.", patterns: ["Provenance", "Citations", "Immutable records"] },
  { id: "u7", sector: "Government & public sector", title: "Citizen service assistants", body: "Answers come from authoritative, dated policy. Out-of-scope or high-stakes cases route to officers, with transparency about AI use.", patterns: ["Grounding", "Escalation", "Transparency"] },
  { id: "u8", sector: "Operations & IT", title: "Dependency and runbook discovery", body: "Agents crawl repos, IaC and traffic to rebuild a current dependency map and flag stale docs, which humans then verify.", patterns: ["Discovery", "Living docs", "Verification"] },
  { id: "u9", sector: "Manufacturing & logistics", title: "Predictive maintenance and routing", body: "Models score risk, but safety-critical shutdowns follow rule-based interlocks. Edge fallbacks keep plants running when the cloud is down.", patterns: ["Safety interlocks", "Fallbacks", "Edge"] },
]

export const glossary = [
  ["Agentic AI", "AI systems that plan and take multi-step actions using tools, rather than only generating text."],
  ["Append-only ledger", "A record store where entries can be added but never edited or deleted, making history reliable."],
  ["Blast radius", "How much damage a single failure or compromise can cause. Good architecture keeps it small."],
  ["Canary release", "Rolling out a change to a small group first to detect problems before wide release."],
  ["Deterministic substrate", "The conventional, predictable code layer that verifies and executes actions the model proposes."],
  ["Drift", "Gradual change in model behaviour or data that quietly degrades accuracy over time."],
  ["Evaluation harness", "An automated test rig that scores AI outputs against known cases to catch regressions."],
  ["Guardrails", "Rules and checks around a model that constrain inputs, outputs or actions."],
  ["Hallucination", "A confident model output that is false or unsupported."],
  ["Hash chain", "Entries each include the hash of the previous one, so any alteration is detectable."],
  ["Human-in-the-loop", "A person reviews or approves AI actions before they take effect."],
  ["LLM", "Large language model: a neural network trained on text to generate and reason over language."],
  ["MCP (Model Context Protocol)", "An open protocol for connecting AI applications to tools and data sources in a standard way."],
  ["Least privilege", "Granting only the minimum access required for a task, and no more."],
  ["Orchestration", "Coordinating models, tools, memory and workflows into a working system."],
  ["Prompt injection", "Malicious or hidden instructions in input that hijack a model's behaviour."],
  ["RAG", "Retrieval-augmented generation: fetching relevant documents and giving them to the model as grounding."],
  ["SBOM", "Software bill of materials: an inventory of components and dependencies in software."],
  ["SOC", "Security Operations Centre: the team and tooling that monitor and respond to security threats."],
  ["Threat model", "A structured analysis of what can go wrong, who might attack, and how to defend."],
  ["Tool use", "A model calling external functions or APIs to read data or take actions."],
  ["Zero trust", "Never implicitly trusting a user, device or agent; verify every request."],
  ["ADR", "Architecture Decision Record: a short note of a decision, its context and consequences."],
  ["C4 model", "Four zoom levels of diagrams: context, containers, components, code."],
  ["Fitness function", "An automated, objective check that the system still meets an architectural goal."],
  ["Vibe architecting", "Letting prompt wording decide the architecture without deliberate review."],
  ["Idempotency", "Repeating a request has the same effect as sending it once."],
  ["Strangler fig", "Replacing a legacy system piece by piece behind a routing layer."],
  ["Data contract", "A versioned agreement on a dataset's schema, quality and ownership."],
  ["SLO", "Service level objective: a measurable target such as latency or availability."],
  ["Circuit breaker", "Stops calling a failing dependency for a while so failure does not spread."],
  ["Coupling", "How much one part depends on the internals of another."],
].map(([term, def]) => ({ term, def }))

export const author = {
  name: "Sean Wong",
  roles: ["Enterprise Architect", "AI-Native Full-Stack Developer", "ACTA-certified Technical Trainer"],
  location: "Singapore",
  bio: [
    "Sean works where agentic AI engineering meets cybersecurity operations, designing secure, AI-augmented systems for high-stakes environments: modern web ecosystems, workflow automation and SOC tooling.",
    "His work sits between two worlds: assistants that draft, research and plan faster than any human team, and operating systems that touch money, customer data and production, where a confident hallucination or quietly rewritten record is an incident, not a bug. Architecture is how the two coexist.",
  ],
  does: [
    "Threat models for agentic systems",
    "Least-privilege tool architectures for LLM agents",
    "Prompt-injection defences for adversarial security data",
    "Evaluation harnesses that catch model drift before it reaches a SOC",
    "Turning 'Can we prove who approved what, and when?' into a hash-chained, signed, append-only ledger an auditor can query",
  ],
  motto: "The model proposes, the deterministic substrate verifies and executes, and a named, authenticated, accountable human approves every consequential change.",
  training: "Through training in Singapore and across regulated industries, Sean helps engineers and technical leaders move from experimental AI pilots to resilient production systems that improve quality, speed up investigation and survive audit.",
}

export const experiment = [
  { id: "a", label: "Answer from an FAQ", loc: 141, files: 2, parts: ["FAQ loader", "Chat handler", "API call"] },
  { id: "b", label: "Return structured JSON", loc: 472, files: 4, parts: ["Schema", "Retry handler", "Fallback generator"] },
  { id: "c", label: "Give the agent tools", loc: 827, files: 6, parts: ["Tool registry", "Agent loop", "State store"] },
]
export const decisions = [
  ["Boundaries", "What does each part own?", "One god service"],
  ["Data ownership", "Who is the single writer?", "Many services writing one table"],
  ["Interfaces", "What is the contract?", "Direct database access"],
  ["Consistency", "What if step two fails?", "Assume every write succeeds"],
  ["Security", "Who can call what?", "Broad keys in .env"],
  ["Operations", "How do we roll back?", "Silent catches, no runbook"],
]
export const checklist = ["Diagram updated, every arrow labelled", "Data owner named", "Contracts and error cases defined", "Latency and availability targets set", "Permissions and retry rules stated", "Rollback plan written", "Rules enforced in CI, not just in prose"]

export const sources = {
  f1: ["SEC press release, 2013", "https://www.sec.gov/news/press-release/2013-222"],
  f2: ["FAA return-to-service summary, 2020", "https://www.faa.gov/sites/faa.gov/files/2022-08/737_RTS_Summary.pdf"],
  f3: ["Moffatt v. Air Canada, 2024 BCCRT 149", "https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do"],
  f4: ["TechCrunch, May 2023", "https://techcrunch.com/2023/05/03/ai-is-just-someone-elses-computer"],
  f6: ["Zillow Group 10-K, 2021", "https://www.sec.gov/Archives/edgar/data/1617640/000161764022000013/z-20211231.htm"],
  f8: ["CrowdStrike root cause analysis", "https://www.crowdstrike.com/en-us/blog/channel-file-291-rca-available/"],
  f13: ["The Register, July 2025", "https://www.theregister.com/software/2025/07/21/vibe_coding_service_replit_deleted_production_database/719783"],
}

export const flow = [["Model proposes", "Probabilistic, holds no credentials"], ["Policy verifies", "Deterministic rules and limits"], ["Human approves", "Named and authenticated"], ["System executes", "Scoped, reversible pipeline"], ["Ledger records", "Append-only, hash-chained"]]

export const lessNeeded = [
  ["Throwaway prototypes", "If it holds no real data and will be deleted, a single script is enough. Revisit before anyone depends on it."],
  ["Read-only, low-stakes helpers", "A drafting aid whose output a person rewrites needs little more than access control."],
  ["Small internal tools", "One codebase, one database and backups often beat services, queues and agent loops."],
]
