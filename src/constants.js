// ===== Site & Executive Profile Config =====
export const siteConfig = {
  fullName: "Shashikanth Hosur Ramegowda",
  shortName: "Shashikanth H R",
  role: "Senior Full-Stack & AI Engineer",
  headlineTag: "React · Node.js · GenAI & Multi-Agent Systems · Cloud",
  pageTitle:
    "Shashikanth H R — Senior Full-Stack & AI Engineer | React, Node.js, LangGraph, RAG & Cloud",
  cvFile: "/Shashikanth_Hosur_Ramegowda.pdf",
  siteUrl: "https://shashikant-hr.me",
  location: "Vilnius, Lithuania",
  workAuthShort: "Lithuanian TRP · No Visa Sponsorship Needed",
  workAuthFull:
    "Based in Vilnius, Lithuania with a valid Temporary Residence Permit (TRP) and full-time work authorization without visa sponsorship. Available immediately.",
  availability: "Immediate · Onsite (Vilnius), Hybrid or Remote",
  experienceYears: "9+",
  description:
    "Senior Full-Stack & AI Engineer with 9+ years of experience building scalable enterprise applications and production GenAI systems across healthcare, energy, banking, insurance, and retail. Expert in React, TypeScript, Node.js, Python, FastAPI, Hybrid RAG, LangGraph, MCP, Qdrant, and AWS/Kubernetes. Based in Vilnius, Lithuania with full work authorization.",
  ogImage: "/img/og-card.png",
  socialLinks: {
    linkedin: "https://www.linkedin.com/in/shashikanth-hr/",
    github: "https://github.com/shashikanth077",
  },
};

export const homeData = {
  designation: "Senior Full-Stack & AI Engineer",
  bio: siteConfig.description,
};

export const contactInfo = {
  email: "shashikanth033@gmail.com",
  phone: "+370 60945446",
  phoneHref: "tel:+37060945446",
  location: "Vilnius, Lithuania (EU)",
};

// ===== Quantified Key Achievements =====
export const impactMetrics = [
  {
    value: "80",
    prefix: "~",
    suffix: "%",
    title: "Lower Translation Spend",
    detail:
      "Replaced 4 legacy TMS platforms across 25+ microservices with a LangGraph, MCP & COMET consensus evaluation pipeline.",
  },
  {
    value: "40",
    prefix: "",
    suffix: "%",
    title: "Fewer Release Defects",
    detail:
      "Hardened CI/CD delivery across GitHub Actions, GitLab, Docker & Kubernetes with automated smoke and boundary validation.",
  },
  {
    value: "30",
    prefix: "",
    suffix: "%",
    title: "Efficiency & Throughput Gain",
    detail:
      "Accelerated delivery via Micro-Frontend team decoupling, backend API tuning, and AI-assisted engineering workflows.",
  },
  {
    value: "15",
    prefix: "",
    suffix: "+",
    title: "Enterprise Systems Shipped",
    detail:
      "9+ years delivering production software across Healthcare, Energy, Banking, Insurance & Retail while mentoring 5+ engineers.",
  },
];

// ===== Core Engineering Capabilities =====
export const engineeringPillars = [
  {
    index: "01",
    title: "Agentic AI, Hybrid RAG & LLM Evaluation",
    badge: "LangGraph · MCP · Qdrant",
    text: "Production Python AI services on FastAPI and Pydantic — combining dense + keyword Qdrant retrieval, multi-agent LangGraph orchestration, Model Context Protocol (MCP) tools, COMET consensus scoring, and PII/prompt-injection guardrails.",
  },
  {
    index: "02",
    title: "Scalable Frontend & Micro-Frontend Architecture",
    badge: "React · TypeScript · Redux",
    text: "High-density operational interfaces and independently deployable Micro-Frontends built with React, TypeScript, Redux Toolkit, Redux-Saga, and Module Federation — enabling parallel multi-team releases without UI regressions.",
  },
  {
    index: "03",
    title: "Event-Driven Backends & Real-Time Data",
    badge: "Node.js · GraphQL · Kafka",
    text: "Resilient microservices and API gateways using Node.js, Express, GraphQL, Apache Kafka, KSQL, RabbitMQ, PostgreSQL, MongoDB, Redis, and Elasticsearch for real-time streaming and transactional workloads.",
  },
  {
    index: "04",
    title: "Cloud Infrastructure, CI/CD & Technical Leadership",
    badge: "AWS · K8s · Terraform",
    text: "Containerized deployments on AWS and Azure with Docker, Kubernetes, Terraform, and Datadog/Grafana observability — paired with hands-on mentoring, architecture reviews, and predictable Agile sprint execution.",
  },
];

