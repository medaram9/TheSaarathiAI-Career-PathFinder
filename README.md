# TheSaarathiAI Career Pathfinder

Six free tracks into a tech career, by TheSaarathiAI. Every module is in order, with its hours counted.

**[Open the site](https://medaram9.github.io/TheSaarathiAI-Career-PathFinder/)**

| Track | Hours | Modules | Who it is for |
|---|---:|---:|---|
| [Forward deployed engineer](https://medaram9.github.io/TheSaarathiAI-Career-PathFinder/FDE-Pathfinder-By_TheSaarathiai-Preview.html) | 203 | 16 | For people who like talking to customers as much as writing code. |
| [Network engineer](https://medaram9.github.io/TheSaarathiAI-Career-PathFinder/Network-Pathfinder-By_TheSaarathiai-Preview.html) | 66 | 14 | For people who want to know why the packet never arrived. |
| [DevOps engineer](https://medaram9.github.io/TheSaarathiAI-Career-PathFinder/DevOps-Pathfinder-By_TheSaarathiai-Preview.html) | 35 | 10 | For people who would rather automate a job than do it twice. |
| [Full stack Python](https://medaram9.github.io/TheSaarathiAI-Career-PathFinder/Python-Pathfinder-By_TheSaarathiai-Preview.html) | 21 | 8 | For people starting from zero who want one language they know well. |
| [Data engineer](https://medaram9.github.io/TheSaarathiAI-Career-PathFinder/DataEngineer-Pathfinder-By_TheSaarathiai-Preview.html) | 82 | 12 | For people who like SQL and wonder where the tables come from. |
| [Machine learning engineer](https://medaram9.github.io/TheSaarathiAI-Career-PathFinder/MLEngineer-Pathfinder-By_TheSaarathiai-Preview.html) | 91 | 12 | For people who can write Python and want to train, ship and run models for a living. |

## Edit the site

There is nothing to install and no build step. Serve the folder with `python -m http.server` and open `index.html`.

| File | What it does |
|---|---|
| `index.html` | Homepage and planner |
| `*-Pathfinder-*.html` | One page for each track. All the content lives here |
| `css/` | The styles, one file per concern. `css/README.md` says which file to change |
| `js/` | The script, one file per feature. `js/README.md` says which file to change |
| `site.js` | Loads last and starts each feature in order |
| `check.js` | Checks the writing rules, the hours, and that every page loads the same files |
| `CLAUDE.md` | How to change the site, for people and for Claude Code |
| `docs/DESIGN-PROMPT.md` | The design rules. Read this before you change how anything looks |
| `docs/FEATURES.md` | Every feature: where it lives, what it saves, what happens without the script |
| `docs/DECISIONS.md` | Every design and content choice, with its reason |

### How it is built

- **Content is HTML.** Every module, link and hour count is in the page itself. If the script fails, every page still works as one long page.
- **The script adds the app.** On a track page it builds a three pane app screen: modules on the left, one view in the center, progress on the right. It also adds the planner, saved ticks, the skill check, project plans, the timeline, the study timer and Settings.
- **One file per feature.** Each is a class or a function. A track page builds one `Track`, which holds the saved ticks and the tally. It gives that `Track` to the features that need it. They signal changes with events on the page, so no feature reaches into another.
- **Everything saved stays in the browser**, in `localStorage` under `pathfinder.*`. Nothing is sent anywhere. `docs/FEATURES.md` lists every key.
- **Styles load in a fixed order**, from tokens to the top bar. The order is the cascade, so `check.js` keeps it the same on every page.

To add a module or change its hours, follow the steps in `CLAUDE.md`. Then run `node check.js`, which tells you if any number doesn't match.

## Contribute

- [Report a dead link](https://github.com/medaram9/TheSaarathiAI-Career-PathFinder/issues/new?template=dead-link.yml)
- [Suggest a better free course](https://github.com/medaram9/TheSaarathiAI-Career-PathFinder/issues/new?template=better-course.yml)
- [Send a pull request](CONTRIBUTING.md): the steps and what gets accepted

## Forward deployed engineer, in full

You need depth in the technical work and range with people. Most candidates only bring one half. The site has the same detail for the other four tracks.

### Foundation

<details>
<summary><strong>Python fundamentals</strong> (5 hours)</summary>

- [ ] Can you write functions and classes, and use OOP principles in Python?
- [ ] Can you handle exceptions, file I/O and structured JSON logging?
- [ ] Can you use virtual environments and manage dependencies with pip and Poetry?
- [ ] Can you write async functions, and know when to use them instead of synchronous code?

- [Automate the Boring Stuff with Python](https://automatetheboringstuff.com), 8 hours
- [AI Python for Beginners (DeepLearning.AI: Andrew Ng)](https://deeplearning.ai/short-courses/ai-python-for-beginners/), 3 hours

</details>

<details>
<summary><strong>FastAPI: REST APIs and auth</strong> (3 hours)</summary>

- [ ] Can you build a REST API with full CRUD endpoints in FastAPI?
- [ ] Can you add JWT authentication and role-based authorization?
- [ ] Can you validate requests with Pydantic models?
- [ ] Can you auto-generate API documentation with OpenAPI and Swagger UI?

- [FastAPI official tutorial: complete, with runnable examples](https://fastapi.tiangolo.com/tutorial/), 2 hours
- [FastAPI Security and Auth (official docs section)](https://fastapi.tiangolo.com/tutorial/security/), 1 hour
- [FastAPI Crash Course: Traversy Media (Jan 2026)](https://www.youtube.com/watch?v=8TMQcRcBnW8), 1 hour
- [FastAPI Course for Beginners: freeCodeCamp (Feb 2026)](https://www.youtube.com/watch?v=tLKKmouUams), 1 hour

</details>

<details>
<summary><strong>Database management: PostgreSQL and SQL</strong> (5 hours)</summary>

- [ ] Can you write SELECT, JOIN, GROUP BY and subqueries from memory?
- [ ] Can you create indexes and explain why they matter for query performance?
- [ ] Can you design a normalized table schema from a business requirement?
- [ ] Can you connect PostgreSQL to a Python app with SQLAlchemy or psycopg2?
- [ ] Can you use pgAdmin to inspect and manage a live database?

- [PostgreSQL Official Tutorial (complete, free docs)](https://www.postgresql.org/docs/current/tutorial.html), 4 hours
- [SQLZoo: interactive SQL exercises (browser-based)](https://sqlzoo.net/wiki/SQL_Tutorial), 4 hours
- [Neon PostgreSQL Tutorial: SELECT, JOIN, Index deep dive](https://neon.com/postgresql/tutorial), 3 hours
- [Mode SQL Tutorial (analytics queries)](https://mode.com/sql-tutorial/), 3 hours
- [W3Schools PostgreSQL (quick reference)](https://www.w3schools.com/postgresql/), 2 hours
- [Learn PostgreSQL Full Course: freeCodeCamp + Amigoscode](https://www.youtube.com/watch?v=qw--VYLpxG4), 4 hours
- [PostgreSQL Tutorial for Beginners: freeCodeCamp](https://www.youtube.com/watch?v=SpfIwlAYaKk), 2 hours

</details>

<details>
<summary><strong>Linux, Git and Bash</strong> (12 hours)</summary>

- [ ] Can you navigate the Linux filesystem, manage permissions and write Bash scripts?
- [ ] Can you use systemd and cron, and manage processes with ps, kill and top?
- [ ] Can you use Git branching, merging, rebasing and squashing confidently?

- [Linux Journey](https://labex.io/linuxjourney), 5 hours
- [OverTheWire: Bandit, gamified Linux learning](https://overthewire.org/wargames/bandit/), 3 hours
- [Introduction to GitHub (GitHub Skills)](https://github.com/skills/introduction-to-github), 4 hours

</details>

### AI core

<details>
<summary><strong>AI building blocks: LLMs, RAG and failure modes</strong> (16 hours)</summary>

- [ ] Can you explain tokens, context windows and attention at a whiteboard?
- [ ] Can you build a complete RAG pipeline from ingestion to grounded response with source citations?
- [ ] Can you diagnose and fix hallucinations, retrieval failures and context poisoning?
- [ ] Can you generate reliable structured JSON outputs from an LLM with Pydantic?

- [ChatGPT Prompt Engineering for Developers (DeepLearning.AI + OpenAI)](https://deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/), 2 hours
- [Building Systems with the ChatGPT API (DeepLearning.AI)](https://deeplearning.ai/short-courses/building-systems-with-chatgpt/), 2 hours
- [Retrieval and RAG (LangChain docs)](https://docs.langchain.com/oss/python/langchain/retrieval), 3 hours
- [Building and Evaluating Advanced RAG (DeepLearning.AI)](https://deeplearning.ai/short-courses/building-evaluating-advanced-rag/), 2 hours
- [Knowledge Graphs for RAG: Neo4j (DeepLearning.AI)](https://deeplearning.ai/short-courses/knowledge-graphs-rag/), 2 hours
- [Pinecone Learning Center: vector DB fundamentals](https://docs.pinecone.io/guides/get-started/overview), 3 hours
- [Anthropic Cookbook: failure modes and debugging patterns](https://github.com/anthropics/anthropic-cookbook), 3 hours

</details>

<details>
<summary><strong>Agent development: LangGraph, HITL and multi-agent systems</strong> (25 hours)</summary>

- [ ] Can you build a LangGraph state machine with conditional routing and cycles?
- [ ] Can you add persistent memory across sessions with LangMem?
- [ ] Can you implement a HITL checkpoint that pauses execution for human approval?
- [ ] Can you connect an agent to two or more real external APIs as tools, not mocks?
- [ ] Can you build a multi-agent system where specialized sub-agents hand off tasks?

- [Introduction to LangChain: Python (LangChain Academy, official)](https://academy.langchain.com/courses/foundation-introduction-to-langchain-python), 5 hours
- [LangGraph Essentials: Python (LangChain Academy, official)](https://academy.langchain.com/courses/langgraph-essentials-python), 5 hours
- [Deep Agents with LangGraph (LangChain Academy, official)](https://academy.langchain.com/courses/deep-agents-with-langgraph), 4 hours
- [AI Agents in LangGraph (DeepLearning.AI + LangChain)](https://deeplearning.ai/short-courses/ai-agents-in-langgraph/), 3 hours
- [Multi AI Agent Systems with crewAI (DeepLearning.AI)](https://deeplearning.ai/short-courses/multi-ai-agent-systems-with-crewai/), 2 hours
- [Agentic AI with LangChain and LangGraph (IBM on Coursera, free audit)](https://coursera.org/learn/agentic-ai-with-langchain-and-langgraph), 10 hours

</details>

<details>
<summary><strong>Evaluation and observability</strong> (10 hours)</summary>

- [ ] Can you set up LangSmith tracing and read a full trace to find the failure?
- [ ] Can you build an automated eval pipeline with accuracy and groundedness scores?
- [ ] Can you monitor latency and cost per request in a production dashboard?
- [ ] Can you detect and fix a prompt regression after a provider model update?

- [Agent observability and evals with LangSmith (LangChain Academy)](https://academy.langchain.com/courses/intro-to-langsmith), 3 hours
- [Evaluating and Debugging with Weights & Biases (DeepLearning.AI)](https://deeplearning.ai/short-courses/evaluating-debugging-generative-ai/), 2 hours
- [Generative AI evaluation labs (Google Cloud)](https://cloud.google.com/blog/topics/developers-practitioners/master-generative-ai-evaluation-from-single-prompts-to-complex-agents), 5 hours

</details>

### Infrastructure

<details>
<summary><strong>Docker: Containerization</strong> (6 hours)</summary>

- [ ] Can you write a multi-stage Dockerfile that produces a lean production image?
- [ ] Can you use Docker Compose to run a multi-container application locally?
- [ ] Can you debug a failed container build (inspect, logs, exec)?

- [Docker for developers, stage 1 (Play with Docker)](https://training.play-with-docker.com/dev-stage1), 4 hours
- [Docker Full Course: freeCodeCamp (Eissa, DolfinED, June 2026)](https://www.freecodecamp.org/news/docker-full-course/), 7 hours

</details>

<details>
<summary><strong>Cloud fundamentals: GCP, AWS and Azure</strong> (20 hours)</summary>

- [ ] Can you create a VPC with subnets, security groups and a load balancer?
- [ ] Can you set up IAM roles with least-privilege policies?
- [ ] Can you deploy compute, storage and a container service on any major cloud?
- [ ] Can you read a cloud bill and identify which services are driving cost?

- [GCP Associate Cloud Engineer learning path (Google Skills)](https://cloudskillsboost.google/paths/11), 20 hours
- [Claude with Google Cloud Vertex AI (Anthropic official)](https://anthropic.skilljar.com/claude-with-google-vertex), 3 hours
- [AWS Cloud Practitioner Essentials (Skill Builder)](https://skillbuilder.aws/learn/94T2BEN85A/aws-cloud-practitioner-essentials/8D79F3AVR7), 15 hours
- [Microsoft Learn: AZ-900 Azure Fundamentals path](https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/), 3 hours

</details>

<details>
<summary><strong>Kubernetes and infrastructure as code</strong> (18 hours)</summary>

- [ ] Can you deploy a Pod, Deployment, Service and Ingress from scratch with kubectl?
- [ ] Can you debug a failing pod with kubectl logs, describe, exec and events?
- [ ] Can you write Terraform to provision a full cloud environment from scratch?
- [ ] Can you set up a GitHub Actions pipeline for terraform plan and apply?

- [Killercoda: browser-based Kubernetes scenarios (no install)](https://killercoda.com/kubernetes), 5 hours
- [Kubernetes.io: official interactive tutorials](https://kubernetes.io/docs/tutorials/), 5 hours
- [Docker & Kubernetes Fundamentals: freeCodeCamp (Guy Barrette, hands-on)](https://www.youtube.com/watch?v=kTp5xUtcalw), 6 hours
- [HashiCorp Developer: official Terraform tutorials](https://developer.hashicorp.com/terraform/tutorials), 2.5 hours
- [Hello GitHub Actions (GitHub Skills)](https://github.com/skills/hello-github-actions), 2 hours
- [Terraform Full Course: freeCodeCamp](https://www.youtube.com/watch?v=SLB_c_ayRMo), 2.5 hours

</details>

### Production

<details>
<summary><strong>AI platforms: GCP Vertex AI and Cloud Run</strong> (17 hours)</summary>

- [ ] Can you deploy an agent to Google Cloud Run with auto-scaling from 0 instances?
- [ ] Can you use Google ADK to build and deploy a production agent?
- [ ] Can you select the right model from Vertex AI Model Garden for a given latency and cost trade-off?
- [ ] Can you estimate monthly cost for a RAG and agent deployment at 1,000 and 10,000 daily users?

- [Production-Ready AI with GCP: complete free learning path (Google)](https://cloud.google.com/blog/topics/developers-practitioners/production-ready-ai-with-google-cloud-learning-path), 10 hours
- [Google Agent Development Kit (ADK): official docs and quickstart](https://google.github.io/adk-docs/), 4 hours
- [Claude with Google Cloud Vertex AI (Anthropic official)](https://anthropic.skilljar.com/claude-with-google-vertex), 3 hours

</details>

<details>
<summary><strong>Microsoft Foundry: Microsoft stack FDE roles</strong> (10 hours)</summary>

- [ ] Can you navigate the Microsoft Foundry portal and create a project?
- [ ] Can you deploy a model from Foundry's model catalog to an endpoint?
- [ ] Can you build an agent using Foundry Agent Service with custom tools?
- [ ] Can you connect an agent to enterprise data with Foundry IQ (RAG)?
- [ ] Do you understand how Foundry handles RBAC and enterprise security with Entra ID?
- [ ] Can you explain the trade-offs between Microsoft Foundry and Vertex AI for a customer?

- [Microsoft Foundry official documentation](https://learn.microsoft.com/en-us/azure/foundry/), 3 hours
- [Develop generative AI apps on Microsoft Foundry (MS Learn, free path)](https://learn.microsoft.com/en-us/training/paths/develop-generative-ai-apps/), 4 hours
- [Develop AI Agents on Azure: Foundry Agent Service (MS Learn, free path)](https://learn.microsoft.com/en-us/training/paths/develop-ai-agents-azure/), 4 hours
- [AI Agent Fundamentals with Azure AI Foundry (Microsoft on Coursera, free audit)](https://www.coursera.org/learn/microsoft-ai-agent-fundamentals), 4 hours
- [Inside Microsoft Foundry (Microsoft Developer)](https://www.youtube.com/playlist?list=PLlrxD0HtieHj61bBwrAqd5yHvwjB8s_oz), 1 hour

</details>

<details>
<summary><strong>MCP, A2A and enterprise integration</strong> (9 hours)</summary>

- [ ] Can you build an MCP server that exposes a database without leaking credentials?
- [ ] Can you implement the A2A protocol so two specialized agents communicate and hand off work?
- [ ] Can you handle enterprise OAuth 2.0 and SAML SSO in a customer integration?
- [ ] Can you set up RBAC for a multi-tenant agent deployment?

- [MCP official documentation + quickstart (Anthropic)](https://modelcontextprotocol.io/introduction), 3 hours
- [A2A: Agent2Agent Protocol (DeepLearning.AI + Google + IBM)](https://deeplearning.ai/short-courses/a2a-the-agent2agent-protocol/), 2 hours
- [MCP Toolbox for Databases: Python quickstart](https://mcp-toolbox.dev/documentation/getting-started/local_quickstart/), 3 hours
- [OAuth 2.0 official guide and spec](https://oauth.net/2/), 15 minutes
- [OAuth in five minutes: OktaDev](https://www.youtube.com/watch?v=KT8ybowdyr0), 15 minutes

</details>

<details>
<summary><strong>AI cost management: FinOps for LLM deployments</strong> (8 hours)</summary>

- [ ] Can you estimate monthly cost for a RAG and agent system at 1,000 and 10,000 daily users?
- [ ] Can you implement model routing: expensive model for complex tasks, cheap model for simple tasks?
- [ ] Do you understand the cost difference between synchronous and batch API calls (up to 50% saving)?
- [ ] Can you use prompt caching and compression to cut token spend, and measure the saving?
- [ ] Can you set up budget alerts and anomaly detection for LLM spend on GCP or AWS?
- [ ] Can you explain to a customer's CTO why their AI bill was three times the forecast?
- [ ] Do you know the 10-20-70 rule: 10% algorithms, 20% technology and data, 70% people and process?

- [FinOps for generative AI (AWS Skill Builder)](https://skillbuilder.aws/learn/734D31EWVY/aws-flash--cloud-financial-management-finops-for-genai/HK3JYVTZCB), 1 hour
- [FinOps fundamentals and strategies, part 1 (AWS Skill Builder)](https://skillbuilder.aws/learn/YZYAV9M2UB/cloud-financial-management-finops-fundamentals--strategies-part-1/JG1XFPZQG1), 2 hours
- [FinOps for AI Overview: FinOps Foundation (official free guide)](https://www.finops.org/wg/finops-for-ai-overview/), 2 hours
- [How to Forecast AI Services Costs in Cloud: FinOps Foundation](https://www.finops.org/wg/how-to-forecast-ai-services-costs-in-cloud/), 1 hour
- [Optimize LLM Costs & Streamline Processes: Coursera (free audit)](https://www.coursera.org/learn/optimize-llm-costs-and-streamline-processes), 3 hours

</details>

<details>
<summary><strong>AI security: OWASP LLM Top 10, prompt injection and MCP security</strong> (10 hours)</summary>

- [ ] Can you explain all 10 OWASP LLM risks and give a real-world example of each?
- [ ] Can you demonstrate a direct and indirect prompt injection attack against a RAG pipeline and fix it?
- [ ] Can you secure an MCP server against tool poisoning and tool shadowing?
- [ ] Do you know how to implement input validation, output filtering and rate limiting as security controls?
- [ ] Can you threat model a customer's AI deployment with STRIDE?
- [ ] Can you explain the EU AI Act duties and the voluntary NIST AI RMF to a customer's CISO?
- [ ] Do you understand how RAG poisoning works and how to defend against it?

- [OWASP Top 10 for LLM Applications: official free documentation (2025)](https://owasp.org/www-project-top-10-for-large-language-model-applications/), 2 hours
- [OWASP GenAI Security Project: LLM Top 10 deep dive](https://genai.owasp.org/llm-top-10/), 2 hours
- [10 Free OWASP LLM Top 10 Interactive Exercises: RansomLeak (no account needed)](https://ransomleak.com/blog/owasp-llm-top-10-training-course/), 2 hours
- [Complete AI Security Course: YouTube (guardrails, LLM evals and AgentOps)](https://www.youtube.com/watch?v=rQE3w8Qjx98), 8 hours
- [AI/ML Free Resources for Security and Prompt Injection: GitHub (curated)](https://github.com/anmolksachan/AI-ML-Free-Resources-for-Security-and-Prompt-Injection), 3 hours
- [Google SAIF: Secure AI Framework (official Google)](https://safety.google/cybersecurity-advancements/saif/), 1 hour
- [Generative AI and LLM Security: Edureka on Coursera (free audit)](https://www.coursera.org/learn/generative-ai-llm-security), 3 hours

</details>

<details>
<summary><strong>Deploying in the customer's environment: Private networking, identity, compliance and self-hosted models</strong> (9 hours)</summary>

- [ ] Can you expose your AI service to a customer's VPC over Private Service Connect or PrivateLink, with no public IP?
- [ ] Can you give a pod access to cloud APIs through workload identity, with no service account key file?
- [ ] Can you answer a vendor security questionnaire and point each answer at real evidence?
- [ ] Can you run an open model with vLLM in a container and hand over a runbook the customer's team can follow?

- [Private Service Connect overview (Google Cloud)](https://docs.cloud.google.com/vpc/docs/private-service-connect), 2 hours
- [Workload Identity Federation for GKE (Google Cloud)](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/workload-identity), 1.5 hours
- [vLLM: Using Docker](https://docs.vllm.ai/en/latest/deployment/docker.html), 2 hours
- [STAR Level 1 Security Questionnaire, CAIQ v4.1 (Cloud Security Alliance)](https://cloudsecurityalliance.org/artifacts/star-level-1-security-questionnaire-caiq-v4), 2 hours
- [Google SRE Workbook, Chapter 8: On-Call](https://sre.google/workbook/on-call/), 1.5 hours

</details>

### Launch

<details>
<summary><strong>FDE execution: Discovery, design and delivery</strong> (15 hours)</summary>

- [ ] Can you run a 60-minute discovery call that surfaces real constraints, not just stated requirements?
- [ ] Can you take a vague customer email, ask three clarifying questions and produce a scoped problem statement?
- [ ] Can you write a one-page solution design document a CTO and a PM can both act on the same day?
- [ ] Can you present architecture trade-offs (latency, cost, reliability and security) to a non-technical executive?
- [ ] Can you scope an 8-week engagement with milestones and proactively flag risks before they become blockers?

- [Google Technical Writing Courses: TW1 and TW2 (self-paced)](https://developers.google.com/tech-writing), 6 hours
- [Google SRE Book: online, chapters 1 to 8 essential for FDEs](https://sre.google/sre-book/table-of-contents/), 8 hours
- [Y Combinator: How to Talk to Users (YouTube)](https://www.youtube.com/watch?v=MT4Ig2uqjTc), 30 minutes

</details>

<details>
<summary><strong>Portfolio strategy: GitHub and LinkedIn</strong> (5 hours)</summary>

- [ ] Do you have three or four end-to-end GitHub projects with working demos and clean READMEs?
- [ ] Does your LinkedIn headline use the exact title “Forward Deployed Engineer”?
- [ ] Does each project README state the problem, the stack and one measurable outcome?
- [ ] Have you added a Loom demo to your LinkedIn featured section?
- [ ] Have you applied to FDE roles at OpenAI, Anthropic, Palantir, Google, Scale AI or Databricks?

- [GitHub: writing good READMEs (official guide)](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes), 1 hour
- [How to record your first video (Loom)](https://www.loom.com/learn/how-to-record-your-first-video), 30 minutes
- [2026 FDE complete career guide (free article)](https://hashnode.com/blog/a-complete-2026-guide-to-the-forward-deployed-engineer), 1 hour

</details>

## License

MIT
