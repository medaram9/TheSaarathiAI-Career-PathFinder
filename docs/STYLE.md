# Text style

How the site writes things, decided in a full copy edit on 2026-12-21 (600 edits). The writing rules
in `docs/DESIGN-PROMPT.md` section 14 come first; this file settles the details they leave open.
`check.js` enforces some of it; the rest is on the writer.

| Rule | Write | Not | Why |
|---|---|---|---|
| Case | Sentence case for titles, headings, buttons, skill check labels and project titles. Cap the first word after a colon. Keep proper nouns and acronyms | Title Case | The spec says sentence case everywhere. 56 of 62 module titles were Title Case |
| Track names | Each word capitalized in the top bar, on the homepage cards, on track page titles and on the 404 list: "Forward Deployed Engineer", "Full Stack Python". Elsewhere in running text, sentence case | Sentence case | The owner asked for it, 2026-12-22 |
| Pairs in labels | "Routing and switching" | "Routing, Switching" | A comma pair reads as a dot chain |
| Serial comma | None: "courses, docs and labs" | "courses, docs, and labs" | The majority form, and the spec's own copy. Keep a comma only where it separates two clauses |
| Hours on a resource | "domain, 3 hours"; under an hour "30 minutes" | "7hrs" in the name, "0.25 hours" | One place for the number, and no decimals under one |
| Small numbers | Words for one to nine | "3 switches" | The checklists already use words |
| Large numbers | "1,000 and 10,000" | "1K and 10K" | |
| Spelling | US English: summarize, center, practice, behavior | summarise, centre | |
| Compounds | multi-stage, end-to-end before a noun, trade-off | multi stage, tradeoff | Dictionary and product usage |
| Slashes in prose | "latency and cost", "IaaS, PaaS or SaaS" | "latency/cost" | Writing rule 3. Fixed names keep theirs: TCP/IP, CI/CD, Pub/Sub |
| Quote marks | Curly double quotes | Straight or single quotes | |
| Product names | The vendor's own spelling: IPsec, NetFlow, Killercoda, pandas, Docker Compose, Weights & Biases, Microsoft Foundry | IPSec, Netflow, Pandas | |
| Resource names | New rows: "Provider: Name" | | Old rows are mixed. A bulk change would also touch about 200 checklist steps that quote the names |

## Technical fixes in that edit

The edit also corrected 37 facts, among them: Cloud Run serves many requests per instance, BigQuery
flat-rate pricing was retired in 2023, Redshift has an AUTO distribution style, Panorama device
groups inherit Shared then parent then child, you cannot index a Python set, and the Network
"Infrastructure and IP services" module covers NTP, not DNS.

## Open, for the owner

| Finding | Where |
|---|---|
| Resource hours add up to more than the module hours (FDE Database: 22 in 5) | FDE, Data. `docs/AUDIT.md` C2 |
| The eval set is 30 questions in the checklist and 20 in the capstone | FDE m5 and projects |
| The FDE job list names TypeScript, Helm and Ansible, which the track does not teach | FDE "What the job asks for" |
| DevOps Kubernetes is 3 hours but ends with a seven-part build | DevOps m9 |
| A few lines state things without a source: "Most candidates only bring one half", "recruiters filter on it" | FDE, Python, README |
| "Full stack Python" has no web, database or front end module | `docs/AUDIT.md` C1 |