// ===== Flagship Case Studies + Interactive 4-Stage Architecture Blueprints =====
export const flagshipSystems = [
  {
    id: "translation-agent",
    index: "01",
    category: "GenAI & Multi-Agent Systems",
    filterGroup: "ai",
    client: "Wipro (formerly HARMAN Connected Services)",
    date: "2024 – 2026",
    role: "Principal Engineer",
    title: "Multi-Agent Translation & LLM Quality Platform",
    metricBadge: "~80% Cost Reduction · 25+ Microservices",
    summary:
      "Architected an enterprise NMT + LLM translation and evaluation platform on LangGraph and LangSmith with MCP tool integration — consolidating and replacing four legacy TMS systems across 25+ microservices.",
    highlights: [
      "Replaced 4 legacy Translation Management Systems across 25+ distributed microservices via standardized MCP tool interfaces",
      "Orchestrated stateful multi-agent NMT + LLM workflows using LangGraph with full trace observability in LangSmith",
      "Engineered multimodel consensus scoring (COMET, semantic accuracy, fluency) for automated LLM output evaluation",
      "Delivered ~80% reduction in enterprise translation costs while improving consistency and turnaround speed",
    ],
    tech: [
      "Python",
      "LangGraph",
      "LangSmith",
      "MCP",
      "OpenAI / Claude",
      "COMET Eval",
      "FastAPI",
      "Microservices",
    ],
    flowSteps: [
      {
        step: "01",
        node: "MCP Gateway",
        sub: "25+ Microservices",
        protocol: "MCP Tool Calls · Typed Schemas",
        detail:
          "Unified localization requests from 25+ product microservices through Model Context Protocol (MCP) adapters, retiring 4 siloed legacy TMS integrations.",
      },
      {
        step: "02",
        node: "LangGraph Agents",
        sub: "NMT + LLM Routing",
        protocol: "Stateful Graph · Context & Glossary",
        detail:
          "Coordinated multi-agent workflows combining domain glossary injection, neural machine translation, and LLM refinement with deterministic retry edges.",
      },
      {
        step: "03",
        node: "Consensus Judge",
        sub: "COMET + Fluency",
        protocol: "Multimodel Scoring Rubric",
        detail:
          "Evaluated outputs across multiple models using COMET scores, semantic fidelity, and fluency checks to auto-certify high-confidence translations.",
      },
      {
        step: "04",
        node: "LangSmith Ops",
        sub: "~80% Lower Cost",
        protocol: "Trace Telemetry · Cost Governance",
        detail:
          "Monitored token spend, latency percentiles, and evaluation drift in LangSmith — driving ~80% cost savings across enterprise localization pipelines.",
      },
    ],
  },
  {
    id: "clinical-rag",
    index: "02",
    category: "Healthcare AI & Hybrid RAG",
    filterGroup: "ai",
    client: "Wipro (formerly HARMAN Connected Services)",
    date: "2024 – 2026",
    role: "Principal Engineer",
    title: "Agentic Clinical Trial Protocol RAG Assistant",
    metricBadge: "Hybrid Qdrant Search · Safety Guardrails",
    summary:
      "Built a Python agentic RAG assistant for clinical trial protocol libraries using FastAPI, OpenAI embeddings, and Qdrant — returning section-grounded, citation-backed answers protected by healthcare LLM guardrails.",
    highlights: [
      "Engineered chunked PDF ingestion preserving protocol hierarchy for precise section-level clinical retrieval",
      "Combined dense OpenAI vector embeddings with lexical keyword search in Qdrant for high-recall hybrid retrieval",
      "Enforced PII detection, jailbreak defense, and prompt-injection guardrails directly at the LLM call boundary",
      "Reduced manual protocol searches while preserving mandatory human-in-the-loop review for all clinical decisions",
    ],
    tech: [
      "Python",
      "FastAPI",
      "Pydantic",
      "Qdrant",
      "OpenAI Embeddings",
      "Hybrid RAG",
      "LLM Guardrails",
      "React",
    ],
    flowSteps: [
      {
        step: "01",
        node: "PDF Ingestion",
        sub: "Section-Aware Chunks",
        protocol: "Structured Clinical Parser",
        detail:
          "Ingested lengthy clinical trial protocols into section-aligned chunks tagged with study phase, eligibility criteria, and page provenance.",
      },
      {
        step: "02",
        node: "Hybrid Qdrant",
        sub: "Dense + Keyword",
        protocol: "OpenAI Embeddings + Lexical Match",
        detail:
          "Fused semantic vector similarity with exact keyword matching in Qdrant so medical codes, dosages, and protocol clauses resolve accurately.",
      },
      {
        step: "03",
        node: "Guardrail Shield",
        sub: "PII & Injection Filter",
        protocol: "FastAPI · Pydantic Policy Layer",
        detail:
          "Intercepted prompts and completions at the LLM boundary to redact PII, block prompt-injection attempts, and enforce source-only grounding.",
      },
      {
        step: "04",
        node: "Cited Review UI",
        sub: "Human-in-the-Loop",
        protocol: "Traceable Section Citations",
        detail:
          "Delivered inline protocol citations for rapid verification, cutting manual lookup effort while keeping clinicians in full control.",
      },
    ],
  },
  {
    id: "clinical-platform",
    index: "03",
    category: "Healthcare Enterprise Platform",
    filterGroup: "enterprise",
    client: "Wipro (formerly HARMAN Connected Services)",
    date: "2024 – 2026",
    role: "Principal Engineer",
    title: "Clinical Trial Rules Engine & Micro-Frontend Platform",
    metricBadge: "Parallel Multi-Team Delivery · RabbitMQ",
    summary:
      "Architected a full-stack clinical trial platform on React, Redux Toolkit, Redux-Saga, Node.js, RabbitMQ, and MongoDB — leading a Micro-Frontend architecture that unlocked independent deployments across parallel teams.",
    highlights: [
      "Designed Micro-Frontend shell and module boundaries enabling parallel development and independent team releases",
      "Directed event-driven Node.js microservices integrated with RabbitMQ for asynchronous clinical data processing",
      "Built complex clinical business-rule validation workflows across React frontends, Express APIs, and MongoDB",
      "Mentored engineers through architecture reviews, sprint planning, and GitLab / Docker / Kubernetes CI/CD",
    ],
    tech: [
      "React",
      "Redux Toolkit",
      "Redux-Saga",
      "Micro-Frontends",
      "Node.js",
      "RabbitMQ",
      "MongoDB",
      "Kubernetes",
    ],
    flowSteps: [
      {
        step: "01",
        node: "Micro-Frontends",
        sub: "Parallel Team Apps",
        protocol: "React · Redux Toolkit / Saga",
        detail:
          "Split domain workspaces into independently deployed micro-frontends so multiple squads could ship clinical features without release bottlenecks.",
      },
      {
        step: "02",
        node: "Rules Engine API",
        sub: "Node.js · Express",
        protocol: "REST · Schema Validation",
        detail:
          "Executed complex clinical study validation rules and cross-field checks with deterministic error reporting and audit trails.",
      },
      {
        step: "03",
        node: "RabbitMQ Bus",
        sub: "Async Event Queue",
        protocol: "AMQP · Durable Workers",
        detail:
          "Offloaded batch clinical data ingestion, downstream notifications, and rule recalculations onto resilient RabbitMQ consumers.",
      },
      {
        step: "04",
        node: "MongoDB & K8s",
        sub: "Clinical Data & CI/CD",
        protocol: "Docker · Kubernetes · GitLab",
        detail:
          "Stored flexible study documents in MongoDB with automated container builds, health probes, and zero-downtime Kubernetes rollouts.",
      },
    ],
  },
  {
    id: "ibm-enterprise",
    index: "04",
    category: "Energy, Banking & Insurance",
    filterGroup: "finance",
    client: "IBM India Private Limited",
    date: "2021 – 2024",
    role: "Senior System Analyst",
    title: "National Grid Balancing, IFRS 17 & Wealth Platforms",
    metricBadge: "3 Regulated Platforms · Real-Time Kafka",
    summary:
      "Delivered three mission-critical systems at IBM: the Open Balancing Platform for National Grid, an IFRS 17 real-time insurance data streaming platform, and an Investor Advisory banking portal on AWS.",
    highlights: [
      "Open Balancing Platform (National Grid): real-time energy demand–supply balancing using React, TypeScript, Node.js, GraphQL & Amazon S3",
      "IFRS 17 Data Platform: high-throughput insurance event streaming with React, TypeScript, Node.js, Apache Kafka & KSQL microservices",
      "Investor Advisory Portal: portfolio management workflows and interactive banking dashboards with React, Material UI, Express & PostgreSQL",
      "Provisioned and validated AWS environments using Docker, Kubernetes, Terraform & GitHub workflows; mentored 5+ developers",
    ],
    tech: [
      "React",
      "TypeScript",
      "Node.js",
      "GraphQL",
      "Apache Kafka",
      "KSQL",
      "PostgreSQL",
      "AWS / Terraform",
    ],
    flowSteps: [
      {
        step: "01",
        node: "Operator UIs",
        sub: "Grid & Finance Apps",
        protocol: "React · TypeScript · Redux",
        detail:
          "Engineered responsive telemetry views for National Grid balancing operators, IFRS 17 actuaries, and banking wealth advisors.",
      },
      {
        step: "02",
        node: "GraphQL & REST",
        sub: "Node.js Gateways",
        protocol: "Typed Schemas · Auth Policies",
        detail:
          "Aggregated live operational series, portfolio positions, and compliance reports behind low-latency GraphQL and REST services.",
      },
      {
        step: "03",
        node: "Kafka & KSQL",
        sub: "Streaming Pipeline",
        protocol: "Event-Driven Microservices",
        detail:
          "Processed continuous insurance accounting streams and grid balancing events in real time via Apache Kafka topics and KSQL.",
      },
      {
        step: "04",
        node: "AWS & Terraform",
        sub: "Postgres · S3 · K8s",
        protocol: "IaC · Automated Workflows",
        detail:
          "Persisted records in PostgreSQL and Amazon S3 on AWS clusters managed with Terraform, Docker, Kubernetes, and GitHub CI.",
      },
    ],
  },
  {
    id: "sonata-commerce",
    index: "05",
    category: "Retail & Serverless Commerce",
    filterGroup: "commerce",
    client: "Sonata Software Limited",
    date: "2019 – 2021",
    role: "Senior System Analyst",
    title: "MFL Booking Engine & Serverless GraphQL Platform",
    metricBadge: "40% Fewer Deploy Defects · AWS Serverless",
    summary:
      "Led full-stack delivery of the MFL Booking e-commerce platform and serverless multi-client microservices for two enterprise retail accounts — accelerating order processing via Redis, Elasticsearch, and AWS AppSync.",
    highlights: [
      "Accelerated order-processing speed through React UI workflow optimization, Redis caching, and Elasticsearch query tuning",
      "Designed serverless microservices on Node.js, AWS Lambda, AWS AppSync (GraphQL), RDS MySQL, and S3 across web and mobile",
      "Led end-to-end delivery for two enterprise clients across requirements, UAT, stakeholder sign-off, and Agile sprints",
      "Cut post-deployment defects by 40% via GitHub CI/CD automation and smoke test gates",
    ],
    tech: [
      "React",
      "Redux",
      "Node.js",
      "AWS Lambda",
      "AppSync GraphQL",
      "Redis",
      "Elasticsearch",
      "RDS MySQL",
    ],
    flowSteps: [
      {
        step: "01",
        node: "Commerce Clients",
        sub: "Web & Mobile UI",
        protocol: "React · Redux · Webpack",
        detail:
          "Streamlined high-volume vendor booking and purchase-order workflows for responsive multi-device retail operations.",
      },
      {
        step: "02",
        node: "AppSync & Lambda",
        sub: "Serverless Edge",
        protocol: "GraphQL · Node.js · Express",
        detail:
          "Orchestrated elastic serverless APIs with AWS AppSync and Node.js Lambda alongside core Express REST endpoints.",
      },
      {
        step: "03",
        node: "Redis & Search",
        sub: "Hot Cache + Catalog",
        protocol: "Redis · Elasticsearch",
        detail:
          "Served sub-second inventory availability and catalog filtering by pairing Redis hot-key caching with Elasticsearch indices.",
      },
      {
        step: "04",
        node: "RDS & Smoke CI",
        sub: "40% Fewer Defects",
        protocol: "MySQL · S3 · GitHub CI/CD",
        detail:
          "Guaranteed transactional order integrity in RDS MySQL while automated CI smoke suites prevented regressions before release.",
      },
    ],
  },
];

