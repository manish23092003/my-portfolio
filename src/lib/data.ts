// ============================================================================
// Portfolio Configuration — Single source of truth for all personal data
// ============================================================================

export const siteConfig = {
  name: "Manish",
  title: "Manish — Software Engineer & Full Stack Developer",
  description:
    "I build practical digital products, backend applications and AI-powered solutions. Interested in Java development, scalable APIs and creating software that solves real-world problems.",
  url: "https://manishsoni.dev",
};

export const personalInfo = {
  name: "Manish",
  role: "Software Engineer & Full Stack Developer",
  eyebrow: "Software Engineering",
  location: "Bangalore, IN / Remote",
  degree: "B.E. Information Science",
  focus: "Java & Full Stack Development",
  availability: "Bangalore, IN / Remote",
  email: "manishsoni3562@gmail.com",
  github: "https://github.com/manishsoni",
  linkedin: "https://linkedin.com/in/manishsoni",
  introduction:
    "I build practical digital products, backend applications and AI-powered solutions. Interested in Java development, scalable APIs and creating software that solves real-world problems.",
};

export interface Project {
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  primaryLink: { label: string; url: string };
  githubLink: { label: string; url: string };
}

export const projects: Project[] = [
  {
    number: "01",
    title: "NeuraChat",
    category: "Production",
    description:
      "AI-powered real-time chat application with streaming LLM responses, vector context retrieval, and low-latency WebSockets.",
    technologies: ["React", "Node.js", "WebSockets", "OpenAI API", "Redis", "Tailwind CSS"],
    image: "/projects/neurachat.svg",
    primaryLink: { label: "Live Demo", url: "https://neurachat.vercel.app" },
    githubLink: { label: "GitHub Code", url: "https://github.com/manishsoni/neurachat" },
  },
  {
    number: "02",
    title: "HabitHero",
    category: "Live App",
    description:
      "AI habit tracking and daily accountability companion featuring natural language routine check-ins and adaptive streak analytics.",
    technologies: ["React Native", "Express", "MongoDB", "TypeScript", "LangChain"],
    image: "/projects/habithero.svg",
    primaryLink: { label: "Live App", url: "https://habithero.vercel.app" },
    githubLink: { label: "GitHub Code", url: "https://github.com/manishsoni/habithero" },
  },
  {
    number: "03",
    title: "RivalRadar",
    category: "Architecture",
    description:
      "Automated market monitoring and competitor tracking engine featuring scheduled scraping pipelines, DOM diff analysis, and event notifications.",
    technologies: ["Java", "Spring Boot", "PostgreSQL", "Docker", "AWS Lambda"],
    image: "/projects/rivalradar.svg",
    primaryLink: { label: "Architecture Spec", url: "https://github.com/manishsoni/rivalradar#architecture" },
    githubLink: { label: "GitHub Code", url: "https://github.com/manishsoni/rivalradar" },
  },
  {
    number: "04",
    title: "AgentFlow",
    category: "Alpha",
    description:
      "Autonomous workflow builder for multi-agent DAG execution, human-in-the-loop triggers, and automated tool calling with fault-tolerant execution.",
    technologies: ["Next.js", "Node.js", "Python", "SQL", "Temporal"],
    image: "/projects/agentflow.svg",
    primaryLink: { label: "View Prototype", url: "https://agentflow-demo.vercel.app" },
    githubLink: { label: "GitHub Code", url: "https://github.com/manishsoni/agentflow" },
  },
  {
    number: "05",
    title: "Copy Unlocker",
    category: "Store Verified",
    description:
      "Lightweight Manifest V3 browser extension restoring selection, copy, and contextual actions on restricted developer documentation and code viewers.",
    technologies: ["JavaScript", "Web Extensions API", "DOM Injection", "Manifest V3"],
    image: "/projects/copyunlocker.svg",
    primaryLink: { label: "Chrome Web Store", url: "https://chromewebstore.google.com/detail/copy-unlocker" },
    githubLink: { label: "GitHub Code", url: "https://github.com/manishsoni/copy-unlocker" },
  },
];

export interface StackItem {
  name: string;
  tag: string;
  description: string;
}

