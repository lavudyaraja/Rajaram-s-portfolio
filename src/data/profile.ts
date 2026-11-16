// Profile identity follows the user's latest instructions; work details come
// from the resume and the reviewed Upwork profile.
export const PROFILE = {
  name: "Rajaram Lavudya",
  location: "Delhi, India",
  shortLocation: "Delhi, IN",
  role: "ML Engineer & Full-Stack Developer",
  email: "codeml862@gmail.com",
  resume: "/Rajaram-resume.pdf",
  github: "https://github.com/lavudyaraja",
  linkedin: "https://www.linkedin.com/in/lavudyaraja5228/",
  youtube: "https://www.youtube.com/@thebasicsroom",
  upwork: "https://www.upwork.com/freelancers/~01fe446ec16ca5fe06",
  aiTools: ["Claude", "Cursor", "ChatGPT"],
  summary: "I build full-stack web applications and AI-powered software using Next.js, React, TypeScript, and Python. My work connects responsive interfaces with backend APIs, databases, and machine learning systems.",
} as const;

export const EXPERIENCE = [
  {
    company: "KatterPrint",
    position: "Full-Stack Software Developer",
    period: "Product development",
    description: "Developing a smart self-service printing platform with web applications and printing-kiosk workflows.",
    achievements: [
      "Admin and vendor dashboards built with Next.js, React, TypeScript, and Tailwind CSS.",
      "Backend APIs, database integrations, PDF uploads, document processing, and print-order flows.",
      "Razorpay payment integration, file storage, deployment, and application architecture.",
    ],
    tags: ["Next.js", "TypeScript", "PDF processing", "Razorpay"],
  },
  {
    company: "Vision AI Research Organisation",
    position: "Machine Learning Intern",
    period: "June – July 2024",
    description: "Worked on machine learning models, preprocessing, and recommendation systems.",
    achievements: [
      "Hybrid recommendation logic combining collaborative and content-based filtering.",
      "Data preprocessing, model training, and evaluation of personalized recommendations.",
      "Python-based experimentation and inference integration.",
    ],
    tags: ["Python", "Machine Learning", "Recommendation Systems"],
  },
  {
    company: "BasicRoom",
    position: "AI-Assisted Educational Video Creator",
    period: "Independent channel",
    description: "Creating educational videos and Shorts that explain technology in accessible language.",
    achievements: [
      "Technical explainers about AI agents, AI memory, computer hardware, the internet, and digital safety.",
      "Visual storytelling with narration, diagrams, and on-screen captions.",
    ],
    tags: ["AI video creation", "Technical explainers", "YouTube Shorts"],
    href: PROFILE.youtube,
  },
];
