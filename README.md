# Manish Soni — Portfolio

A high-performance, minimalist personal portfolio engineered with Next.js 16 (App Router), React 19, Turbopack, and Tailwind CSS 4. Built to showcase full-stack projects, Java backend systems, hackathon achievements, and software engineering competencies.

Live Site: [manishsoni.dev](https://manishsoni.dev)

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router & Turbopack)
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Typography**: [Geist Sans](https://vercel.com/font) & [JetBrains Mono](https://www.jetbrains.com/lp/mono/)
- **Language**: [TypeScript 5](https://www.typescriptlang.org/)
- **Deployment**: [Vercel](https://vercel.com/)

---

## 📂 Project Structure

```text
portfolio/
├── public/                 # Static assets (optimized images, portrait, favicon)
│   ├── achievements/       # Hackathon certificates & event photographs
│   └── projects/           # High-resolution project interface previews
├── src/
│   ├── app/
│   │   ├── favicon.ico     # Site favicon
│   │   ├── globals.css     # Tailwind CSS 4 theme tokens & reset
│   │   ├── layout.tsx      # Root layout, fonts, Viewport & Open Graph SEO
│   │   └── page.tsx        # Portfolio single-page architecture
│   ├── components/         # Modular UI sections
│   │   ├── About.tsx       # Bio, credentials, and ethos
│   │   ├── Achievements.tsx# Hackathon accomplishments & accessible lightbox modal
│   │   ├── Competencies.tsx# Technical competency matrix
│   │   ├── Contact.tsx     # Direct email transmission & socials
│   │   ├── CoreStack.tsx   # Primary runtimes, languages & tools
│   │   ├── Experience.tsx  # Industry & internship experience
│   │   ├── Footer.tsx      # Semantic footer & navigation
│   │   ├── Hero.tsx        # Profile header, role, status & quick links
│   │   ├── Journey.tsx     # Academic history & milestones
│   │   ├── MobileBottomNav.tsx # Responsive mobile bottom navigation bar
│   │   ├── Navbar.tsx      # Fixed blur navbar & dark mode toggle
│   │   ├── ProjectList.tsx # Selected deployed work & live demos
│   │   └── ScrollProgress.tsx # Minimal scroll progress telemetry
│   └── lib/
│       └── data.ts         # Single source of truth configuration
├── .env.example            # Environment variables template
├── .gitignore              # Production-grade Git ignore configuration
├── eslint.config.mjs       # ESLint 9 configuration
├── next.config.ts          # Next.js 16 configuration
├── package.json            # Dependencies & scripts
└── tsconfig.json           # Strict TypeScript configuration
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20.x or higher
- npm, pnpm, or yarn

### Installation

```bash
git clone https://github.com/manish23092003/portfolio.git
cd portfolio
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build & Linting

```bash
npm run lint
npm run build
npm run start
```

---

## 🌐 Featured Projects

1. **NeuraChat** — AI-powered real-time chat application with streaming LLM responses and low-latency WebSockets.
2. **HabitHero** — AI habit accountability companion with natural language check-ins and autonomous agents (Product Hunt launch).
3. **RivalRadar** — Autonomous competitive intelligence platform analyzing company web surfaces, pricing, and live DOM updates.
4. **AgentFlow** — Agentic research and procurement workflow executing paid resource acquisitions with Algorand x402 payments.
5. **Copy Unlocker** — Privacy-first Manifest V3 browser extension enabling text extraction on restricted pages via local OCR and DOM overrides.

---

## 🏆 Key Achievements

- **Nasiko Build-A-Thon** — 1st Rank, AI Agent of the Day (20 September 2026).
- **Ignite-with-Bangalore** — Top 10 Participant (Ignite Room, TinyFish, SLNG, GitHub).

---

## 📄 License

This repository is licensed under the [MIT License](LICENSE).
