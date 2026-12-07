import type { Question } from "./types";

export const QUESTIONS: Question[] = [
  // 7 hiring-oriented questions
  {
    id: "who-are-you",
    text: "Who are you, in 30 seconds?",
    audience: "hiring",
    aliases: [
      "tell me about yourself",
      "background and experience",
      "short intro",
      "bio and career summary",
    ],
    next: [
      "cross-domain-adaptability",
      "what-have-you-built",
      "roles-that-fit",
    ],
  },
  {
    id: "what-have-you-built",
    text: "What have you actually built?",
    audience: "hiring",
    aliases: [
      "projects portfolio",
      "what have you shipped",
      "ai projects and apps",
      "show me your work",
    ],
    next: ["concierge-architecture", "forecast-validation", "roles-that-fit"],
  },
  {
    id: "roles-that-fit",
    text: "What roles fit you?",
    audience: "hiring",
    aliases: [
      "what job are you looking for",
      "target roles",
      "which positions suit you",
      "forward deployed or applied ai engineer",
    ],
    next: ["cross-domain-adaptability", "work-with-clients", "availability"],
  },
  {
    id: "cross-domain-adaptability",
    text: "How do you adapt across dev, support, AI, AWS, and data?",
    audience: "hiring",
    aliases: [
      "adaptability across domains",
      "versatile engineer dev support ai cloud data",
      "cross functional skills",
      "switching between domains",
    ],
    next: ["what-have-you-built", "aws-architecture-principles", "availability"],
  },
  {
    id: "work-with-clients",
    text: "Can you work with clients and non-technical teams?",
    audience: "hiring",
    aliases: [
      "stakeholder communication",
      "client facing experience",
      "requirements gathering and uat",
      "working with non technical people",
    ],
    next: ["resolution-time", "roles-that-fit", "availability"],
  },
  {
    id: "credentials",
    text: "Certifications and education",
    audience: "hiring",
    aliases: [
      "degrees and certs",
      "aws certification",
      "academic background",
      "education and qualifications",
    ],
    next: ["aws-architecture-principles", "aws-llm-deploy", "toolkit"],
  },
  {
    id: "availability",
    text: "Are you available? How do I reach you?",
    audience: "hiring",
    aliases: [
      "contact details",
      "notice period and location",
      "how to hire you",
      "email phone number",
    ],
    next: ["who-are-you", "what-have-you-built"],
  },

  // 6 engineering-oriented questions
  {
    id: "concierge-architecture",
    text: "Walk me through Concierge AI.",
    audience: "engineer",
    aliases: [
      "multi agent travel assistant",
      "concierge ai architecture",
      "how do the agents hand off",
      "rag and langchain project",
    ],
    next: ["aws-llm-deploy", "toolkit", "what-have-you-built"],
  },
  {
    id: "resolution-time",
    text: "How did you cut resolution time by ~25%?",
    audience: "engineer",
    aliases: [
      "centralised logging and nrql",
      "incident resolution metrics",
      "new relic alerts and opensearch",
      "42q support improvements",
    ],
    next: ["aws-architecture-principles", "aws-llm-deploy", "work-with-clients"],
  },
  {
    id: "aws-architecture-principles",
    text: "How do you design reliable, cost-aware systems on AWS?",
    audience: "engineer",
    aliases: [
      "aws solutions architect design",
      "ec2 auto scaling s3 iam cloudwatch",
      "high availability and security on aws",
      "well architected framework",
    ],
    next: ["aws-llm-deploy", "credentials", "toolkit"],
  },
  {
    id: "forecast-validation",
    text: "What does your sales forecasting system predict?",
    audience: "engineer",
    aliases: [
      "xgboost sales forecasting",
      "inventory reorder planning",
      "product recommendations and sentiment",
      "festival seasonal campaign planner",
    ],
    next: ["toolkit", "what-have-you-built", "concierge-architecture"],
  },
  {
    id: "aws-llm-deploy",
    text: "How would you deploy an LLM app on AWS?",
    audience: "engineer",
    aliases: [
      "bedrock and pgvector architecture",
      "aws rag deployment",
      "lambda vs ecs for llm",
      "cloud architecture for ai",
    ],
    next: ["aws-architecture-principles", "credentials", "concierge-architecture"],
  },
  {
    id: "toolkit",
    text: "What's your toolkit, and how deep is each skill?",
    audience: "engineer",
    aliases: [
      "tech stack and skills",
      "programming languages and frameworks",
      "what tools do you use",
      "shipped vs built vs studied",
    ],
    next: ["aws-architecture-principles", "aws-llm-deploy", "credentials"],
  },
];
