// ============================================================================
// Portfolio Configuration — Single Source of Truth for Manish Soni
// ============================================================================

export const siteConfig = {
  name: "Manish Soni",
  title: "Manish Soni — Software Engineer | Java Backend & Full Stack Developer",
  description:
    "I'm a Software Engineer focused on Java backend and full-stack development. I enjoy building practical applications, developing REST APIs and integrating AI capabilities into real-world products.",
  url: "https://manishsoni.dev",
};

export const personalInfo = {
  name: "Manish Soni",
  role: "Software Engineer | Java Backend & Full Stack Developer",
  eyebrow: "Software Engineering",
  location: "Bengaluru, Karnataka, India",
  degree: "B.E. Information Science & Engineering",
  institution: "SMVIT Bengaluru (VTU)",
  cgpa: "8.51 CGPA",
  duration: "2022–2026",
  availability: "Open to Work",
  email: "manishsoni135790@gmail.com",
  github: "https://github.com/manish23092003",
  resumeUrl: "https://drive.google.com/file/d/1EewlTcO1PoI7IW-PCUs4b0RjH0JKA1Fs/view?usp=sharing",
  linkedin: "https://www.linkedin.com/in/manish-soni-089357245/",
  hasConfiguredLinkedIn: true,
  certification: "AWS Cloud Practitioner Essentials",
  introduction:
    "I'm a Software Engineer focused on Java backend and full-stack development. I enjoy building practical applications, developing REST APIs and integrating AI capabilities into real-world products.",
};

export interface Project {
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  primaryLink: { label: string; url: string };
  githubLink?: { label: string; url: string };
}