export const coreStack: StackItem[] = [
  {
    name: "Java",
    tag: "JVM",
    description: "Robust backend services, OOP architecture & Spring Boot microservices",
  },
  {
    name: "JavaScript (ES6+)",
    tag: "LANG",
    description: "Modern asynchronous execution, ES6+ features & browser DOM APIs",
  },
  {
    name: "React",
    tag: "UI",
    description: "Component architecture, state management, custom hooks & Next.js",
  },
  {
    name: "Node.js",
    tag: "SRV",
    description: "Non-blocking event loop, asynchronous I/O & scalable server development",
  },
  {
    name: "Express",
    tag: "API",
    description: "RESTful routing, middleware pipelines & secure authentication endpoints",
  },
  {
    name: "SQL",
    tag: "RDBMS",
    description: "Relational modeling, schema design, ACID compliance & query optimization",
  },
  {
    name: "MongoDB",
    tag: "NOSQL",
    description: "Document data models, collections & high-throughput aggregation pipelines",
  },
  {
    name: "Git & GitHub",
    tag: "VCS",
    description: "Branching workflows, semantic commits, PR reviews & team collaboration",
  },
  {
    name: "AWS",
    tag: "CLOUD",
    description: "EC2 virtual servers, S3 asset storage, Lambda serverless & cloud basics",
  },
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
      "Designing resilient APIs, backend microservices, and full-stack web applications. Focusing on Java server development, streaming LLM integrations, and reliable database architectures.",
  },
  {
    period: "2023 – 2024",
    tag: "Ship Cycles",
    title: "Product Deploys (HabitHero & Copy Unlocker)",
    description:
      "Shipped an AI habit companion and a Chrome productivity extension with real users. Implemented prompt chaining, user telemetry, and automated Chrome Web Store deployments.",
  },
  {
    period: "2022 – 2023",
    tag: "Sprints",
    title: "Hackathons & Open Source",
    description:
      "Rapid prototyping at builder sprints and developer hackathons. Contributed to open-source developer tooling, built multi-agent prototypes, and worked with modern API ecosystems.",
  },
  {
    period: "Foundational",
    tag: "Academics",
    title: "Bachelor of Engineering (B.E.)",
    subtitle: "Information Science and Engineering (ISE), SMVIT Bengaluru",
    description:
      "Comprehensive curriculum focused on Data Structures, Algorithms, Operating Systems, Database Management Systems (DBMS), and Computer Networks. Strong foundations in computational theory and systems programming.",
  },
];

export interface CompetencyCategory {
  title: string;
  icon: string;
  skills: string[];
}

export const competencies: CompetencyCategory[] = [
  {
    title: "Backend Development",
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
    title: "Frontend Development",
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
    title: "Databases & Persistence",
    icon: "database",
    skills: [
      "SQL Query Optimization",
      "PostgreSQL Relational Design",
      "MongoDB Document Schemas",
      "Redis Caching & Pub/Sub",
      "Database Indexing Strategies",
      "ACID Transactional Integrity",
    ],
  },
  {
    title: "APIs & Protocols",
    icon: "hub",
    skills: [
      "WebSockets (Bidirectional Sync)",
      "LLM Streaming (Server-Sent Events)",
      "RESTful Standards & OpenAPI",
      "Webhooks & Ingestion Endpoints",
      "Rate Limiting & Backpressure",
    ],
  },
  {
    title: "DevOps & Infrastructure",
    icon: "terminal",
    skills: [
      "Docker & Containerization",
      "AWS (EC2, S3, Lambda)",
      "Git, GitHub Actions & CI/CD",
      "Linux Shell Scripting & Bash",
      "Postman API Testing",
    ],
  },
  {
    title: "Software Practices",
    icon: "verified",
    skills: [
      "Object-Oriented Design (OOP)",
      "Code Reviews & Semantic Commits",
      "Error Handling & Resilient Code",
      "Defensive Programming",
      "Clean Documentation Architecture",
    ],
  },
];

export const aboutQuote =
  "\u201CI believe in writing simple, maintainable software that solves actual problems. Good code is readable, tested, and built with long-term reliability in mind.\u201D";

export const aboutFoundation = {
  label: "Academic Foundation",
  text: "Information Science and Engineering (ISE) graduate from SMVIT Bengaluru. Focused on foundational computing: data structures, relational databases, networking, and system design.",
};

export const aboutParagraphs = [
  "My path into software engineering began with curiosity about how complex web services handle scale, data integrity, and reliability behind the scenes. Studying Information Science and Engineering gave me a solid grounding in algorithms, operating systems, and computer networks.",
  "Over the course of my degree and practical building, I focused on applying these fundamentals to real applications. I specialize in Java backend development and modern full-stack web applications with React and Node.js—building dependable REST APIs, efficient database schemas, and clean, responsive user interfaces.",
  "I enjoy building software that solves practical everyday problems, whether it's an AI-powered conversational application, a competitor tracking engine, or a browser extension that streamlines documentation reading for engineers.",
];

export const aboutBadges = [
  "Backend Engineering",
  "Practical Architecture",
  "Clean Code Standards",
];

export const contactInfo = {
  heading: "Let\u2019s build something remarkable together.",
  description:
    "Whether you are exploring a technical partnership, need a full stack engineer for a high-leverage product, or simply want to chat systems design\u2014my inbox is always open.",
  statusText: "Currently open to software engineering opportunities & high-impact projects.",
};

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