// ===== Open-Source Live Proof: ToolNest Ecosystem =====
export const toolnestShowcase = [
  {
    code: "AI ATLAS",
    badge: "17 Live Tracks · Fraud Lab",
    title: "Interactive AI & LLM Engineering Curriculum",
    description:
      "Hands-on interactive tracks with verified Python/NumPy outputs and animated diagrams — spanning ML, Neural Networks, GenAI, Agentic AI, Building with Claude, LangChain/LangGraph/RAG, and a live streaming Fraud Detection simulator.",
    highlights: ["LangGraph & RAG", "Building with Claude", "Live Fraud Sim"],
    href: "/tools/ai/",
  },
  {
    code: "CLOUD LAB",
    badge: "82 AWS Concepts · 4 Simulators",
    title: "AWS Architecture Maps & Policy Simulators",
    description:
      "Interactive cloud engineering workspace modeling a full React/Node/MySQL stack across 6 growth stages — complete with a live IAM Policy Evaluator, VPC CIDR Subnet Planner, and Target-Tracking Auto-Scaling Lab.",
    highlights: ["IAM Policy Engine", "VPC CIDR Planner", "Scale Simulator"],
    href: "/tools/cloud/",
  },
  {
    code: "55 TOOLS",
    badge: "Vite 7 · React 19 · Module Federation",
    title: "Browser-First Privacy Utility Platform",
    description:
      "Micro-frontend suite uniting 4 federated remotes (shell, utility, PDF, image) for PDF manipulation, image conversion, JWT/JSON inspection, QR/barcodes, and calculators — 100% client-side with zero server uploads.",
    highlights: ["Module Federation", "Zero Uploads", "55 Prerendered Routes"],
    href: "/tools/",
  },
  {
    code: "HANDBOOKS",
    badge: "Node.js & Redis Internals",
    title: "Visual Systems & Runtime Handbooks",
    description:
      "Production engineering guides covering Node.js event-loop internals, streams, API scaling, and Redis caching topologies — every concept paired with a hand-authored animated system diagram.",
    highlights: ["Node.js Runtime", "Redis Topologies", "Animated Diagrams"],
    href: "/tools/resources/",
  },
];

