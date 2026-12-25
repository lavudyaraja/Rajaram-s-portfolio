import { Project } from '../types/project';

export const PROJECTS: Project[] = [
  {
    id: 'katterprint',
    title: 'KatterPrint — Website & App Development',
    description: 'Built the complete KatterPrint website and developed its app, alongside full-stack printing workflows, admin and vendor dashboards, PDF processing, and Razorpay payments.',
    longDescription: 'Implemented the complete KatterPrint website at katterprint.com and developed the KatterPrint app. Website and printing-platform work includes Next.js, React, TypeScript, Tailwind CSS, backend APIs, database integration, PDF uploads and processing, payment integration, file storage, and deployment.',
    tags: ['Next.js', 'TypeScript', 'App Development', 'Razorpay', 'PDF Processing'],
    githubUrl: '', demoUrl: 'https://katterprint.com/', imageUrl: '/images/katterprint.png',
    category: 'fullstack', status: 'completed', featured: true,
    technologies: { frontend: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'], backend: ['APIs', 'PDF Processing'], tools: ['Razorpay'] },
  },
  {
    id: 'quicklywash',
    title: 'Quicklywash — Laundry Pickup & Delivery Platform',
    description: 'A laundry booking platform built for a client: customers book pickups, pay, and track orders, while admins, staff, and riders work from one dashboard.',
    longDescription: 'A client project built with Next.js, React, TypeScript, and PostgreSQL on AWS RDS through Prisma. It includes booking and pickup slots, cash and Razorpay payments, order tracking, email sign-in and Google sign-in, and an operations dashboard. Roles are enforced on the server, requests are rate limited, and payment webhooks are verified by signature.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'AWS RDS', 'Razorpay'],
    githubUrl: '', demoUrl: 'https://quicklywash.com/', imageUrl: '/images/quicklywash.png',
    category: 'fullstack', status: 'completed', featured: true, date: '2026-12',
    technologies: { frontend: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'], backend: ['API Routes', 'Prisma'], database: ['PostgreSQL (AWS RDS)'], tools: ['Razorpay'] },
  },
  {
    id: 'tokenloom',
    title: 'TokenLoom — Learn How LLMs Work',
    description: 'A free learning platform for AI engineering: a 36-lesson path from basic math to building a mini GPT, with interactive labs.',
    longDescription: 'TokenLoom pairs written lessons with hands-on labs. Learners can run Python in the browser, explore 3D Transformer views, and see what attention looks at in a sentence. It also has machine learning, deep learning, and Transformer courses. Built with Next.js, React, TypeScript, Tailwind CSS, Prisma, KaTeX, and Three.js, with Python scripts that train the lesson models.',
    tags: ['Next.js', 'TypeScript', 'Python', 'Transformers', 'Three.js'],
    githubUrl: '', demoUrl: 'https://llmlearning-six.vercel.app/', imageUrl: '/images/tokenloom.png',
    category: 'ai', status: 'in-progress', featured: true, date: '2026-12',
    technologies: { frontend: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Three.js'], backend: ['Prisma'], ai: ['Pythia-14M', 'Pyodide'] },
  },
  {
    id: 'agent-company',
    title: 'Agent Company — Multi-Agent AI System',
    description: 'Five AI agents (CEO, CTO, developer, HR, and marketing) take a product idea and produce plans, starter code, and launch copy.',
    longDescription: 'A multi-agent system built with CrewAI and Groq. Each agent gets its tools through MCP servers. A Go API queues jobs over NATS for Python workers, and a Next.js dashboard shows the agents, their progress, and the finished reports.',
    tags: ['CrewAI', 'Python', 'MCP', 'Go', 'Next.js'],
    githubUrl: '', demoUrl: '', imageUrl: '/images/agent-company.png',
    category: 'ai', status: 'in-progress', date: '2026',
    technologies: { frontend: ['Next.js', 'React'], backend: ['Go', 'NATS', 'Python'], ai: ['CrewAI', 'Groq', 'MCP'] },
  },
  {
    id: 'ai-platform-frontend',
    title: 'AI Platform Frontend — Agents & RAG',
    description: 'A responsive interface for AI agents and retrieval-augmented generation, with voice input, real-time chat, and reusable components.',
    longDescription: 'A Next.js and React frontend for agent and RAG workflows. Built with TypeScript and Tailwind CSS, including voice input, real-time chat, reusable UI components, and responsive layouts.',
    tags: ['Next.js', 'React', 'TypeScript', 'RAG', 'AI Agents'],
    githubUrl: '', demoUrl: 'https://rag-cite-source.vercel.app/', imageUrl: '/images/ai-agents-rag.png',
    category: 'ai', status: 'in-progress', date: '2026-01',
    technologies: { frontend: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'], ai: ['AI Agents', 'RAG'] },
  },
 {
  id: '1',
  title: "AvalokAI - AI Assisted Semester Exam Evaluation System",
  description: "Reads handwritten exam answers with a vision model, grades them against the rubric, and lets the teacher review every mark.",
  longDescription: "AvalokAI is a comprehensive AI-assisted exam evaluation system built with Next.js 14 and TypeScript. It enables teachers to upload student answer PDFs, extract handwritten text using OCR, evaluate answers using LLMs via Groq, and review results through an advanced split-screen approval interface. The platform features dashboard analytics, confidence scoring, teacher overrides, and scalable cloud deployment.",
  tags: ["Next.js", "TypeScript", "MongoDB", "PostgreSQL", "Groq", "OCR", "AI/ML"],
  githubUrl: "",
  demoUrl: "",
  imageUrl: "/images/avalok-ai.png",
  category: "ai",
  featured: true,
  stats: { stars: 0, forks: 0, issues: 0 },
  date: "2026-02",
  status: "in-progress",
  duration: "4 months",
  teamSize: 1,
  achievements: [
    "Built AI-assisted exam evaluation workflow",
    "Implemented split-screen teacher review system",
    "Integrated OCR pipeline for PDF answer sheets",
    "Designed scalable multi-phase AI evaluation architecture"
  ],
  technologies: {
    frontend: ["Next.js 14", "React 18", "TypeScript", "TailwindCSS", "Radix UI"],
    backend: ["Node.js", "API Routes", "Groq SDK"],
    database: ["PostgreSQL (Neon)", "MongoDB"],
    ai: ["Groq LLM", "Tesseract.js", "EasyOCR", "PDF.js"],
    tools: ["Vercel", "ESLint", "Prettier"]
  }
},

 {
  id: '11',
  title: "Rajaram Lavudya - Next.js Developer Portfolio",
  description: "The portfolio you are exploring: a responsive Next.js website with an interactive skills universe, project showcases, certificate previews, and a portfolio AI assistant.",
  longDescription: "Designed and built this portfolio with Next.js 16, React, TypeScript, and Tailwind CSS. Features include a responsive floating navigation dock, an interactive skills universe, project filtering, a certificate carousel with image previews, technical articles, and a dedicated Hire Me page. A Groq-powered assistant answers portfolio questions through streaming API responses. The interface adapts to mobile screens and respects reduced-motion preferences.",
  tags: ["Next.js", "TypeScript", "TailwindCSS", "Framer Motion", "Portfolio"],
  githubUrl: "https://github.com/lavudyaraja/Rajaram-s-portfolio.git",
  demoUrl: "https://www.lavudyaraja.in/",
  imageUrl: "/images/portfolio-current.png",
  category: "web",
  stats: { stars: 60, forks: 8, issues: 1 },
  date: "2026-02",
  status: "completed",
  duration: "2 months",
  teamSize: 1,
  achievements: [
    "Designed a responsive floating dock and app-style navigation menu",
    "Built the interactive skills universe, project gallery, and certificate carousel",
    "Integrated a streaming portfolio assistant with Groq",
    "Optimized performance with Next.js App Router architecture"
  ],
  technologies: {
    frontend: ["Next.js 16", "React", "TypeScript", "TailwindCSS", "Framer Motion"],
    backend: ["Next.js API Routes"],
    database: ["Static Data / Optional APIs"],
    design: ["Lucide React", "Responsive Grid Systems"],
    tools: ["Vercel", "ESLint", "PostCSS"]
  }
},
 {
  id: '12',
  title: "TomatoGuard AI - Forensic Pathological Intelligence",
  description: "Classifies tomato leaf diseases with Vision Transformers at 98% accuracy, and shows heatmaps of where the model looked.",
  longDescription: "TomatoGuard AI is a state-of-the-art diagnostic ecosystem that transforms agricultural pathology. Using a multi-model ensemble (MaxViT, CoAtNet, NextViT) and Explainable AI (XAI) with attention rollout, it classifies 10 classes of tomato leaf diseases with 98% accuracy. The platform features prediction confidence analysis, disease severity assessment (grad-CAM heatmap analysis), and Smart Confusion warnings. It integrates Llama 4 Scout Vision for real-time pathology reports and Neon DB for persistence.",
  tags: ["Next.js", "FastAPI", "PyTorch", "Vision Transformers", "Explainable AI (XAI)", "PostgreSQL"],
  githubUrl: "https://github.com/lavudyaraja/Tomatoguard-ai.git",
  demoUrl: "https://tomatoguard-ai.vercel.app/",
  imageUrl: "/images/tomatoguard.png",
  category: "ai",
  featured: true,
  stats: { stars: 85, forks: 10, issues: 0 },
  date: "2026-06",
  status: "completed",
  duration: "3 months",
  teamSize: 1,
  achievements: [
    "Built multi-model ensemble using MaxViT, CoAtNet, and NextViT architectures",
    "Achieved 98% classification accuracy across 10 distinct pathological leaf classes",
    "Implemented attention-rollout and Grad-CAM for dual-perspective explainability (XAI)",
    "Developed prediction confidence metrics, uncertainty scoring, and disease severity assessment",
    "Integrated Llama 4 Scout Vision for generating clinical-grade treatment protocols"
  ],
  technologies: {
    frontend: ["Next.js 16.2", "React 19", "TypeScript", "TailwindCSS 4", "Framer Motion", "Shadcn/ui"],
    backend: ["FastAPI", "Python", "REST API", "Uvicorn"],
    database: ["PostgreSQL (Neon DB)", "Cloudinary V2"],
    ai: ["PyTorch", "Computer Vision", "Transformers", "Groq API"],
    tools: ["Git", "Docker", "Hugging Face Spaces"]
  }
}
];
