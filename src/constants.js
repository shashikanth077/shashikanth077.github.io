// ===== Site Config =====
export const siteConfig = {
  fullName: "Shashikanth Hosur Ramegowda",
  shortName: "Shashikanth H R",
  pageTitle: "Shashikanth H R — Full-Stack Software Engineer",
  cvFile: "/Shashikanth_Hosur_Ramegowda.pdf",
  siteUrl: "https://shashikant-hr.me",
  description:
    "Full-stack software engineer with 10+ years of experience building scalable web applications and practical AI systems. Experienced in React, Node.js, TypeScript, Python, FastAPI, and modern cloud technologies.",
  ogImage: "/img/hero/portrait-clean.png",
  socialLinks: {
    linkedin: "https://www.linkedin.com/in/shashikanth-hr/",
    github: "https://github.com/shashikanth077",
  },
};

// ===== Profile Metadata (used by SEO schema) =====
export const homeData = {
  designation: "Full-Stack Software Engineer",
  bio: "Full-stack software engineer with 10+ years of experience building scalable web applications, reliable backend services, and practical AI-powered solutions. Experienced with React, Node.js, TypeScript, Python, FastAPI, and modern cloud technologies.",
};

// ===== Contact =====
export const contactInfo = {
  email: "shashikanth033@gmail.com",
};

// ===== Impact Metrics (Profile strip) =====
export const impactMetrics = [
  { value: "10", suffix: "+", label: "Years building & shipping production software" },
  { value: "5", suffix: "", label: "Enterprise domains: healthcare, energy, banking, insurance & retail" },
  { value: "30", suffix: "%", label: "Faster delivery via AI-assisted engineering workflows" },
  { value: "55", suffix: "+", label: "Open browser utilities & 20 interactive labs on ToolNest" },
];

// ===== Engineering Pillars =====
export const engineeringPillars = [
  {
    index: "01",
    title: "Full-Stack Architecture",
    metric: "Micro-FE & Microservices",
    text: "End-to-end delivery across React, Redux Toolkit, TypeScript, Node.js, GraphQL, REST, PostgreSQL, MySQL, and MongoDB — designed for parallel teams and long-term maintainability.",
  },
  {
    index: "02",
    title: "Practical AI & RAG",
    metric: "FastAPI · LangGraph",
    text: "Typed Python AI services with FastAPI, Pydantic, LangChain, and LangGraph — focused on grounded retrieval, explicit state orchestration, and human-in-the-loop reliability.",
  },
  {
    index: "03",
    title: "Cloud & Delivery Discipline",
    metric: "AWS · K8s · CI/CD",
    text: "Containerised deployments with Docker and Kubernetes, cloud workflows across AWS and Azure, and automated smoke testing that keeps releases predictable.",
  },
  {
    index: "04",
    title: "Technical Leadership",
    metric: "5+ engineers mentored",
    text: "Architecture reviews, sprint planning, stakeholder alignment, and mentoring engineers to raise code quality and accelerate team throughput.",
  },
];