// ===== Career Timeline =====
export const careerTimeline = [
  {
    company: "Wipro (formerly HARMAN Connected Services)",
    location: "Bengaluru, India",
    role: "Principal Engineer — Healthcare IT",
    date: "Oct 2024 – Aug 2026",
    highlight: "~80% translation cost cut · 25+ microservices",
    description:
      "Built an agentic clinical trial protocol RAG assistant (FastAPI, OpenAI embeddings, Qdrant, PII/injection guardrails) and a multi-agent LangGraph + MCP translation quality platform with COMET consensus scoring (~80% lower cost across 25+ microservices). Architected a React Micro-Frontend clinical platform and RabbitMQ/Node.js microservices.",
    tags: [
      "LangGraph",
      "LangSmith",
      "MCP",
      "FastAPI",
      "Qdrant RAG",
      "React Micro-FE",
      "Node.js",
      "RabbitMQ",
      "Kubernetes",
    ],
  },
  {
    company: "IBM India Private Limited",
    location: "Bengaluru, India",
    role: "Senior System Analyst — Energy, Insurance & Banking",
    date: "Sep 2021 – Oct 2024",
    highlight: "3 enterprise platforms · 5+ devs mentored",
    description:
      "Delivered National Grid's Open Balancing Platform (React, TypeScript, Node.js, GraphQL, S3), the IFRS 17 insurance streaming platform (Kafka, KSQL, microservices), and an Investor Advisory banking portal (PostgreSQL, Material UI). Managed AWS deployments with Docker, Kubernetes & Terraform and mentored 5+ engineers.",
    tags: [
      "React",
      "TypeScript",
      "Node.js",
      "GraphQL",
      "Apache Kafka",
      "KSQL",
      "PostgreSQL",
      "AWS",
      "Terraform",
    ],
  },
  {
    company: "Sonata Software Limited",
    location: "Bengaluru, India",
    role: "Senior System Analyst — Retail & E-Commerce",
    date: "Jan 2019 – Sep 2021",
    highlight: "40% fewer deploy defects · 2 enterprise clients",
    description:
      "Managed full-stack delivery of the MFL Booking e-commerce platform (React, Redux, Node.js, Redis, Elasticsearch) and designed serverless microservices using AWS Lambda, RDS MySQL, AppSync GraphQL, and S3. Drove GitHub CI/CD and automated smoke testing.",
    tags: [
      "React",
      "Node.js",
      "AWS Lambda",
      "AppSync GraphQL",
      "Redis",
      "Elasticsearch",
      "RDS MySQL",
    ],
  },
  {
    company: "Cryptograph Technologies Pvt. Ltd",
    location: "Bengaluru, India",
    role: "Senior Software Developer — Enterprise Technology",
    date: "Jun 2018 – Jan 2019",
    highlight: "Legacy modernization · IBM Cloud",
    description:
      "Developed and modernized the enterprise Vendor Inquiry Tool using PHP, CodeIgniter, MySQL, and JavaScript — improving vendor data accessibility, reducing technical debt, and deploying on IBM Cloud.",
    tags: ["PHP", "CodeIgniter", "MySQL", "JavaScript", "IBM Cloud"],
  },
  {
    company: "Theorem",
    location: "Bengaluru, India",
    role: "Software Engineer — Digital Marketing Platforms",
    date: "Aug 2016 – Jun 2018",
    highlight: "Enterprise campaign automation",
    description:
      "Engineered scalable web modules, RESTful APIs, and responsive campaign management interfaces using Laravel, PHP, MySQL, and JavaScript across Agile Scrum two-week release cycles.",
    tags: ["Laravel", "PHP", "JavaScript", "MySQL", "REST APIs", "Agile Scrum"],
  },
];

