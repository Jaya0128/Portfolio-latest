export interface ProjectMetric {
  value: string;
  label: string;
}

export interface RecommendationScore {
  name: string;
  price: string;
  score: number;
}

export interface ProjectStep {
  id: "analysis" | "prediction" | "report";
  stepNumber: string;
  label: string;
  title: string;
  summary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  profile?: {
    name: string;
    details: { label: string; value: string }[];
  };
  recommendations?: RecommendationScore[];
  targets?: ProjectMetric[];
  businessUses?: { area: string; detail: string }[];
}

export interface ProjectSummary {
  slug: string;
  title: string;
  status: "SHIPPED" | "COURSE PROJECT" | "IN PROGRESS";
  model: string;
  summary: string;
  outcomes: string[];
  href: string;
}

export interface StoryStep {
  id: "problem" | "solution" | "value";
  stepNumber: string;
  label: string;
  title: string;
  summary: string;
  points: string[];
  activeNodes: number[];
}

export interface StoryPipelineNode {
  title: string;
  detail: string;
}

export interface StoryProject {
  slug: string;
  title: string;
  status: "SHIPPED" | "COURSE PROJECT";
  badgeLabel: string;
  stack: string[];
  demoNote: string;
  pipeline: StoryPipelineNode[];
  steps: StoryStep[];
  relatedChatHref?: string;
}

export const PROJECTS: ProjectSummary[] = [
  {
    slug: "sales-prediction",
    title: "Sales Forecasting & Recommendation",
    status: "SHIPPED",
    model: "XGBoost",
    summary:
      "Seasonal demand analysis and personalised product scoring built to guide promotions, merchandising, and stock planning.",
    outcomes: [
      "Product recommendations",
      "Inventory & reorder planning",
      "Festival / seasonal campaign planner",
      "Review sentiment analysis",
    ],
    href: "/projects/sales-prediction",
  },
  {
    slug: "cbir",
    title: "CBIR White Blood Cell Image Retrieval",
    status: "SHIPPED",
    model: "VGG16 · K-Means",
    summary:
      "Content-Based Image Retrieval system that finds visually similar microscopic White Blood Cell images using extracted visual features instead of filenames or text tags.",
    outcomes: [
      "VGG16, HOG, Gabor & SIFT",
      "K-Means clustering",
      "Similarity-based retrieval",
      "Flask + SQLite app",
    ],
    href: "/projects/cbir",
  },
  {
    slug: "concierge-ai",
    title: "Concierge AI Travel Assistant",
    status: "COURSE PROJECT",
    model: "LLMs · RAG · Agents",
    summary:
      "AI-powered travel assistant that turns natural language queries into personalised, context-aware travel plans using LLMs, RAG, and multi-agent workflows.",
    outcomes: [
      "Natural language planning",
      "RAG semantic search",
      "Multi-agent handoffs",
      "Context-aware recommendations",
    ],
    href: "/projects/concierge-ai",
  },
];

