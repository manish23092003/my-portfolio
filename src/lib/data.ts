// ============================================================================
// Portfolio Configuration — Single source of truth for all personal data
// ============================================================================

export const siteConfig = {
  name: "Manish",
  title: "Manish — Software Engineer & Full Stack Developer",
  description:
    "Building thoughtful digital products and scalable web applications. Focused on software engineering, backend development and high-throughput systems.",
  url: "https://manishsoni.dev",
};

export const personalInfo = {
  name: "Manish",
  role: "Software Engineer & Full Stack Developer",
  eyebrow: "Software Engineering",
  location: "Bangalore, IN / Remote",
  coordinates: "LOC // 12.9716° N, 77.5946° E",
  degree: "B.E. Information Science",
  shipped: "5+ Production Systems",
  discipline: "Full Stack & Distributed",
  email: "manishsoni3562@gmail.com",
  github: "https://github.com/manishsoni",
  linkedin: "https://linkedin.com/in/manishsoni",
  x: "https://x.com",
  introduction:
    "Building thoughtful digital products and scalable web applications. Focused on architectural simplicity, micro-typography, and high-throughput systems.",
};

export interface Project {
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  primaryLink: { label: string; url: string };
  githubLink: { label: string; url: string };
}

export const projects: Project[] = [
  {
    number: "01",
    title: "NeuraChat",
    category: "Production",
    description:
      "AI-powered real-time chat application. Built with a high-concurrency messaging interface featuring streaming LLM responses, vector search context retrieval, and end-to-end latency optimizations.",
    technologies: ["React", "Node.js", "WebSockets", "OpenAI API", "Redis", "Tailwind CSS"],
    primaryLink: { label: "Live Demo", url: "#" },
    githubLink: { label: "GitHub Code", url: "#" },
  },
  {
    number: "02",
    title: "HabitHero",
    category: "Live App",
    description:
      "AI accountability & habit tracking companion. Intelligent routine builder featuring natural language check-ins, adaptive streaks, and behavioral nudge algorithms designed for sustained user retention.",
    technologies: ["React Native", "Express", "MongoDB", "TypeScript", "LangChain"],
    primaryLink: { label: "Case Study", url: "#" },
    githubLink: { label: "GitHub Code", url: "#" },
  },
  {
    number: "03",
    title: "RivalRadar",
    category: "Architecture",
    description:
      "Competitive intelligence & market monitoring engine. Automated scraping and diff-analysis pipeline capturing competitor feature releases, pricing pivots, and public sentiment shifts in real time.",
    technologies: ["Java", "Spring Boot", "PostgreSQL", "Docker", "AWS Lambda"],
    primaryLink: { label: "Architecture Spec", url: "#" },
    githubLink: { label: "GitHub Code", url: "#" },
  },
  {
    number: "04",
    title: "AgentFlow",
    category: "Alpha",
    description:
      "Autonomous multi-agent workflow orchestrator. Directed acyclic graph (DAG) workflow builder connecting autonomous tools, evaluation checkpoints, and human-in-the-loop triggers with fault-tolerant execution.",
    technologies: ["Next.js", "Node.js", "Python", "SQL", "Temporal"],
    primaryLink: { label: "View Prototype", url: "#" },
    githubLink: { label: "GitHub Code", url: "#" },
  },
  {
    number: "05",
    title: "Copy Unlocker",
    category: "Store Verified",
    description:
      "Lightweight browser productivity extension. Manifest V3 extension re-enabling selection, right-click, and contextual copying on artificially restricted web documentation and proprietary code viewers.",
    technologies: ["JavaScript", "Web Extensions API", "DOM Injection", "Manifest V3"],
    primaryLink: { label: "Chrome Web Store", url: "#" },
    githubLink: { label: "GitHub Code", url: "#" },
  },
];

export interface StackItem {
  name: string;
  tag: string;
  description: string;
}

export const coreStack: StackItem[] = [
  { name: "Java", tag: "JVM", description: "Core backends, concurrency & Spring architecture" },
  {
    name: "JavaScript (ES6+)",
    tag: "LANG",
    description: "Modern asynchronous execution, DOM & engine internals",
  },
  { name: "React", tag: "UI", description: "Component composition, state machines & Next.js" },
  {
    name: "Node.js",
    tag: "SRV",
    description: "Event loops, streaming streams & service gateways",
  },
  { name: "Express", tag: "API", description: "REST routing, middleware pipelines & auth" },
  {
    name: "PostgreSQL",
    tag: "RDBMS",
    description: "ACID guarantees, indexing strategies & complex joins",
  },
  {
    name: "MongoDB",
    tag: "NOSQL",
    description: "Flexible document models, aggregation pipelines",
  },
  {
    name: "Git & GitHub",
    tag: "VCS",
    description: "Trunk-based workflow, CI actions & PR reviews",
  },
  { name: "AWS", tag: "CLOUD", description: "EC2, S3, Lambda, cloud orchestration" },
];