// ===== Selected Enterprise Work =====
export const portfolioData = [
  {
    category: "Healthcare IT",
    client: "Wipro (formerly Harman Connected Services)",
    date: "2024 – 2026",
    title: "Clinical Trial Business Rules Engine",
    role: "Principal Engineer",
    tech: [
      "React",
      "Redux Toolkit",
      "Node.js",
      "MongoDB",
      "Micro-Frontend",
      "RAG",
      "LangChain",
      "LangGraph",
      "Agentic AI",
      "Python",
      "FastAPI",
      "Pydantic",
      "Docker",
      "Kubernetes",
    ],
    description: [
      "Architected a full-stack clinical trial business rules engine using React, Redux Toolkit, Node.js, and MongoDB, improving data accuracy for healthcare IT operations.",
      "Extended the clinical trial platform with Python-based retrieval-augmented generation using FastAPI, Pydantic, LangChain, and LangGraph, connecting domain knowledge to agentic workflows for grounded search, reasoning, and business-rule assistance. Enabled parallel deployments across 3 independent teams through a Micro-Frontend architecture and drove CI/CD with GitLab, Docker, and Kubernetes.",
    ],
    highlights: [
      "Reduced development time by 30% using AI-assisted tooling (Cursor, Claude, Copilot)",
      "Applied RAG with LangChain and LangGraph to support grounded clinical workflows",
      "Built typed Python AI APIs with FastAPI and Pydantic validation",
      "Designed agentic AI flows with explicit state and controlled tool orchestration",
      "Enabled parallel deployments across 3 independent teams via Micro-Frontend",
      "Drove reliable CI/CD pipelines with GitLab, Docker & Kubernetes",
      "Mentored developers through code reviews, sprint planning, and technical design",
    ],
  },
  {
    category: "Enterprise Applications",
    client: "IBM India Private Limited",
    date: "2021 – 2024",
    title: "Vendor Enquiry Portal",
    role: "Senior System Analyst",
    tech: ["PHP", "CodeIgniter", "MySQL", "JavaScript", "REST APIs"],
    description: [
      "Built and enhanced an IBM vendor enquiry portal using PHP, CodeIgniter, MySQL, JavaScript, and REST APIs, giving business users a reliable workflow for vendor enquiries and responses.",
      "Improved maintainability by structuring reusable CodeIgniter modules, validating enquiry data at the application boundary, and optimising MySQL-backed workflows for day-to-day enterprise operations.",
    ],
    highlights: [
      "Delivered a PHP and CodeIgniter portal for vendor enquiry management",
      "Designed MySQL-backed enquiry and response workflows",
      "Improved maintainability through reusable application modules",
      "Supported enterprise users with reliable REST-integrated workflows",
    ],
  },
  {
    category: "Energy, Banking & Insurance",
    client: "IBM India Private Limited",
    date: "2021 – 2024",
    title: "Enterprise Platforms — Energy, Banking & Insurance",
    role: "Senior System Analyst",
    tech: [
      "React",
      "Redux Toolkit",
      "Node.js",
      "GraphQL",
      "TypeScript",
      "Kafka",
      "Microservices",
      "MySQL",
    ],
    description: [
      "Developed the Open Balancing Platform (React, Redux Toolkit, Node.js, GraphQL, TypeScript) enabling real-time energy demand-supply balancing across energy grids.",
      "Built the IFRS 17 Data Platform (React, Node.js, TypeScript, Kafka, Microservices) delivering real-time data streaming and scalable insurance data processing. Delivered the Investor Advisory Portal (React, Node.js, Express.js, MySQL) providing portfolio management dashboards for a banking client.",
    ],
    highlights: [
      "3 major platforms: energy grid balancing, insurance data, investment advisory",
      "Real-time streaming with Kafka and Microservices architecture",
      "Built with React, Node.js, GraphQL, TypeScript, and MySQL",
      "Mentored 5 developers through Agile ceremonies and code reviews",
    ],
  },
  {
    category: "Retail & E-Commerce",
    client: "Sonata Software Limited",
    date: "2019 – 2021",
    title: "MFL Booking E-Commerce Platform",
    role: "Senior System Analyst",
    tech: [
      "React",
      "Redux",
      "Node.js",
      "Express.js",
      "PHP",
      "REST APIs",
      "Azure CI/CD",
    ],
    description: [
      "Managed full-stack development of Sonata's MFL Booking e-commerce platform using React, Redux, Node.js, Express.js, PHP, and REST APIs, enabling real-time vendor inventory and purchase order management.",
      "Improved order processing speed through React UI enhancements, Node.js optimization, and API performance tuning. Enhanced automated smoke testing and CI/CD pipelines.",
    ],
    highlights: [
      "Real-time vendor inventory and purchase order management",
      "Improved order processing speed via UI + API optimization",
      "Managed end-to-end delivery for two enterprise clients",
      "Reduced post-deployment defects through CI/CD improvements",
    ],
  },
];

// ===== ToolNest Public Build Showcase =====
export const toolnestShowcase = [
  {
    code: "TOOLS",
    title: "Browser-First Utility Suite",
    description:
      "55 privacy-first tools for PDFs, images, QR codes, developer encoding, and calculators — executed 100% client-side with zero server uploads.",
    href: "/tools/",
  },
  {
    code: "AI",
    title: "AI Atlas — Interactive Tracks",
    description:
      "17 hands-on tracks spanning Python, maths, ML, neural networks, GenAI, agentic systems, LangGraph & RAG, and an end-to-end fraud detection lab.",
    href: "/tools/ai/",
  },
  {
    code: "CLOUD",
    title: "Cloud Lab — AWS Architecture",
    description:
      "Interactive AWS architecture maps, IAM policy evaluator, VPC CIDR subnet planner, and auto-scaling simulator modeled around a real commerce stack.",
    href: "/tools/cloud/",
  },
  {
    code: "DOCS",
    title: "Engineering Handbooks",
    description:
      "Interactive Node.js and Redis concept guides pairing production trade-offs, interview angles, and hand-authored animated system diagrams.",
    href: "/tools/resources/",
  },
];

