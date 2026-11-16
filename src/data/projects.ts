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
    id: 'ai-meetings',
    title: 'AI-Powered Meeting Management Platform',
    description: 'Video conferencing with WebRTC, a synchronized whiteboard, and AI transcription, translation, and meeting summaries.',
    longDescription: 'A React and Node.js video-conferencing application using WebRTC for peer-to-peer communication. Includes a collaborative whiteboard and AI-assisted speech, transcription, translation, and summarization workflows using the OpenAI API and Python.',
    tags: ['React', 'Node.js', 'WebRTC', 'OpenAI API', 'Python'],
    githubUrl: '', demoUrl: '', imageUrl: '',
    category: 'ai', status: 'completed', date: '2025-11',
    technologies: { frontend: ['React'], backend: ['Node.js', 'Python', 'WebRTC'], ai: ['OpenAI API', 'Transcription', 'Summarization'] },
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
  description: "AI-powered semester exam evaluation platform with OCR, LLM-based grading, and teacher review workflows.",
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
  id: '2',
  title: "Machine Learning Framework Setup",
  description: "A comprehensive full-stack machine learning platform with preprocessing pipeline, model training, evaluation, and deployment using Next.js and FastAPI.",
  longDescription: "A production-ready full-stack ML framework that enables dataset upload, automated preprocessing, model training, evaluation, and deployment. Built with Next.js 16 and FastAPI, it provides a complete end-to-end machine learning workflow including missing value handling, feature engineering, hyperparameter tuning, cross-validation, ROC/AUC analysis, and real-time inference APIs.",
  tags: ["Next.js", "TypeScript", "FastAPI", "Scikit-learn", "Machine Learning"],
  githubUrl: "https://github.com/lavudyaraja/Machine-learning-platform.git",
  demoUrl: "https://ml-framework-demo.vercel.app",
  imageUrl: "./images/mlframework.png",
  category: "ai",
  stats: { stars: 120, forks: 18, issues: 4 },
  date: "2026-01",
  status: "completed",
  duration: "4 months",
  teamSize: 1,
  achievements: [
    "Built end-to-end ML pipeline with 7-step preprocessing workflow",
    "Implemented automated model training and hyperparameter tuning",
    "Developed real-time inference API using FastAPI",
    "Created interactive dataset upload and exploration system"
  ],
  technologies: {
    frontend: ["Next.js 16", "TypeScript", "TailwindCSS", "Framer Motion", "Shadcn/ui"],
    backend: ["FastAPI", "Python", "REST API"],
    database: ["Local Storage / Optional PostgreSQL"],
    ai: ["Scikit-learn", "Pandas", "NumPy"],
    tools: ["Docker", "Vercel", "Git", "Joblib"]
  }
},

  {
  id: '9',
  title: "Maternal Health Risk Predictor",
  description: "A machine learning-powered healthcare web application that predicts maternal pregnancy risk levels using patient vitals and medical history.",
  longDescription: "Maternal Health Risk Predictor is a machine learning-based healthcare application that classifies pregnancy risk into Low, Mid, and High categories using multiple ML algorithms. Built with Streamlit, Scikit-learn, and TensorFlow, the system enables real-time predictions, probability analysis, and clinical recommendations based on patient medical data. The platform supports multiple models including Logistic Regression, SVM, Decision Tree, Random Forest, and MLP neural networks with interactive dashboards and model comparison features.",
  tags: ["Python", "Machine Learning", "Streamlit", "TensorFlow", "Scikit-learn", "Healthcare AI"],
  githubUrl: "https://github.com/lavudyaraja/Maternal_Health_Risk_Predictor_Hackathon.git",
  demoUrl: "https://maternalhealthriskpredictorhackathon-kup8dpffq3nxqfsqfh4o.streamlit.app/",
  imageUrl: "./images/maternalhealth.png",
  category: "ai",
  stats: { stars: 95, forks: 12, issues: 2 },
  date: "2025-12",
  status: "completed",
  duration: "2 months",
  teamSize: 1,
  achievements: [
    "Developed multi-model maternal risk prediction system",
    "Achieved ~97% accuracy using Logistic Regression and SVM",
    "Implemented real-time clinical risk assessment dashboard",
    "Built interactive healthcare UI with Streamlit"
  ],
  technologies: {
    frontend: ["Streamlit"],
    backend: ["Python"],
    ai: ["Scikit-learn", "TensorFlow", "Random Forest", "SVM", "MLP"],
    database: ["Local Dataset"],
    tools: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Joblib"]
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
  description: "A hyper-sophisticated agricultural pathology platform powered by Multimodal Vision Transformers (MaxViT, CoAtNet, NextViT) and Explainable AI (XAI) to classify tomato leaf diseases with 98% accuracy.",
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

export const SIMPLE_PROJECTS = [
 {
  id: '12',
  title: "TOMATOGUARD AI - FORENSIC PATHOLOGICAL INTELLIGENCE",
  description: "A hyper-sophisticated agricultural pathology platform powered by Multimodal Vision Transformers (MaxViT, CoAtNet, NextViT) and Explainable AI (XAI) to classify tomato leaf diseases with 98% accuracy.",
  tags: ["Nextjs", "FastAPI", "PyTorch", "XAI", "PostgreSQL"],
  githubUrl: "https://github.com/lavudyaraja/Tomatoguard-ai.git",
  demoUrl: "https://tomatoguard-ai.vercel.app/",
  imageUrl: "/images/tomatoguard.png",
  color: "red",
  featured: true
},
 {
  id: '7',
  title: "AVALOKAI - AI ASSISTED SEMESTER EXAM EVALUATION SYSTEM",
  description: "A comprehensive AI-powered exam evaluation platform that allows teachers to upload answer PDFs, extract text using OCR, generate AI-based marks with confidence scoring, and review evaluations through an intuitive split-screen workflow.",
  tags: ["Nextjs", "Typescript", "Groq", "OCR", "MongoDB", "PostgreSQL"],
  githubUrl: "",
  demoUrl: "",
  imageUrl: "/images/avalok-ai.png",
  color: "indigo",
  featured: true
},

 {
  id: '8',
  title: "MACHINE LEARNING FRAMEWORK SETUP - FULL STACK ML PIPELINE",
  description: "A full-stack machine learning framework built with Next.js, TypeScript, and FastAPI providing complete ML workflow including preprocessing, model training, evaluation, and real-time deployment.",
  tags: ["Nextjs", "Typescript", "FastAPI", "Scikit-learn", "Pandas", "ML"],
  githubUrl: "https://github.com/your-repo/ml-framework",
  demoUrl: "https://your-ml-framework.vercel.app/",
  imageUrl: "./images/mlframework.png",
  color: "green",
  featured: true
},

  {
    id: '9',
    title: "Task Management App",
    description: "A collaborative task management application with real-time updates, team collaboration features, and advanced project tracking capabilities.",
    tags: ["Vue.js", "Firebase", "Socket.io", "Vuetify"],
    githubUrl: "https://github.com/your/taskmanager",
    demoUrl: "https://taskmanager-demo.com",
    imageUrl: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop&crop=center",
    color: "orange"
  },
  {
    id: '10',
    title: "Weather Dashboard",
    description: "An interactive weather dashboard providing real-time weather data, forecasts, and climate analytics with beautiful data visualizations.",
    tags: ["React", "D3.js", "OpenWeather API", "Chart.js"],
    githubUrl: "https://github.com/your/weather-dashboard",
    demoUrl: "https://weather-dashboard.com",
    imageUrl: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop&crop=center",
    color: "cyan"
  },
  {
    id: '11',
    title: "Social Media Analytics",
    description: "A comprehensive social media analytics platform that tracks engagement, analyzes trends, and provides actionable insights for content creators.",
    tags: ["Angular", "Python", "FastAPI", "PostgreSQL"],
    githubUrl: "https://github.com/your/social-analytics",
    demoUrl: "https://social-analytics-demo.com",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&crop=center",
    color: "purple"
  }
];