export interface JourneyItem {
  period: string;
  tag: string;
  title: string;
  subtitle?: string;
  description: string;
}

export const journey: JourneyItem[] = [
  {
    period: "Present",
    tag: "Engineering",
    title: "Full Stack Software Engineering",
    description:
      "Designing production microservices, resilient APIs, and full-stack web applications with high concurrency guarantees. Investigating edge caching, streaming response orchestration, and real-time state synchronization.",
  },
  {
    period: "2023 – 2024",
    tag: "Ship Cycles",
    title: "Product Deploys (HabitHero & Copy Unlocker)",
    description:
      "Shipped an AI habit companion and a browser productivity extension with active daily users and automated store release cycles. Built user telemetry, prompt chaining, and streamlined Chrome extension deployment pipelines.",
  },
  {
    period: "2022 – 2023",
    tag: "Sprints",
    title: "Hackathons & Open Source",
    description:
      "Featured builder & rapid prototyping. Participated in intense developer hackathons building autonomous agent prototypes, contributing pull requests to community repos, and exploring early vector database bindings.",
  },
  {
    period: "Foundational",
    tag: "Academics",
    title: "Bachelor of Engineering (B.E.)",
    subtitle: "Information Science and Engineering (ISE)",
    description:
      "Comprehensive curriculum focused on Data Structures, Algorithms, Operating Systems, Database Management Systems (DBMS), and Computer Network Systems. Built strong foundations in complexity analysis and systems programming.",
  },
];

export interface CompetencyCategory {
  title: string;
  icon: string;
  skills: string[];
}

export const competencies: CompetencyCategory[] = [
  {
    title: "Backend",
    icon: "dns",
    skills: [
      "Java / Spring Boot",
      "Node.js & Express",
      "RESTful API Design",
      "Microservices Architecture",
      "Multi-threaded Concurrency",
      "Event-driven Queues",
    ],
  },
  {
    title: "Frontend",
    icon: "desktop_windows",
    skills: [
      "React & Next.js",
      "JavaScript (ES6+) / TypeScript",
      "HTML5 & Modern Semantic CSS",
      "Tailwind CSS Utility Layering",
      "Micro-typography & Fluid Layouts",
      "Client State Management",
    ],
  },
  {
    title: "Data & Persistence",
    icon: "database",
    skills: [
      "PostgreSQL & SQL Query Tuning",
      "MongoDB Document Schemas",
      "Redis Memory Caching & Pub/Sub",
      "Vector Store Context Retrieval",
      "Database Indexing & Migration",
      "Transactional Boundaries",
    ],
  },
  {
    title: "APIs & Protocols",
    icon: "hub",
    skills: [
      "WebSockets (Bidirectional Sync)",
      "LLM Streaming (Server-Sent Events)",
      "RESTful Conventions & OpenAPIs",
      "Webhooks & Ingestion Endpoints",
      "Rate Limiting & Backpressure",
    ],
  },
  {
    title: "DevOps & Infra",
    icon: "terminal",
    skills: [
      "Docker & Containerization",
      "AWS (EC2, S3, Lambda)",
      "Git, GitHub Actions & CI/CD",
      "Linux Shell Scripting & Bash",
      "Postman / Newman Test Suites",
    ],
  },
  {
    title: "Software Practices",
    icon: "verified",
    skills: [
      "Test-Driven Principles (TDD)",
      "Code Reviews & Semantic Commits",
      "Continuous Performance Profiling",
      "Error Boundary Design",
      "Clean Documentation Architecture",
    ],
  },
];

export const aboutQuote =
  "\u201CI prize architectural simplicity over unneeded abstraction. The best code is verifiable, unpretentious, and resilient.\u201D";

export const aboutFoundation = {
  label: "Core Foundations",
  text: "Formal training in Information Science and Engineering (ISE). Emphasis on memory layout, network topologies, and operational rigor.",
};

export const aboutParagraphs = [
  "I am a software engineer with a formal foundation in Information Science and Engineering (ISE). My work sits at the intersection of robust backend infrastructure and responsive, intentional client interfaces.",
  "Whether it\u2019s architecting streaming LLM pipelines, tuning Postgres queries for high-volume transactions, or crafting minimal browser extensions, my engineering approach centers on pragmatic, maintainable, and verifiable solutions.",
  "When not programming, I study distributed systems papers, participate in builder sprints, and experiment with ergonomic developer tooling.",
];

export const aboutBadges = [
  "Systems Architecture",
  "Product Sensibility",
  "High Concurrency",
];

export const contactInfo = {
  heading: "Let\u2019s build something remarkable together.",
  description:
    "Whether you are exploring a technical partnership, need a full stack engineer for a high-leverage product, or simply want to chat systems design\u2014my inbox is always open.",
  statusText: "Currently considering full-time roles & high-impact consults.",
};

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