// ===== Education & Credentials =====
export const educationData = [
  {
    degree: "Master’s in Engineering of Artificial Intelligence",
    status: "In Progress",
    period: "2026 – Present",
    institution: "VILNIUS TECH (Vilnius Gediminas Technical University)",
    location: "Vilnius, Lithuania",
  },
  {
    degree: "Bachelor of Engineering in Computer Science",
    status: "Graduated",
    period: "2009 – 2013",
    institution: "Visvesvaraya Technological University (VTU)",
    location: "Karnataka, India",
  },
];

export const languagesData = [
  { language: "English", level: "C1 Proficient" },
  { language: "Kannada", level: "Native" },
  { language: "Lithuanian", level: "A1 Elementary" },
];

// ===== Categorized Technical Matrix =====
export const techStack = [
  {
    category: "LLM & Agentic AI",
    domain: "ai",
    items: [
      "LangGraph",
      "LangSmith",
      "LangChain",
      "Model Context Protocol (MCP)",
      "Hybrid RAG",
      "Qdrant Vector Search",
      "OpenAI API",
      "Claude API",
      "COMET / LLM Evaluation",
      "LLM Guardrails (PII & Injection)",
      "FastAPI",
      "Pydantic",
    ],
  },
  {
    category: "Frontend & Architecture",
    domain: "frontend",
    items: [
      "React.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Redux Toolkit",
      "Redux-Saga",
      "Micro-Frontends",
      "Module Federation",
      "Next.js",
      "Material UI",
      "Webpack / Vite",
      "HTML5 & CSS3 / SCSS",
    ],
  },
  {
    category: "Backend & APIs",
    domain: "backend",
    items: [
      "Node.js",
      "Express.js",
      "Python",
      "GraphQL (Apollo / AppSync)",
      "RESTful API Design",
      "Microservices",
      "Event-Driven Architecture",
      "PHP",
      "Laravel",
      "CodeIgniter",
    ],
  },
  {
    category: "Data, Search & Messaging",
    domain: "backend",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Elasticsearch",
      "Qdrant",
      "Apache Kafka",
      "KSQL",
      "RabbitMQ",
    ],
  },
  {
    category: "Cloud, DevOps & Observability",
    domain: "cloud",
    items: [
      "AWS (Lambda, S3, RDS, AppSync)",
      "Microsoft Azure",
      "Docker",
      "Kubernetes",
      "Terraform",
      "GitHub Actions",
      "GitLab CI/CD",
      "Datadog",
      "Splunk",
      "Grafana",
    ],
  },
  {
    category: "AI-Assisted Engineering & Practices",
    domain: "ai",
    items: [
      "Claude Code",
      "Cursor",
      "GitHub Copilot",
      "System Design",
      "API Governance",
      "Automated Smoke Testing",
      "Agile / Scrum Leadership",
      "Code Reviews & Mentoring",
    ],
  },
];

