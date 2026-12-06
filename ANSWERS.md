# ANSWERS.md: Question bank and answer copy

Fourteen questions, seven per audience. Every answer is written in first person. Each entry lists its ink and the blocks it uses (see docs/DESIGN.md, section 4).

Anything marked **[YOU]** needs Jaya's real detail before launch. In code, keep these as visible strings starting with `TODO:`.

Default depth: recruiter questions open at `simple`, engineer questions open at `deep`. "Simpler" / "Deeper" lines give the other variant.

---

## For recruiters and managers (audience: hiring)

### H1. Who are you, in 30 seconds?
- id: `who-are-you`
- ink: marigold
- blocks: lead, timeline, prose
- next: `what-have-you-built`, `roles-that-fit`, `concierge-architecture`

**Lead:** I build custom AI for organisations, and I've spent two years making sure software keeps working after launch.

**Timeline:**
| When | Title | Note |
| --- | --- | --- |
| 2020–23 | B.Sc. Physics | Mangayarkarasi College, Madurai |
| 2023–25 | MCA, gold medalist | Madras Christian College |
| 2024 | Flutter intern | MCC-MRF Innovation Park |
| 2025–26 | Programmer Analyst | 42Q cloud manufacturing platform |
| Nov 2025 | Concierge AI | Multi-agent travel assistant |
| Nov 2026 | AWS Solutions Architect – Associate | SAA-C03 |
| Now | Applied AI Engineer | Bengaluru, available immediately |

**Prose:** Physics taught me that an answer only counts if the experiment agrees. Production support taught me that a system only counts if it still works at 2am. I bring both to AI.

**Deeper:** adds a stack line (Python, FastAPI, LangChain, PostgreSQL, AWS) and links to H2 and E1.

---

### H2. What have you actually built?
- id: `what-have-you-built`
- ink: pink
- blocks: lead, cards
- next: `concierge-architecture`, `forecast-validation`, `roles-that-fit`

**Lead:** Three AI systems, one mobile app, and automation that ran in production.

**Cards:**
| Title | Tag | Body |
| --- | --- | --- |
| Concierge AI | COURSE PROJECT | A multi-agent travel assistant that turns one request into a day-by-day itinerary. |
| Sales Forecasting and Recommendation | IN PROGRESS | Forecasts a year of sales by month and turns it into stock and campaign decisions. |
| Medical image search (CBIR) | SHIPPED | Finds visually similar medical images in under a second. Academic project. |
| 42Q site-setup automation | SHIPPED | TypeScript scripts that set up new customer sites automatically. |
| Scompass | SHIPPED | A Flutter tourism app, 4 screens, tested with 11 users. |

**Deeper:** each card gains its stack line and a link to its engineering answer:
- Concierge AI: Python, FastAPI, LangChain, RAG, PostgreSQL vector embeddings, Docker → E1
- Sales Forecasting: Python, Pandas, Statsmodels, Prophet, LightGBM, scikit-learn, SHAP, Streamlit → E4
- CBIR: Python, scikit-learn, K-Means, VGG16, HOG and Gabor features
- 42Q automation: TypeScript, REST APIs, PostgreSQL
- Scompass: Flutter, Dart

---

### H3. What roles fit you?
- id: `roles-that-fit`
- ink: green
- blocks: lead, cards, prose
- next: `work-with-clients`, `why-ai`, `availability`

**Lead:** Roles where AI has to work inside a real organisation, not just in a demo.

**Cards (no tags):**
- **Applied AI Engineer:** building LLM and ML features into real products and workflows.
- **Forward Deployed Engineer:** sitting with a client team, finding where AI fits, and shipping it in their environment.
- **AI Solutions Engineer:** designing AI systems on AWS with the people who'll use them.
- **ML Engineer (early career):** building and validating models, then getting them into production.

**Prose:** I'm strongest where building meets people: understanding a team's problem, building the smallest thing that helps, and keeping it running.

---

### H4. Can you work with clients and non-technical teams?
- id: `work-with-clients`
- ink: green
- blocks: lead, metrics, prose
- next: `why-ai`, `resolution-time`, `availability`

**Lead:** Yes. Most of my last role was exactly that.

**Metrics:**
| Value | Label |
| --- | --- |
| 2,500+ | tickets resolved within SLA |
| Multiple | MES modules as subject-matter expert |
| Ongoing | mentoring junior engineers |

**Prose:** I gathered requirements directly from clients, turned them into change requests, ran UAT before every production upgrade, and wrote the runbooks and KT docs that onboarded new teammates. **[YOU: one short example of a client conversation that changed what got built.]**