// ===== Career Timeline =====
export const careerTimeline = [
  {
    company: "Wipro (Harman Connected Services)",
    role: "Principal Engineer",
    date: "Oct 2024 – Aug 2026",
    description:
      "Architected a full-stack clinical trial business rules engine with React, Node.js, and Micro-Frontend architecture. Reduced development time by 30% with AI-assisted tooling (Cursor, Claude, Copilot).",
    tags: [
      "React",
      "Node.js",
      "MongoDB",
      "RAG",
      "LangChain",
      "LangGraph",
      "Docker",
      "Kubernetes",
      "Micro-Frontend",
    ],
  },
  {
    company: "IBM India Private Limited",
    role: "Senior System Analyst",
    date: "Sep 2021 – Oct 2024",
    description:
      "Delivered 3 enterprise platforms: Open Balancing Platform (real-time energy grids), IFRS 17 Data Platform (insurance streaming), and Investor Advisory Portal (banking dashboards). Mentored 5+ developers.",
    tags: [
      "React",
      "Redux Toolkit",
      "Node.js",
      "GraphQL",
      "TypeScript",
      "Kafka",
      "MySQL",
    ],
  },
  {
    company: "Sonata Software Limited",
    role: "Senior System Analyst",
    date: "Jan 2019 – Sep 2021",
    description:
      "Managed full-stack development of the MFL Booking e-commerce platform. Improved order processing speed and reduced post-deployment defects through CI/CD enhancements.",
    tags: ["React", "Redux", "Node.js", "PHP", "REST APIs", "Azure CI/CD"],
  },
  {
    company: "Cryptograph Technologies",
    role: "Senior Software Developer",
    date: "Jun 2018 – Jan 2019",
    description:
      "Improved vendor data access efficiency through the Vendor Inquiry Tool. Refactored components to reduce technical debt and enhance sprint delivery.",
    tags: ["PHP", "CodeIgniter", "MySQL", "JavaScript"],
  },
  {
    company: "Theorem (India) Pvt Ltd",
    role: "Software Engineer",
    date: "Aug 2016 – Jun 2018",
    description:
      "Engineered PayPal APAC Lifecycle Email Builder using Laravel and PHP, empowering non-technical teams to create and manage scalable HTML email campaigns.",
    tags: ["Laravel", "PHP", "JavaScript", "REST APIs", "Agile Scrum"],
  },
];

// ===== Tech Stack (categorized) =====
export const techStack = [
  {
    category: "Frontend",
    items: [
      "React.js",
      "Redux Toolkit",
      "TypeScript",
      "JavaScript ES6+",
      "HTML5",
      "CSS3 / SASS",
      "Material UI",
      "Bootstrap",
    ],
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "Python",
      "FastAPI",
      "Pydantic",
      "PHP",
      "Laravel",
      "GraphQL",
      "REST APIs",
      "Kafka",
      "Microservices",
    ],
  },
  {
    category: "Database",
    items: ["MySQL", "MongoDB", "PostgreSQL", "Redis"],
  },
  {
    category: "Cloud & DevOps",
    items: [
      "Docker",
      "Kubernetes",
      "Azure",
      "AWS",
      "GitLab CI/CD",
      "GitHub Actions",
    ],
  },
  {
    category: "Tools & Methods",
    items: [
      "Git",
      "GitHub",
      "GitLab",
      "JIRA",
      "Agile / Scrum",
      "CI/CD Pipelines",
      "VS Code",
    ],
  },
  {
    category: "AI-Assisted Dev",
    items: ["GitHub Copilot", "Claude", "Cursor", "Prompt Engineering"],
  },
  {
    category: "Generative AI & Agents",
    items: [
      "Generative AI",
      "RAG",
      "LangChain",
      "LangGraph",
      "Agentic AI Systems",
      "Tool Calling",
      "Vector Search",
      "AI Evaluation",
      "Python AI Services",
    ],
  },
];