// ===== Public GitHub Source Repositories (Inspectable Code) =====
export const openSourceRepos = [
  {
    name: "DevFlowAI",
    lang: "Python · LangGraph",
    badge: "9-Agent StateGraph · Docker",
    description:
      "Autonomous multi-agent software engineering platform: 9 specialized AI agents orchestrated by a LangGraph StateGraph analyze requirements, inspect repositories, author code, and run tests in an isolated Docker sandbox.",
    tags: ["LangGraph", "MCP", "Multi-Agent", "Docker Sandbox", "Python"],
    url: "https://github.com/shashikanth077/DevFlowAI",
  },
  {
    name: "smartpdf-bedrock-assistant",
    lang: "Python · FastAPI · AWS",
    badge: "Amazon Bedrock RAG",
    description:
      "Cloud-native PDF intelligence assistant built with React, Python FastAPI, Amazon S3/EC2, and Amazon Bedrock — delivering natural-language Q&A grounded in uploaded documents with inline source citations.",
    tags: ["Amazon Bedrock", "FastAPI", "RAG", "React", "AWS S3"],
    url: "https://github.com/shashikanth077/smartpdf-bedrock-assistant",
  },
  {
    name: "multimodal-privacy-detection",
    lang: "Python · Multimodal AI",
    badge: "Policy Guardrails & PII",
    description:
      "Multimodal privacy risk framework analyzing both text and images to detect sensitive disclosures, track cumulative cross-post leakage, and apply policy-constrained rules for explainable risk scoring.",
    tags: ["Multimodal AI", "PII Detection", "Policy Engine", "Explainable AI"],
    url: "https://github.com/shashikanth077/multimodal-privacy-detection",
  },
  {
    name: "AI-chat-application",
    lang: "TypeScript · FastAPI",
    badge: "Streaming RAG Workspace",
    description:
      "Full-stack conversational RAG workspace streaming responses from a Python FastAPI + SQLAlchemy backend to a React + TypeScript UI with persistent threads and vector-cited document answers.",
    tags: ["React", "TypeScript", "FastAPI", "Vector DB", "Streaming"],
    url: "https://github.com/shashikanth077/AI-chat-application",
  },
  {
    name: "Transformers-NLP",
    lang: "Python · PyTorch",
    badge: "10-Model NLP Benchmark",
    description:
      "Experimental NLP architecture study benchmarking 10 sentiment classifiers side by side — comparing classical TF-IDF baselines, a custom BiLSTM, and three fine-tuned Transformer models.",
    tags: ["PyTorch", "Transformers", "BiLSTM", "NLP Evaluation"],
    url: "https://github.com/shashikanth077/Transformers-NLP",
  },
  {
    name: "adult-income-ml-pipeline",
    lang: "Python · scikit-learn",
    badge: "Leak-Free ML & Fairness",
    description:
      "Rigorous, leak-free tabular ML pipeline demonstrating data hygiene, documented feature engineering, cross-validated model comparison, single held-out testing, fairness auditing, and experiment logging.",
    tags: ["scikit-learn", "Fairness Audit", "Cross-Validation", "MLOps Hygiene"],
    url: "https://github.com/shashikanth077/adult-income-ml-pipeline",
  },
];