---

### H5. Why move from support into AI?
- id: `why-ai`
- ink: red
- blocks: lead, compare, prose
- next: `resolution-time`, `concierge-architecture`, `roles-that-fit`

**Lead:** Because support showed me where AI actually helps.

**Compare:**
- **What I saw in support:** the same issues answered again and again · knowledge stuck in people's heads · logs nobody had time to read.
- **What AI can do about it:** retrieval over runbooks and tickets · agents that summarise logs · forecasts that warn before things break.

**Prose:** Most AI projects fail after the demo. I've spent two years on the after-the-demo part.

---

### H6. Certifications and education
- id: `credentials`
- ink: teal
- blocks: credentials
- next: `aws-llm-deploy`, `toolkit`, `availability`

**Credentials:**
| Title | Org | When | Badge |
| --- | --- | --- | --- |
| AWS Certified Solutions Architect – Associate (SAA-C03) | Amazon Web Services | Nov 2026 | /aws-saa-badge.png |
| MCA, 87%, gold medalist | Madras Christian College | 2023–25 | |
| B.Sc. Physics, 86% | Mangayarkarasi College of Arts and Science for Women, Madurai | 2020–23 | |

---

### H7. Are you available? How do I reach you?
- id: `availability`
- ink: green
- blocks: lead, contact
- next: `who-are-you`, `what-have-you-built`

**Lead:** Yes, I can join immediately. I'm based in Bengaluru.

**Contact:**
- To: jayaprabha0128@gmail.com
- Subject: Applied AI role at [your company]
- Body: Hi Jaya, I saw your site and…
- Links: LinkedIn **[YOU: URL]** · GitHub **[YOU: URL]** · Résumé PDF (/Jaya-Prabha-Resume.pdf)

---

## For engineers (audience: engineer)

### E1. Walk me through Concierge AI.
- id: `concierge-architecture`
- ink: pink
- blocks: lead, agentFlow, prose, prose
- next: `site-architecture`, `aws-llm-deploy`, `toolkit`

**Lead:** Three agents, one request, with context passed along at each handoff.

**Agent flow:**
- Nodes: User request · Planner · Search (RAG) · Recommender · Itinerary
- Edges: User request → Planner → Search (RAG) → Recommender → Itinerary
- Caption: FastAPI backend, LangChain orchestration, retrieval over PostgreSQL vector embeddings, Docker, CI/CD on GitHub. Built during the Google × Kaggle AI Agents Intensive, Nov 2025.

**Prose:** The planner breaks the request into steps, the search agent retrieves grounded options, and the recommender ranks hotels and builds the day-by-day plan. **[YOU: what data the RAG layer searched, and one thing that broke during handoffs.]**

