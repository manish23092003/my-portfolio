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
  resumeUrl: "/Manish_Soni_Resume.pdf",
  linkedin: "https://www.linkedin.com/in/manish-soni-089357245/",
  certifications: [
    "AWS Educate – Introduction to Generative AI (2026)",
    "Introduction to Data Science – Cisco Networking Academy (2025)",
  ],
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
    description: "PostgreSQL & MySQL schema design, normalization, ACID transactions & query optimization",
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
    description: "AWS Educate (Generative AI), cloud fundamentals, Vercel & Render deployments",
  },
];

export interface ExperienceItem {
  period: string;
  tag: string;
  role: string;
  company: string;
  highlights: string[];
}

export const experiences: ExperienceItem[] = [
  {
    period: "Feb 2026 – May 2026",
    tag: "Internship",
    role: "Android Developer Intern",
    company: "MindMatrix",
    highlights: [
      "Developed application modules and implemented features with a focus on functionality and reliability.",
      "Integrated REST APIs for backend communication and seamless data exchange.",
      "Tested application functionality, identified defects, and performed debugging to improve reliability.",
      "Collaborated on development tasks and followed software development practices.",
    ],
  },
];

export interface JourneyItem {
  period: string;
  tag: string;
  title: string;
  institution: string;
  subtitle: string;
  score: string;
  highlight?: boolean;
}

export const journey: JourneyItem[] = [
  {
    period: "2019",
    tag: "Class 10",
    title: "Secondary Education",
    institution: "Shri Swaminarayan Mission School",
    subtitle: "Board: CBSE",
    score: "Percentage: 67%",
  },
  {
    period: "2021",
    tag: "Class 12",
    title: "Higher Secondary Education",
    institution: "Swami Vivekanand Govt. Model School, Siwana",
    subtitle: "Board: CBSE",
    score: "Percentage: 76.8%",
  },
  {
    period: "2022–2026",
    tag: "Graduation",
    title: "Bachelor of Engineering (B.E.)",
    institution: "Sir M. Visvesvaraya Institute of Technology (SMVIT), Bengaluru",
    subtitle: "Information Science & Engineering • Visvesvaraya Technological University (VTU)",
    score: "8.51 CGPA",
    highlight: true,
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
      "Data Structures & Algorithms (DSA)",
      "DBMS, SDLC & Problem Solving",
      "Modular & Maintainable Code Design",
    ],
  },
  {
    title: "Backend & API Engineering",
    icon: "dns",
    skills: [
      "RESTful API Design & Routing",
      "Node.js & Express.js Services",
      "Authentication & JWT Authorization",
      "Postman, REST API Testing & Debugging",
      "Real-Time Streams (Socket.IO, SSE)",
    ],
  },
  {
    title: "Frontend & UI Architecture",
    icon: "desktop_windows",
    skills: [
      "React.js Component-Driven SPAs",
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
      "PostgreSQL, MySQL & SQL Queries",
      "MongoDB Document Modeling & Aggregations",
      "Prisma ORM & Structured Data Models",
      "Relational Schema Design & Normalization",
      "ACID Transactions & Query Optimization",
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
    title: "Tools, Cloud & Certifications",
    icon: "verified",
    skills: [
      "Git, GitHub & VS Code",
      "AWS Educate – Intro to Generative AI (2026)",
      "Intro to Data Science – Cisco (2025)",
      "Vercel & Render Deployment",
      "API Validation & Build Verification",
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
  certifications: [
    "AWS Educate – Introduction to Generative AI (2026)",
    "Introduction to Data Science – Cisco Networking Academy (2025)",
  ],
  text: "B.E. in Information Science & Engineering from Sir M. Visvesvaraya Institute of Technology (SMVIT), Bengaluru (VTU) • 8.51 CGPA (2022–2026). Certified in AWS Educate – Introduction to Generative AI (2026) and Introduction to Data Science – Cisco Networking Academy (2025).",
};

export const aboutParagraphs = [
  "I'm a Software Engineer and Full Stack Developer with an Information Science & Engineering background, focused on Java backend development, database systems, and AI-powered applications.",
  "Through industry internship experience, independent builds, and hackathons, I've taken projects from schema modeling and API design to production deployment—combining reliable server architecture with clean, usable interfaces.",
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

export interface Achievement {
  id: string;
  badge: string;
  event: string;
  award: string;
  organizer: string;
  date?: string;
  location?: string;
  metaRight: string;
  recognition: string;
  evidenceLabel: string;
  partners: string[];
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  kind: "certificate" | "photo";
}

export const achievements: Achievement[] = [
  {
    id: "ignite-with-bangalore",
    badge: "TOP 10",
    event: "Ignite-with-Bangalore",
    award: "Top 10 Participant — Certificate of Appreciation",
    organizer: "Ignite Room",
    metaRight: "Full-Day Hackathon",
    recognition:
      "Selected among the Top 10 participants in a full-day hackathon.",
    evidenceLabel: "Certificate of Appreciation",
    partners: ["TinyFish", "SLNG", "GitHub"],
    image: "/achievements/ignite-bangalore-certificate.jpg",
    imageWidth: 618,
    imageHeight: 436,
    imageAlt:
      "Ignite-with-Bangalore Certificate of Appreciation presented to Manish Soni for Top 10 placement, organized by Ignite Room with partners TinyFish, SLNG, and GitHub",
    kind: "certificate",
  },
  {
    id: "nasiko-build-a-thon",
    badge: "1ST RANK",
    event: "Nasiko Build-A-Thon",
    award: "1st Rank – AI Agent of the Day",
    organizer: "Nasiko Labs",
    date: "20 September 2026",
    location: "HSR Layout, Bengaluru",
    metaRight: "20 September 2026",
    recognition:
      "My AI agent secured first rank in the AI Agent of the Day category.",
    evidenceLabel: "Event Photograph (With Goodies)",
    partners: ["DronaHQ", "Anakin"],
    image: "/achievements/nasiko-buildathon-photo.jpg",
    imageWidth: 1024,
    imageHeight: 768,
    imageAlt:
      "Manish Soni and fellow builders holding Nasiko Build-A-Thon event goodies in HSR Layout, Bengaluru, celebrating 1st Rank in AI Agent of the Day",
    kind: "photo",
  },
];

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