export const SALES_PREDICTION_STEPS: ProjectStep[] = [
  {
    id: "analysis",
    stepNumber: "Step 1 of 3",
    label: "1. Analysis",
    title: "What drives purchases: customer behaviour analysis",
    summary:
      "Explores simulated fashion sales data to isolate how seasonality and discount depth shape demand across categories.",
    highlights: [
      "Festive months (Oct–Nov) lift ethnic wear (Women's Kurtas 1.9×, Sarees 1.8×) over an average month.",
      "Winter wear (Jackets) peaks sharply in November and December (2.4×).",
      "Higher discount depth correlates with more units sold, so offers should be personalised instead of applied to everyone.",
    ],
    image: "/projects/sales-prediction/analysis.jpg",
    imageAlt:
      "Step 1 of 3 Analysis slide showing a seasonal demand heatmap across Kurtas, Sarees, Jackets, and T-shirts alongside a discount vs units sold scatter plot.",
  },
  {
    id: "prediction",
    stepNumber: "Step 2 of 3",
    label: "2. Prediction",
    title: "Predicting what each customer is likely to buy",
    summary:
      "Applies those findings to one sample shopper (Customer A) using a scoring model combining price fit, seasonality, and discount response.",
    highlights: [
      "Ranks four matching items with illustrative match scores from 74% to 92%.",
      "Scores combine price-band alignment, October festive seasonality, and discount sensitivity.",
    ],
    image: "/projects/sales-prediction/prediction.jpg",
    imageAlt:
      "Step 2 of 3 Prediction slide showing Customer A profile mapped through a scoring model to Top 4 product recommendations from 74% to 92%.",
    profile: {
      name: "Customer A (sample profile)",
      details: [
        { label: "Recent interest", value: "Women's Kurtas" },
        { label: "Price band", value: "₹1,000–₹2,000" },
        { label: "Discount response", value: "High" },
        { label: "Shopping month", value: "October" },
      ],
    },
    recommendations: [
      { name: "Cotton Kurta Set", price: "₹1,499", score: 92 },
      { name: "Silk Blend Kurta", price: "₹1,899", score: 88 },
      { name: "Festive Palazzo Set", price: "₹1,699", score: 81 },
      { name: "Printed Dupatta", price: "₹799", score: 74 },
    ],
  },
  {
    id: "report",
    stepNumber: "Step 3 of 3",
    label: "3. Final Report",
    title: "Recommendation use case: summary report",
    summary:
      "Wraps the pipeline into three steps: Analyse, Predict, Recommend, with illustrative targets and operational playbooks.",
    highlights: [
      "1. Analyse: seasonality, discount response, price bands.",
      "2. Predict: score products for each customer.",
      "3. Recommend: surface top matches at the right time.",
    ],
    image: "/projects/sales-prediction/report.jpg",
    imageAlt:
      "Step 3 of 3 Summary Report slide showing the Analyse-Predict-Recommend flow, illustrative targets (+10% CTR, +5% AOV, -15% blanket discounts), and business usage.",
    targets: [
      { value: "+10%", label: "Click-through on recommended items" },
      { value: "+5%", label: "Average order value" },
      { value: "-15%", label: "Blanket discounts via targeted offers" },
    ],
    businessUses: [
      {
        area: "Promotions",
        detail: "Send festive offers only to likely buyers.",
      },
      {
        area: "Merchandising",
        detail: "Feature seasonal categories on the home page.",
      },
      {
        area: "Stock planning",
        detail: "Prepare inventory for predicted peaks.",
      },
    ],
  },
];

export const CBIR_PROJECT: StoryProject = {
  slug: "cbir",
  title: "CBIR White Blood Cell Image Retrieval",
  status: "SHIPPED",
  badgeLabel: "Medical Image Search",
  stack: [
    "Python",
    "Flask",
    "OpenCV",
    "VGG16",
    "HOG",
    "Gabor",
    "SIFT",
    "K-Means",
    "SQLite",
  ],
  demoNote:
    "Live Flask application and dataset walkthrough available on request during interviews.",
  pipeline: [
    {
      title: "1. Query WBC Image",
      detail: "User submits a microscopic blood cell image via the Flask UI",
    },
    {
      title: "2. Feature Extraction",
      detail: "Extracts visual descriptors using VGG16, HOG, Gabor, and SIFT",
    },
    {
      title: "3. K-Means Clustering",
      detail: "Groups visually similar cell embeddings for fast lookup",
    },
    {
      title: "4. SQLite & Retrieval",
      detail: "Ranks and returns visually similar reference images",
    },
  ],
  steps: [
    {
      id: "problem",
      stepNumber: "Step 1 of 3",
      label: "1. Business Problem",
      title: "Manual microscopic image search is slow and error-prone",
      summary:
        "Medical professionals and researchers work with large collections of microscopic blood cell images where filenames and text labels rarely capture visual morphology.",
      points: [
        "Manually scanning and comparing White Blood Cell (WBC) datasets takes significant time.",
        "Filename or keyword search fails when researchers need visually similar cell references.",
        "Creates a clear need for automated visual similarity lookup.",
      ],
      activeNodes: [0],
    },
    {
      id: "solution",
      stepNumber: "Step 2 of 3",
      label: "2. Solution & Architecture",
      title: "Multi-feature visual extraction paired with K-Means clustering",
      summary:
        "Built a Content-Based Image Retrieval (CBIR) system that indexes visual characteristics directly and serves similarity queries through a Python Flask web app backed by SQLite.",
      points: [
        "Combines deep features (VGG16) with handcrafted descriptors (HOG, Gabor filters, SIFT).",
        "Applies K-Means clustering to group visually similar images into structured clusters.",
        "Flask + OpenCV interface accepts a query image and renders ranked visual matches from SQLite.",
      ],
      activeNodes: [1, 2, 3],
    },
    {
      id: "value",
      stepNumber: "Step 3 of 3",
      label: "3. Value & Highlights",
      title: "Faster reference retrieval and scalable dataset organisation",
      summary:
        "Automating feature extraction, clustering, and similarity ranking reduces manual search effort and creates a reusable foundation for medical image repositories.",
      points: [
        "Reduces time spent manually searching large microscopic image repositories.",
        "Enables faster retrieval of visually similar medical images for research and education.",
        "Provides a scalable foundation for managing and querying growing image datasets.",
        "Demonstrates practical AI-driven automation in medical image analysis.",
      ],
      activeNodes: [0, 1, 2, 3],
    },
  ],
};