export const projects: Project[] = [
  {
    number: "01",
    title: "NeuraChat",
    category: "AI Chat / Production",
    description:
      "AI-powered real-time chat application with streaming LLM responses, low-latency messaging, and clean responsive conversations.",
    technologies: ["React", "JavaScript", "Node.js", "Express", "AI APIs", "WebSockets"],
    image: "/projects/neurachat.png",
    primaryLink: { label: "Live Demo", url: "https://neura-chat-omega.vercel.app/" },
    githubLink: { label: "GitHub Code", url: "https://github.com/manish23092003/Neura-Chat" },
  },
  {
    number: "02",
    title: "HabitHero",
    category: "Product Hunt Launch",
    description:
      "AI accountability and habit tracking companion featuring natural language routine check-ins, adaptive streaks, and autonomous uAgent guidance. Launched on Product Hunt on November 6, 2026.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Express", "MongoDB", "Groq", "Gemini", "Fetch.ai"],
    image: "/projects/habithero.png",
    primaryLink: { label: "Live App", url: "https://habithero-taupe.vercel.app/" },
    githubLink: { label: "GitHub Code", url: "https://github.com/manish23092003/habithero-agent" },
  },
  {
    number: "03",
    title: "RivalRadar",
    category: "Market Intelligence",
    description:
      "Autonomous competitive intelligence platform investigating company web surfaces to discover direct rivals, extract live DOM capability & pricing data, and record verifiable market changes over time.",
    technologies: ["React 19", "Tailwind CSS", "Node.js", "Express", "SSE", "TinyFish SDK", "JSON Snapshots"],
    image: "/projects/rivalradar.png",
    primaryLink: { label: "Live Demo", url: "https://rivalradar-qhsb.vercel.app/" },
    githubLink: { label: "GitHub Code", url: "https://github.com/manish23092003/rivalradar" },
  },
  {
    number: "04",
    title: "AgentFlow",
    category: "Agentic Procurement",
    description:
      "Autonomous AI research and procurement workflow that discovers, evaluates, and purchases paid research resources using x402 payments on Algorand with human-in-the-loop approvals.",
    technologies: ["React", "TypeScript", "Express", "PostgreSQL", "Prisma", "Gemini API", "Algorand", "x402 Protocol"],
    image: "/projects/agentflow.png",
    primaryLink: { label: "Live Demo", url: "https://agentflow-web-self.vercel.app/" },
    githubLink: { label: "GitHub Code", url: "https://github.com/manish23092003/agentflow" },
  },
  {
    number: "05",
    title: "Copy Unlocker",
    category: "Edge Add-on",
    description:
      "Privacy-first browser extension designed to help users copy text from websites that artificially restrict selection, right-click, and contextual actions, featuring DOM overrides and local OCR.",
    technologies: ["JavaScript", "Web Extensions API", "DOM Injection", "Local OCR", "Manifest V3"],
    image: "/projects/copyunlocker.png",
    primaryLink: {
      label: "Edge Add-ons",
      url: "https://microsoftedge.microsoft.com/addons/detail/copy-unlocker/hlhbgcjehehpkobhhmhejkekdmldjmgc",
    },
    githubLink: { label: "GitHub Code", url: "https://github.com/manish23092003/copy-unlocker" },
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
    description: "Object-oriented programming, core backend logic, collections & multithreaded architecture",
  },
  {
    name: "JavaScript",
    tag: "LANG",
    description: "Modern ES6+ syntax, asynchronous event-driven execution & dynamic browser APIs",
  },
  {
    name: "React",
    tag: "UI",
    description: "Component-based architecture, state management, hooks & responsive interfaces",
  },
  {
    name: "Node.js",
    tag: "SRV",
    description: "Asynchronous runtime, event loop execution & scalable server-side development",
  },
  {
    name: "Express.js",
    tag: "API",
    description: "RESTful API routing, middleware pipelines & secure authentication flows",
  },
  {
    name: "SQL",
    tag: "RDBMS",
    description: "Relational schema design, normalization, ACID transactions & query optimization",
  },
  {
    name: "MongoDB",
    tag: "NOSQL",
    description: "Document storage, collections, flexible schemas & database aggregation pipelines",
  },
  {
    name: "Git & GitHub",
    tag: "VCS",
    description: "Version control, branching workflows, pull requests & code collaboration",
  },
  {
    name: "AWS",
    tag: "CLOUD",
    description: "Cloud computing fundamentals & AWS Cloud Practitioner Essentials",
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
    period: "2026",
    tag: "AI & Web3",
    title: "Built AgentFlow with AI & x402 Integration",
    subtitle: "Algorand, Gemini API, PostgreSQL & Prisma",
    description:
      "Designed and built an autonomous procurement workflow where AI agents discover, evaluate, and purchase paid research data using x402 protocol payments on Algorand with human-in-the-loop approvals.",
  },
  {
    period: "Nov 6, 2026",
    tag: "Product Launch",
    title: "Developed HabitHero using Fetch.ai",
    subtitle: "Product Hunt Launch • Fetch.ai uAgents, Groq & Gemini",
    description:
      "Built an AI accountability and habit tracking companion integrating Fetch.ai uAgents, Groq, and Gemini for natural language check-ins, routine coaching, and adaptive streaks.",
  },
  {
    period: "2026",
    tag: "Full Stack",
    title: "Developed & Deployed NeuraChat",
    subtitle: "Full-Stack Deployment • React, Node.js, Express & AI APIs",
    description:
      "Engineered an AI-powered real-time chat application featuring streaming LLM responses, low-latency WebSocket communication, and responsive modern conversation state management.",
  },
  {
    period: "2026",
    tag: "Browser Ext",
    title: "Published Copy Unlocker on Microsoft Edge Add-ons",
    subtitle: "Microsoft Edge Add-ons • Manifest V3 & Local OCR",
    description:
      "Developed and published a privacy-first browser extension on the Microsoft Edge Add-ons store that restores selection and right-click on restricted web documentation and extracts text via local OCR.",
  },
  {
    period: "2022–2026",
    tag: "Academics",
    title: "Bachelor of Engineering (B.E.)",
    subtitle: "Information Science & Engineering • SMVIT, Bengaluru (VTU) • 8.51 CGPA",
    description:
      "Undergraduate engineering studies covering Data Structures, Algorithms, Operating Systems, Database Management Systems (DBMS), and Computer Networks.",
  },
];

