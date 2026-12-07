import type { Answer } from "./types";

export const ANSWERS: Record<string, Answer> = {
  // H1
  "who-are-you": {
    questionId: "who-are-you",
    ink: "marigold",
    simple: [
      {
        type: "lead",
        text: "Applied AI Engineer with 2 years keeping production software running.",
      },
      {
        type: "timeline",
        items: [
          { when: "2020–23", title: "B.Sc. Physics", note: "Madurai · 86%" },
          { when: "2023–25", title: "MCA (Gold Medalist)", note: "MCC · 87%" },
          { when: "2024", title: "Flutter Intern", note: "MCC-MRF" },
          { when: "2025–26", title: "Programmer Analyst", note: "42Q MES" },
          { when: "Nov 2025", title: "Concierge AI", note: "Multi-agent" },
          { when: "Nov 2026", title: "AWS SAA-C03", note: "Certified" },
          { when: "Now", title: "Applied AI", note: "Bengaluru" },
        ],
      },
      {
        type: "prose",
        text: "Physics taught me to verify against experiments; production support taught me to build systems that survive 2am. Stack: Python, FastAPI, LangChain, PostgreSQL, AWS.",
      },
    ],
    deep: [
      {
        type: "lead",
        text: "Applied AI Engineer with 2 years keeping production software running.",
      },
      {
        type: "timeline",
        items: [
          { when: "2020–23", title: "B.Sc. Physics", note: "Madurai · 86%" },
          { when: "2023–25", title: "MCA (Gold Medalist)", note: "MCC · 87%" },
          { when: "2024", title: "Flutter Intern", note: "MCC-MRF" },
          { when: "2025–26", title: "Programmer Analyst", note: "42Q MES" },
          { when: "Nov 2025", title: "Concierge AI", note: "Multi-agent" },
          { when: "Nov 2026", title: "AWS SAA-C03", note: "Certified" },
          { when: "Now", title: "Applied AI", note: "Bengaluru" },
        ],
      },
      {
        type: "prose",
        text: "Physics taught me to verify against experiments; production support taught me to build systems that survive 2am. Stack: Python, FastAPI, LangChain, PostgreSQL, AWS.",
      },
    ],
    sources: [
      { label: "Projects", href: "/?q=what-have-you-built" },
      { label: "Concierge AI", href: "/?q=concierge-architecture" },
    ],
  },

  // H2
  "what-have-you-built": {
    questionId: "what-have-you-built",
    ink: "pink",
    simple: [
      {
        type: "lead",
        text: "Three AI systems, one mobile app, and production automation.",
      },
      {
        type: "cards",
        items: [
          {
            title: "Concierge AI",
            tag: "COURSE PROJECT",
            body: "Multi-agent travel planner (Python, FastAPI, LangChain, RAG, pgvector).",
            href: "/?q=concierge-architecture",
          },
          {
            title: "Sales Forecasting",
            tag: "SHIPPED",
            body: "XGBoost demand forecasting powering inventory planning, festival campaigns, product recommendations & review sentiment.",
            href: "/?q=forecast-validation",
          },
          {
            title: "Medical Image Search",
            tag: "SHIPPED",
            body: "Sub-second CBIR lookup (VGG16, K-Means, HOG/Gabor).",
            href: "/projects/cbir",
          },
          {
            title: "42Q Site Automation",
            tag: "SHIPPED",
            body: "TypeScript scripts automating new customer site setups.",
          },
          {
            title: "Scompass",
            tag: "SHIPPED",
            body: "4-screen Flutter tourism app tested with 11 users.",
          },
        ],
      },
    ],
    deep: [
      {
        type: "lead",
        text: "Three AI systems, one mobile app, and production automation.",
      },
      {
        type: "cards",
        items: [
          {
            title: "Concierge AI",
            tag: "COURSE PROJECT",
            body: "Multi-agent travel planner (Python, FastAPI, LangChain, RAG, pgvector).",
            href: "/?q=concierge-architecture",
          },
          {
            title: "Sales Forecasting",
            tag: "SHIPPED",
            body: "XGBoost demand forecasting powering inventory planning, festival campaigns, product recommendations & review sentiment.",
            href: "/?q=forecast-validation",
          },
          {
            title: "Medical Image Search",
            tag: "SHIPPED",
            body: "Sub-second CBIR lookup (VGG16, K-Means, HOG/Gabor).",
            href: "/projects/cbir",
          },
          {
            title: "42Q Site Automation",
            tag: "SHIPPED",
            body: "TypeScript scripts automating new customer site setups.",
          },
          {
            title: "Scompass",
            tag: "SHIPPED",
            body: "4-screen Flutter tourism app tested with 11 users.",
          },
        ],
      },
    ],
  },

  // H3
  "roles-that-fit": {
    questionId: "roles-that-fit",
    ink: "green",
    simple: [
      {
        type: "lead",
        text: "Roles where AI has to work inside real operations, not just demos.",
      },
      {
        type: "cards",
        items: [
          {
            title: "Applied AI Engineer",
            body: "Shipping LLM and ML features into production workflows.",
            href: "/?q=concierge-architecture",
          },
          {
            title: "Forward Deployed Engineer",
            body: "Embedding with clients to scope, build, and ship AI on-site.",
            href: "/?q=work-with-clients",
          },
          {
            title: "AI Solutions Engineer",
            body: "Designing observable AI architectures on AWS.",
            href: "/?q=aws-llm-deploy",
          },
          {
            title: "ML Engineer (early career)",
            body: "Validating models against baselines and deploying them.",
            href: "/?q=forecast-validation",
          },
        ],
      },
    ],
    deep: [
      {
        type: "lead",
        text: "Roles where AI has to work inside real operations, not just demos.",
      },
      {
        type: "cards",
        items: [
          {
            title: "Applied AI Engineer",
            body: "Shipping LLM and ML features into production workflows.",
            href: "/?q=concierge-architecture",
          },
          {
            title: "Forward Deployed Engineer",
            body: "Embedding with clients to scope, build, and ship AI on-site.",
            href: "/?q=work-with-clients",
          },
          {
            title: "AI Solutions Engineer",
            body: "Designing observable AI architectures on AWS.",
            href: "/?q=aws-llm-deploy",
          },
          {
            title: "ML Engineer (early career)",
            body: "Validating models against baselines and deploying them.",
            href: "/?q=forecast-validation",
          },
        ],
      },
    ],
  },

  // H3b: Cross-domain adaptability
  "cross-domain-adaptability": {
    questionId: "cross-domain-adaptability",
    ink: "marigold",
    simple: [
      {
        type: "lead",
        text: "I move comfortably between building, debugging, cloud architecture, and data.",
      },
      {
        type: "cards",
        items: [
          {
            title: "Development",
            body: "Shipped TypeScript site-setup automation, FastAPI/Flask backends, and a 4-screen Flutter app.",
          },
          {
            title: "Production Support",
            body: "Resolved 2,500+ SLA tickets on 42Q Cloud MES; cut resolution time by ~25% via New Relic & OpenSearch.",
          },
          {
            title: "Applied AI",
            body: "Built multi-agent RAG workflows (LangChain + pgvector) and VGG16/K-Means medical image search.",
          },
          {
            title: "AWS Cloud",
            body: "AWS SAA-C03 certified with hands-on EC2, S3, IAM, and Auto Scaling for resilient deployments.",
          },
          {
            title: "Data Analysis",
            body: "XGBoost demand forecasting, Power BI dashboards, customer segmentation, and recommendation scoring.",
          },
        ],
      },
    ],
    deep: [
      {
        type: "lead",
        text: "I move comfortably between building, debugging, cloud architecture, and data.",
      },
      {
        type: "cards",
        items: [
          {
            title: "Development",
            body: "Shipped TypeScript site-setup automation, FastAPI/Flask backends, and a 4-screen Flutter app.",
          },
          {
            title: "Production Support",
            body: "Resolved 2,500+ SLA tickets on 42Q Cloud MES; cut resolution time by ~25% via New Relic & OpenSearch.",
          },
          {
            title: "Applied AI",
            body: "Built multi-agent RAG workflows (LangChain + pgvector) and VGG16/K-Means medical image search.",
          },
          {
            title: "AWS Cloud",
            body: "AWS SAA-C03 certified with hands-on EC2, S3, IAM, and Auto Scaling for resilient deployments.",
          },
          {
            title: "Data Analysis",
            body: "XGBoost demand forecasting, Power BI dashboards, customer segmentation, and recommendation scoring.",
          },
        ],
      },
    ],
  },

  // H4
  "work-with-clients": {
    questionId: "work-with-clients",
    ink: "green",
    simple: [
      {
        type: "lead",
        text: "Yes. Most of my 42Q role was client-facing delivery and support.",
      },
      {
        type: "metrics",
        items: [
          { value: "2,500+", label: "tickets resolved within SLA" },
          { value: "Multiple", label: "MES modules as SME" },
          { value: "Ongoing", label: "mentoring junior engineers" },
        ],
      },
      {
        type: "prose",
        text: "Gathered client requirements, wrote change requests, ran UAT before upgrades, and authored runbooks. TODO: Add one short example of a client conversation that changed what got built.",
      },
    ],
    deep: [
      {
        type: "lead",
        text: "Yes. Most of my 42Q role was client-facing delivery and support.",
      },
      {
        type: "metrics",
        items: [
          { value: "2,500+", label: "tickets resolved within SLA" },
          { value: "Multiple", label: "MES modules as SME" },
          { value: "Ongoing", label: "mentoring junior engineers" },
        ],
      },
      {
        type: "prose",
        text: "Gathered client requirements, wrote change requests, ran UAT before upgrades, and authored runbooks. TODO: Add one short example of a client conversation that changed what got built.",
      },
    ],
  },

  // H6
  credentials: {
    questionId: "credentials",
    ink: "teal",
    simple: [
      {
        type: "lead",
        text: "AWS Solutions Architect – Associate + MCA Gold Medalist.",
      },
      {
        type: "credentials",
        items: [
          {
            title: "AWS Certified Solutions Architect – Associate (SAA-C03)",
            org: "Amazon Web Services",
            when: "Nov 2026",
            badge: "/aws-saa-badge.png",
          },
          {
            title: "MCA, 87%, gold medalist",
            org: "Madras Christian College",
            when: "2023–25",
          },
          {
            title: "B.Sc. Physics, 86%",
            org: "Mangayarkarasi College, Madurai",
            when: "2020–23",
          },
        ],
      },
    ],
    deep: [
      {
        type: "lead",
        text: "AWS Solutions Architect – Associate + MCA Gold Medalist.",
      },
      {
        type: "credentials",
        items: [
          {
            title: "AWS Certified Solutions Architect – Associate (SAA-C03)",
            org: "Amazon Web Services",
            when: "Nov 2026",
            badge: "/aws-saa-badge.png",
          },
          {
            title: "MCA, 87%, gold medalist",
            org: "Madras Christian College",
            when: "2023–25",
          },
          {
            title: "B.Sc. Physics, 86%",
            org: "Mangayarkarasi College, Madurai",
            when: "2020–23",
          },
        ],
      },
    ],
  },

  // H7
  availability: {
    questionId: "availability",
    ink: "green",
    simple: [
      {
        type: "lead",
        text: "Available immediately. Based in Bengaluru.",
      },
      {
        type: "contact",
        email: "jayaprabha0128@gmail.com",
        links: [
          { label: "Ph: 8220583852", href: "tel:8220583852" },
          { label: "Résumé PDF", href: "/Jaya-Prabha-Resume.pdf" },
        ],
      },
    ],
    deep: [
      {
        type: "lead",
        text: "Available immediately. Based in Bengaluru.",
      },
      {
        type: "contact",
        email: "jayaprabha0128@gmail.com",
        links: [
          { label: "Ph: 8220583852", href: "tel:8220583852" },
          { label: "Résumé PDF", href: "/Jaya-Prabha-Resume.pdf" },
        ],
      },
    ],
  },

  // E1
  "concierge-architecture": {
    questionId: "concierge-architecture",
    ink: "pink",
    simple: [
      {
        type: "lead",
        text: "Three LangChain agents pass state along a FastAPI + pgvector pipeline.",
      },
      {
        type: "agentFlow",
        nodes: [
          "Request",
          "Planner",
          "Search (RAG)",
          "Recommender",
          "Itinerary",
        ],
        edges: [
          ["Request", "Planner"],
          ["Planner", "Search (RAG)"],
          ["Search (RAG)", "Recommender"],
          ["Recommender", "Itinerary"],
        ],
        caption:
          "FastAPI, LangChain, PostgreSQL pgvector, Docker, GitHub CI/CD · Google × Kaggle AI Agents Intensive (Nov 2025).",
      },
      {
        type: "prose",
        text: "Next improvement: handoff evaluations to catch context loss. TODO: Describe what data the RAG layer searched, and one thing that broke during handoffs.",
      },
    ],
    deep: [
      {
        type: "lead",
        text: "Three LangChain agents pass state along a FastAPI + pgvector pipeline.",
      },
      {
        type: "agentFlow",
        nodes: [
          "Request",
          "Planner",
          "Search (RAG)",
          "Recommender",
          "Itinerary",
        ],
        edges: [
          ["Request", "Planner"],
          ["Planner", "Search (RAG)"],
          ["Search (RAG)", "Recommender"],
          ["Recommender", "Itinerary"],
        ],
        caption:
          "FastAPI, LangChain, PostgreSQL pgvector, Docker, GitHub CI/CD · Google × Kaggle AI Agents Intensive (Nov 2025).",
      },
      {
        type: "prose",
        text: "Next improvement: handoff evaluations to catch context loss. TODO: Describe what data the RAG layer searched, and one thing that broke during handoffs.",
      },
    ],
    sources: [
      {
        label: "Open Concierge AI case study →",
        href: "/projects/concierge-ai",
      },
    ],
  },

  // E2
  "resolution-time": {
    questionId: "resolution-time",
    ink: "red",
    simple: [
      {
        type: "lead",
        text: "Centralised logging and proactive NRQL alerts cut resolution time by ~25%.",
      },
      {
        type: "metrics",
        items: [
          { value: "~25%", label: "faster incident resolution" },
          { value: "2,500+", label: "tickets resolved within SLA" },
        ],
      },
      {
        type: "compare",
        left: {
          title: "Before",
          points: [
            "Checking New Relic, OpenSearch, Linux & Postgres separately",
          ],
        },
        right: {
          title: "After",
          points: [
            "Centralised logs, NRQL queries & proactive HTTP error alerts",
          ],
        },
      },
    ],
    deep: [
      {
        type: "lead",
        text: "Centralised logging and proactive NRQL alerts cut resolution time by ~25%.",
      },
      {
        type: "metrics",
        items: [
          { value: "~25%", label: "faster incident resolution" },
          { value: "2,500+", label: "tickets resolved within SLA" },
        ],
      },
      {
        type: "compare",
        left: {
          title: "Before",
          points: [
            "Checking New Relic, OpenSearch, Linux & Postgres separately",
          ],
        },
        right: {
          title: "After",
          points: [
            "Centralised logs, NRQL queries & proactive HTTP error alerts",
          ],
        },
      },
    ],
  },

  // E3: AWS Solutions Architect principles
  "aws-architecture-principles": {
    questionId: "aws-architecture-principles",
    ink: "teal",
    simple: [
      {
        type: "lead",
        text: "Design for failure, least-privilege security, and predictable cost from day one.",
      },
      {
        type: "cards",
        items: [
          {
            title: "Availability & Scaling",
            body: "Multi-AZ EC2 + Auto Scaling behind load balancers, or serverless Lambda when traffic is spiky.",
          },
          {
            title: "IAM Least Privilege",
            body: "Scoped execution roles, separate read/write policies, and zero long-lived static credentials.",
          },
          {
            title: "Storage & Cost Control",
            body: "S3 lifecycle policies, right-sized compute, and managed RDS/serverless tiers to avoid idle spend.",
          },
          {
            title: "Observability First",
            body: "CloudWatch metrics, structured logs, and threshold alarms so issues surface before users report them.",
          },
        ],
      },
      {
        type: "prose",
        text: "Hands-on with EC2, S3, IAM, and Auto Scaling; SAA-C03 certified across serverless, networking, and fault-tolerant architecture.",
      },
    ],
    deep: [
      {
        type: "lead",
        text: "Design for failure, least-privilege security, and predictable cost from day one.",
      },
      {
        type: "cards",
        items: [
          {
            title: "Availability & Scaling",
            body: "Multi-AZ EC2 + Auto Scaling behind load balancers, or serverless Lambda when traffic is spiky.",
          },
          {
            title: "IAM Least Privilege",
            body: "Scoped execution roles, separate read/write policies, and zero long-lived static credentials.",
          },
          {
            title: "Storage & Cost Control",
            body: "S3 lifecycle policies, right-sized compute, and managed RDS/serverless tiers to avoid idle spend.",
          },
          {
            title: "Observability First",
            body: "CloudWatch metrics, structured logs, and threshold alarms so issues surface before users report them.",
          },
        ],
      },
      {
        type: "prose",
        text: "Hands-on with EC2, S3, IAM, and Auto Scaling; SAA-C03 certified across serverless, networking, and fault-tolerant architecture.",
      },
    ],
  },

  // E4
  "forecast-validation": {
    questionId: "forecast-validation",
    ink: "blue",
    simple: [
      {
        type: "lead",
        text: "XGBoost demand forecasts translated into four operational decisions.",
      },
      {
        type: "forecast",
        months: [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ],
        values: [102, 105, 110, 112, 116, 118, 121, 125, 130, 158, 168, 142],
        low: [95, 98, 102, 104, 107, 109, 112, 115, 120, 145, 154, 130],
        high: [109, 112, 118, 120, 125, 127, 130, 135, 140, 171, 182, 154],
        baseline: [96, 98, 101, 103, 105, 106, 108, 111, 114, 132, 138, 122],
        note: "XGBoost forecast vs seasonal-naive baseline.",
      },
      {
        type: "cards",
        items: [
          {
            title: "Product recommendations",
            body: "Personalised next-product suggestions from customer purchase history.",
          },
          {
            title: "Inventory & reorder planning",
            body: "Monthly demand bounds to prevent stockouts and over-ordering.",
          },
          {
            title: "Festival / seasonal campaign planner",
            body: "Timing promotions ahead of Oct–Nov demand peaks.",
          },
          {
            title: "Review sentiment analysis",
            body: "Surfacing customer review sentiment alongside sales trends.",
          },
        ],
      },
    ],
    deep: [
      {
        type: "lead",
        text: "XGBoost demand forecasts translated into four operational decisions.",
      },
      {
        type: "forecast",
        months: [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ],
        values: [102, 105, 110, 112, 116, 118, 121, 125, 130, 158, 168, 142],
        low: [95, 98, 102, 104, 107, 109, 112, 115, 120, 145, 154, 130],
        high: [109, 112, 118, 120, 125, 127, 130, 135, 140, 171, 182, 154],
        baseline: [96, 98, 101, 103, 105, 106, 108, 111, 114, 132, 138, 122],
        note: "XGBoost forecast vs seasonal-naive baseline.",
      },
      {
        type: "cards",
        items: [
          {
            title: "Product recommendations",
            body: "Personalised next-product suggestions from customer purchase history.",
          },
          {
            title: "Inventory & reorder planning",
            body: "Monthly demand bounds to prevent stockouts and over-ordering.",
          },
          {
            title: "Festival / seasonal campaign planner",
            body: "Timing promotions ahead of Oct–Nov demand peaks.",
          },
          {
            title: "Review sentiment analysis",
            body: "Surfacing customer review sentiment alongside sales trends.",
          },
        ],
      },
    ],
    sources: [
      {
        label: "Open Sales Prediction case study →",
        href: "/projects/sales-prediction",
      },
    ],
  },

  // E5
  "aws-llm-deploy": {
    questionId: "aws-llm-deploy",
    ink: "teal",
    simple: [
      {
        type: "lead",
        text: "Small, observable, and locked down from day one.",
      },
      {
        type: "awsDiagram",
        nodes: [
          { id: "users", label: "Users", group: "Edge" },
          { id: "apigw", label: "API Gateway", group: "Edge" },
          { id: "app", label: "FastAPI (Lambda/ECS)", group: "Compute" },
          { id: "bedrock", label: "Amazon Bedrock", group: "AI" },
          { id: "rds", label: "RDS + pgvector", group: "Data" },
          { id: "s3", label: "S3 Documents", group: "Data" },
          { id: "iam", label: "IAM Least Privilege", group: "Security" },
          { id: "cw", label: "CloudWatch Alarms", group: "Security" },
        ],
        edges: [
          ["users", "apigw"],
          ["apigw", "app"],
          ["app", "bedrock"],
          ["app", "rds"],
          ["s3", "rds"],
          ["app", "cw"],
        ],
        caption:
          "Hands-on: EC2, S3, IAM, Auto Scaling · Certification-level: Lambda, Step Functions, CloudWatch, Bedrock.",
      },
      {
        type: "prose",
        text: "ECS for long-streaming responses, pgvector on RDS for simple RAG, and every request logged with retrieved sources.",
      },
    ],
    deep: [
      {
        type: "lead",
        text: "Small, observable, and locked down from day one.",
      },
      {
        type: "awsDiagram",
        nodes: [
          { id: "users", label: "Users", group: "Edge" },
          { id: "apigw", label: "API Gateway", group: "Edge" },
          { id: "app", label: "FastAPI (Lambda/ECS)", group: "Compute" },
          { id: "bedrock", label: "Amazon Bedrock", group: "AI" },
          { id: "rds", label: "RDS + pgvector", group: "Data" },
          { id: "s3", label: "S3 Documents", group: "Data" },
          { id: "iam", label: "IAM Least Privilege", group: "Security" },
          { id: "cw", label: "CloudWatch Alarms", group: "Security" },
        ],
        edges: [
          ["users", "apigw"],
          ["apigw", "app"],
          ["app", "bedrock"],
          ["app", "rds"],
          ["s3", "rds"],
          ["app", "cw"],
        ],
        caption:
          "Hands-on: EC2, S3, IAM, Auto Scaling · Certification-level: Lambda, Step Functions, CloudWatch, Bedrock.",
      },
      {
        type: "prose",
        text: "ECS for long-streaming responses, pgvector on RDS for simple RAG, and every request logged with retrieved sources.",
      },
    ],
  },

  // E6
  toolkit: {
    questionId: "toolkit",
    ink: "teal",
    simple: [
      {
        type: "lead",
        text: "Sorted honestly by how much I've actually used each tool.",
      },
      {
        type: "skillsMap",
        groups: [
          {
            name: "Shipped (at work)",
            skills: [
              { name: "Python", depth: "shipped" },
              { name: "TypeScript", depth: "shipped" },
              { name: "SQL", depth: "shipped" },
              { name: "PostgreSQL", depth: "shipped" },
              { name: "REST APIs", depth: "shipped" },
              { name: "Linux", depth: "shipped" },
              { name: "New Relic", depth: "shipped" },
              { name: "NRQL", depth: "shipped" },
              { name: "OpenSearch", depth: "shipped" },
              { name: "AWS EC2", depth: "shipped" },
              { name: "S3", depth: "shipped" },
              { name: "IAM", depth: "shipped" },
              { name: "Git", depth: "shipped" },
            ],
          },
          {
            name: "Built (projects)",
            skills: [
              { name: "FastAPI", depth: "built" },
              { name: "LangChain", depth: "built" },
              { name: "RAG", depth: "built" },
              { name: "Embeddings", depth: "built" },
              { name: "Multi-agent", depth: "built" },
              { name: "Docker", depth: "built" },
              { name: "scikit-learn", depth: "built" },
              { name: "K-Means", depth: "built" },
              { name: "Flutter", depth: "built" },
              { name: "Flask", depth: "built" },
            ],
          },
          {
            name: "Studied (certs & learning)",
            skills: [
              { name: "Amazon Bedrock", depth: "studied" },
              { name: "Lambda", depth: "studied" },
              { name: "Step Functions", depth: "studied" },
              { name: "CloudWatch", depth: "studied" },
              { name: "Kubernetes", depth: "studied" },
              { name: "Prophet", depth: "studied" },
              { name: "LightGBM", depth: "studied" },
              { name: "SHAP", depth: "studied" },
            ],
          },
        ],
      },
    ],
    deep: [
      {
        type: "lead",
        text: "Sorted honestly by how much I've actually used each tool.",
      },
      {
        type: "skillsMap",
        groups: [
          {
            name: "Shipped (at work)",
            skills: [
              { name: "Python", depth: "shipped" },
              { name: "TypeScript", depth: "shipped" },
              { name: "SQL", depth: "shipped" },
              { name: "PostgreSQL", depth: "shipped" },
              { name: "REST APIs", depth: "shipped" },
              { name: "Linux", depth: "shipped" },
              { name: "New Relic", depth: "shipped" },
              { name: "NRQL", depth: "shipped" },
              { name: "OpenSearch", depth: "shipped" },
              { name: "AWS EC2", depth: "shipped" },
              { name: "S3", depth: "shipped" },
              { name: "IAM", depth: "shipped" },
              { name: "Git", depth: "shipped" },
            ],
          },
          {
            name: "Built (projects)",
            skills: [
              { name: "FastAPI", depth: "built" },
              { name: "LangChain", depth: "built" },
              { name: "RAG", depth: "built" },
              { name: "Embeddings", depth: "built" },
              { name: "Multi-agent", depth: "built" },
              { name: "Docker", depth: "built" },
              { name: "scikit-learn", depth: "built" },
              { name: "K-Means", depth: "built" },
              { name: "Flutter", depth: "built" },
              { name: "Flask", depth: "built" },
            ],
          },
          {
            name: "Studied (certs & learning)",
            skills: [
              { name: "Amazon Bedrock", depth: "studied" },
              { name: "Lambda", depth: "studied" },
              { name: "Step Functions", depth: "studied" },
              { name: "CloudWatch", depth: "studied" },
              { name: "Kubernetes", depth: "studied" },
              { name: "Prophet", depth: "studied" },
              { name: "LightGBM", depth: "studied" },
              { name: "SHAP", depth: "studied" },
            ],
          },
        ],
      },
    ],
  },

};