export const CONCIERGE_PROJECT: StoryProject = {
  slug: "concierge-ai",
  title: "Concierge AI Travel Assistant",
  status: "COURSE PROJECT",
  badgeLabel: "LLMs · RAG · Agents",
  stack: [
    "Python",
    "FastAPI",
    "LangChain",
    "RAG",
    "PostgreSQL pgvector",
    "Docker",
    "GitHub CI/CD",
  ],
  demoNote:
    "Separate full-stack repository; live conversational workflow available to demo during interviews.",
  relatedChatHref: "/?q=concierge-architecture",
  pipeline: [
    {
      title: "1. Natural Language Query",
      detail: "Traveler asks for a trip or destination advice conversationally",
    },
    {
      title: "2. Planner Agent",
      detail: "Decomposes constraints, dates, and preferences into sub-tasks",
    },
    {
      title: "3. RAG Semantic Search",
      detail: "Retrieves grounded travel context from pgvector embeddings",
    },
    {
      title: "4. Recommender & Plan",
      detail: "Synthesises context-aware recommendations and itinerary steps",
    },
  ],
  steps: [
    {
      id: "problem",
      stepNumber: "Step 1 of 3",
      label: "1. Business Problem",
      title: "Travel planning is fragmented across too many platforms",
      summary:
        "Travelers spend hours researching destinations, cross-checking options, and stitching itineraries together across disconnected search tabs.",
      points: [
        "Traditional keyword travel search lacks conversational memory and personal context.",
        "Information sits scattered across multiple booking and review platforms.",
        "Organising multi-step plans manually requires repetitive filtering and comparison.",
      ],
      activeNodes: [0],
    },
    {
      id: "solution",
      stepNumber: "Step 2 of 3",
      label: "2. Solution & Architecture",
      title: "Conversational concierge powered by LLMs, RAG, and agent handoffs",
      summary:
        "Designed an AI-powered travel concierge that interprets natural language requests, retrieves grounded travel knowledge via RAG, and coordinates specialised agents.",
      points: [
        "Planner agent breaks open-ended user requests into structured planning steps.",
        "RAG layer performs semantic search over PostgreSQL vector embeddings.",
        "Recommender agent ranks grounded options and assembles a coherent conversational response.",
      ],
      activeNodes: [1, 2, 3],
    },
    {
      id: "value",
      stepNumber: "Step 3 of 3",
      label: "3. Value & Highlights",
      title: "Context-aware discovery and automated multi-step planning",
      summary:
        "Brings research, semantic retrieval, and personalised itinerary synthesis into one conversational workflow.",
      points: [
        "Reduces manual effort spent on destination research and comparison.",
        "Provides conversational, context-aware travel assistance instead of static filters.",
        "Improves information discovery through semantic RAG search.",
        "Establishes an extensible multi-agent foundation for automated planning workflows.",
      ],
      activeNodes: [0, 1, 2, 3],
    },
  ],
};