// ===== Executive Technical & Hiring Q&A Brief =====
export const executiveFaq = [
  {
    id: "cost-cut",
    question:
      "How did the LangGraph + MCP platform reduce enterprise translation spend by ~80%?",
    tag: "GenAI Architecture",
    answer:
      "Four legacy TMS systems across 25+ microservices were consolidated behind standardized Model Context Protocol (MCP) tool schemas. Stateful LangGraph workflows injected domain glossaries into NMT + LLM passes, while multimodel consensus scoring (COMET, semantic accuracy, and fluency) automatically certified high-confidence segments and routed only low-confidence edge cases for review — tracked end to end in LangSmith.",
  },
  {
    id: "rag-safety",
    question:
      "How do you prevent hallucinations and PII leaks in regulated clinical RAG?",
    tag: "RAG & Guardrails",
    answer:
      "Three layers work together: (1) section-aware PDF chunking paired with Qdrant hybrid retrieval (OpenAI dense vectors + lexical keyword matching) so exact clinical codes and dosages are never smoothed away; (2) FastAPI/Pydantic guardrails at the LLM boundary enforcing PII redaction, jailbreak defense, and prompt-injection filtering; and (3) mandatory section citations so clinicians verify every answer before acting.",
  },
  {
    id: "micro-fe",
    question:
      "How do you structure React Micro-Frontends so parallel teams ship without regressions?",
    tag: "Frontend Systems",
    answer:
      "Each domain squad owns an independently deployable remote bound by a minimal typed shell contract (navigation, theme tokens, notifications) and isolated Redux Toolkit state slices — the same Module Federation pattern you can inspect live in ToolNest's 4 federated apps (/tools/). Automated CI smoke suites verify contract compatibility before release, cutting post-deployment defects by 40%.",
  },
  {
    id: "eu-auth",
    question:
      "What is your work authorization in Europe, location, and notice period?",
    tag: "Hiring & Mobility",
    answer:
      "I am based in Vilnius, Lithuania with a valid Lithuanian Temporary Residence Permit (TRP) providing full-time work authorization in Lithuania without visa sponsorship. I am available immediately for Vilnius onsite, hybrid, or remote engineering roles across Europe and globally.",
  },
  {
    id: "ownership-split",
    question:
      "Where do you contribute strongest — Frontend, Backend, or Applied AI?",
    tag: "Role Fit",
    answer:
      "End-to-end vertical ownership: 9+ years shipping high-density React/TypeScript interfaces and distributed Node.js/GraphQL/Kafka backends in regulated industries, now combined with production Python/FastAPI/LangGraph/Qdrant AI services and ongoing Master's research in Artificial Intelligence at VILNIUS TECH.",
  },
];