**Prose (what I'd change):** Evaluations for each handoff, so I can measure where the chain loses information.

**Simpler:** You ask for a trip; three specialised helpers plan it, research it and recommend.

---

### E2. How did you cut resolution time by ~25%?
- id: `resolution-time`
- ink: red
- blocks: lead, metrics, compare, prose
- next: `hardest-incident`, `aws-llm-deploy`, `why-ai`

**Lead:** By putting the logs in one place, so diagnosis stopped starting from zero.

**Metrics:**
| Value | Label |
| --- | --- |
| ~25% | faster incident resolution |
| 2,500+ | tickets resolved within SLA |

**Compare:**
- **Before:** checking New Relic, OpenSearch, Linux logs and PostgreSQL separately for every incident.
- **After:** centralised logging, NRQL queries, and New Relic alerts on HTTP errors that fire before customers report.

**Prose:** **[YOU: how the 25% was measured, e.g. average time to resolve over N months before and after, and which incident types improved most.]**

**Simpler:** I made problems faster to diagnose, and fixes got about a quarter quicker.

---

### E3. Tell me about your hardest production incident.
- id: `hardest-incident`
- ink: red
- blocks: lead, logReplay, prose
- next: `resolution-time`, `toolkit`, `work-with-clients`

**Lead:** **[YOU: one line on what broke.]**

**Log replay:** **[YOU: 5–7 timestamped steps, from the first alert through the dead ends, the cause (flag: cause) and the fix (flag: fix).]** Outcome: **[YOU: the result, e.g. resolved within SLA, no recurrence.]**

**Prose:** **[YOU: what I changed afterwards so it couldn't happen silently again, e.g. a new alert, a runbook, a validation step.]**

**Simpler:** **[YOU: two sentences, no jargon.]**

---

### E4. How are you validating the sales forecast?
- id: `forecast-validation`
- ink: blue
- blocks: lead, forecast, prose
- next: `toolkit`, `site-architecture`, `what-have-you-built`

**Lead:** Every model has to beat "same month last year" before it's allowed near a decision.

**Forecast (illustrative until real results exist):**
- months: Jan–Dec
- values: a gentle rise through the year with clear peaks in Oct and Nov (festival season)
- low / high: confidence range around each value
- baseline: seasonal-naive (same month last year)
- note: "Illustrative. Real results coming."

**Prose:** SARIMA, Prophet and LightGBM compared with walk-forward validation, never shuffled. Targets: monthly MAPE under 15%, and at least 20% lower error than the seasonal-naive baseline. SHAP explains what drives each forecast: festivals, discounts, price. Customers are segmented with RFM and K-Means, and recommendations blend basket analysis with collaborative and content-based filtering. Status: in progress, Dec 2026 – Mar 2027.

**Simpler:** I'm building a model that predicts next year's sales, and I'm testing it honestly against a simple guess.

---

### E5. How would you deploy an LLM app on AWS?
- id: `aws-llm-deploy`
- ink: teal
- blocks: lead, awsDiagram, prose
- next: `credentials`, `concierge-architecture`, `toolkit`

**Lead:** Small, observable and locked down from day one.

**AWS diagram:**
| id | Label | Group |
| --- | --- | --- |
| users | Users | Edge |
| apigw | API Gateway | Edge |
| app | FastAPI on Lambda or ECS | Compute |
| bedrock | Amazon Bedrock | AI |
| rds | RDS PostgreSQL + pgvector | Data |
| s3 | S3 (source documents) | Data |
| iam | IAM, least privilege | Security & ops |
| cw | CloudWatch logs, metrics, alarms | Security & ops |

Edges: users → apigw → app; app → bedrock; app → rds; s3 → rds (ingestion); app → cw.

Caption: How I'd design it. EC2, S3, IAM and Auto Scaling are hands-on for me; Lambda, Step Functions, CloudWatch and Bedrock are certification-level.

**Prose:** Lambda keeps a small app cheap and simple, but ECS is the better fit if responses stream for a long time. pgvector on RDS keeps retrieval next to the rest of the data; OpenSearch makes sense once search volume or hybrid search needs grow. Every request is logged with its retrieved sources so bad answers can be traced, the same habit I used in production support.

**Simpler:** A secure front door, an app that calls the model, a database of documents it can search, and monitoring on everything.

---

### E6. What's your toolkit, and how deep is each skill?
- id: `toolkit`
- ink: teal
- blocks: lead, skillsMap
- next: `aws-llm-deploy`, `credentials`, `concierge-architecture`

**Lead:** Here's the honest version, sorted by how much I've actually used each thing.

**Skills map:**
- **Shipped (used at work):** Python, TypeScript, SQL, PostgreSQL, REST APIs, Linux, New Relic, NRQL, OpenSearch, AWS EC2, S3, IAM, Git
- **Built (in projects):** FastAPI, LangChain, RAG, vector embeddings, multi-agent workflows, Docker, scikit-learn, K-Means, Flutter, Flask
- **Studied (certification or learning):** Amazon Bedrock, Lambda, Step Functions, CloudWatch, Kubernetes, Prophet, LightGBM, SHAP

---

### E7. How does this site work?
- id: `site-architecture`
- ink: marigold
- blocks: lead, agentFlow, prose
- next: `concierge-architecture`, `toolkit`, `availability`

**Lead:** It's a generative-UI renderer with the model taken out.

**Agent flow:**
- Nodes: Question · Fuzzy matcher (Fuse.js) · Answer JSON · Component registry · Animated blocks
- Edges: each node → the next
- Caption: Next.js, TypeScript, GSAP, Fuse.js, hosted on Vercel.

**Prose:** Every answer is typed data: a list of blocks like timeline, agentFlow or forecast. The renderer maps each block to a component, the same pattern an LLM agent uses when it returns structured output for the UI. I wrote the answers myself so they're always true; swapping in a real model would mean generating the JSON instead.

**Simpler:** I wrote every answer. The site chooses how to show each one.

---

## Opening message

Hi, I'm Jaya. I build custom AI for organisations. Pick a question, or type your own. Tell me who you are first, so I can pitch the answers right:

[I'm hiring] [I'm interviewing you]

## No-match message

I don't have that one written yet. Try one of these, or email me at jayaprabha0128@gmail.com.

## Footer

Every answer here is written by me. The interface that assembles them is what I built.