export interface CompetencyCategory {
  title: string;
  icon: string;
  skills: string[];
}

export const competencies: CompetencyCategory[] = [
  {
    title: "Languages & CS Core",
    icon: "terminal",
    skills: [
      "Object-Oriented Programming (Java, C++)",
      "Modern JavaScript (ES6+) & TypeScript",
      "Data Structures & Algorithms",
      "Asynchronous & Event-Driven Logic",
      "Modular & Maintainable Code Design",
    ],
  },
  {
    title: "Backend & API Engineering",
    icon: "dns",
    skills: [
      "RESTful API Design & Routing",
      "Authentication & JWT Authorization",
      "Middleware Pipelines & Validation",
      "Real-Time Streams (Socket.IO, SSE)",
      "Structured Error Handling",
    ],
  },
  {
    title: "Frontend & UI Architecture",
    icon: "desktop_windows",
    skills: [
      "Component-Driven SPAs & State Hooks",
      "Semantic HTML5 & Modern CSS3",
      "Responsive Mobile-First Layouts",
      "Tailwind CSS Design Systems",
      "Accessible Interactive UI States",
    ],
  },
  {
    title: "Databases & Data Modeling",
    icon: "database",
    skills: [
      "Relational Schema Design & Normalization",
      "ACID Transactions & Query Optimization",
      "Document Modeling & Aggregations",
      "ORM Data Access (Prisma & PostgreSQL)",
      "Database Management Systems (DBMS)",
    ],
  },
  {
    title: "AI & External Integrations",
    icon: "hub",
    skills: [
      "GenAI & LLM API Orchestration",
      "Streaming AI Response Pipelines",
      "Autonomous Agent Workflows (Fetch.ai)",
      "Protocol & Payment Flows (x402)",
      "Browser Extension APIs (Manifest V3)",
    ],
  },
  {
    title: "Version Control & Cloud",
    icon: "verified",
    skills: [
      "Branching Workflows & Pull Requests",
      "AWS Fundamentals",
      "AWS Cloud Practitioner Essentials",
      "Environment & Deployment Setup",
      "End-to-End Build Verification",
    ],
  },
];

export const aboutQuote =
  "\u201CI enjoy developing applications that solve practical problems, from backend systems and REST APIs to interactive frontend experiences.\u201D";

export const aboutFoundation = {
  label: "Education & Credentials",
  degree: "Bachelor of Engineering (B.E.)",
  branch: "Information Science & Engineering",
  institution: "Sir M. Visvesvaraya Institute of Technology (SMVIT), Bengaluru",
  university: "Visvesvaraya Technological University (VTU)",
  duration: "2022–2026",
  cgpa: "8.51 CGPA",
  certification: "AWS Cloud Practitioner Essentials",
  text: "B.E. in Information Science & Engineering from Sir M. Visvesvaraya Institute of Technology (SMVIT), Bengaluru (VTU) • 8.51 CGPA (2022–2026). Completed AWS Cloud Practitioner Essentials.",
};

export const aboutParagraphs = [
  "I'm a Software Engineer and Full Stack Developer with an Information Science & Engineering background, focused on Java backend development, database systems, and AI-powered applications.",
  "Through independent builds and hackathons, I've taken projects from schema modeling and API design to production deployment—combining reliable server architecture with clean, usable interfaces.",
  "I'm currently seeking entry-level Software Engineer, Java Backend Developer, and Full Stack Developer roles where I can contribute to production systems and continue growing as an engineer.",
];

export const aboutBadges = [
  "Java Backend",
  "REST APIs & Full Stack",
  "GenAI Integration",
];

export const contactInfo = {
  heading: "Let\u2019s build something remarkable together.",
  description:
    "I'm currently looking for entry-level Software Engineer, Java Backend Developer and Full Stack Developer opportunities. Whether you want to discuss an open role or explore building together—my inbox is always open.",
  statusText: "Open to Work — Entry-level Software Engineer, Java Backend & Full Stack Developer roles.",
};

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
