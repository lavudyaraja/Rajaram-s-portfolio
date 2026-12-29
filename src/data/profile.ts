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
  youtube: "https://www.youtube.com/@thebyteyaar",
  upwork: "https://www.upwork.com/freelancers/~01fe446ec16ca5fe06",
  aiTools: ["Claude", "ChatGPT"],
  summary: "I build full-stack web applications and AI-powered software using Next.js, React, TypeScript, and Python. My work connects responsive interfaces with backend APIs, databases, and machine learning systems.",
} as const;

type Experience = {
  company: string;
  position: string;
  period: string;
  description: string;
  achievements: string[];
  icon: "printer" | "leaf" | "shirt" | "play";
  tags: [string, string, string];
  /** The two main roles get the large cards. */
  featured?: boolean;
  result?: { value: string; label: string };
  image?: string;
  shorts?: { id: string; title: string }[];
  link?: { label: string; href: string };
};

export const EXPERIENCE: Experience[] = [
  {
    company: "KatterPrint",
    position: "Full-Stack Software Developer",
    period: "June 2026 – Present",
    description: "A self-service printing platform. Upload from your phone, scan the printer, pay, and print.",
    achievements: [
      "Built the website, the Android app, and the admin and vendor dashboards.",
      "Wrote the print queue, so two phones can never take the same printer.",
      "Added Razorpay payments, refunds, and PDF processing.",
    ],
    icon: "printer",
    tags: ["Next.js", "Razorpay", "PDF"],
    featured: true,
    result: { value: "4", label: "parts built: Android app, backend, dashboards, and website" },
    image: "/images/katterprint.webp",
    link: { label: "Read the case study", href: "/projects/katterprint/" },
  },
  {
    company: "Quicklywash",
    position: "Freelance Full-Stack Developer",
    period: "November – December 2026",
    description: "A laundry pickup and delivery platform, built for a client and live today.",
    achievements: [
      "Built booking, cash and Razorpay payments, and order tracking.",
      "Gave admins, staff, and riders one dashboard, each with their own access.",
      "Set up PostgreSQL on AWS with rate limits and verified payment webhooks.",
    ],
    icon: "shirt",
    tags: ["Next.js", "PostgreSQL", "AWS"],
    result: { value: "27", label: "database tables behind a live site" },
    image: "/images/quicklywash.webp",
    link: { label: "Open quicklywash.com", href: "https://quicklywash.com/" },
  },
  {
    company: "University of Delhi",
    position: "Research Intern",
    period: "January – June 2026",
    description: "Proposed BiDCNet, a CNN-Transformer that finds diseases in tomato leaves.",
    achievements: [
      "Reached 99.03% accuracy on the PlantVillage Tomato dataset.",
      "Used Grad-CAM++ heatmaps to show which part of the leaf decided the answer.",
      "Put the PyTorch model in a web app anyone can try.",
    ],
    icon: "leaf",
    tags: ["PyTorch", "CNN-Transformer", "Grad-CAM++"],
    featured: true,
    result: { value: "99.03%", label: "accuracy with BiDCNet on PlantVillage Tomato" },
    image: "/images/tomatoguard.webp",
    link: { label: "Try the model", href: "https://tomatoguard-ai.vercel.app/" },
  },
  {
    company: "ByteYaar",
    position: "Creator",
    period: "Ongoing",
    description: "My YouTube channel. Short videos that explain AI, phones, and the internet in simple Hindi.",
    achievements: [
      "Write, animate, and narrate each video with the help of AI tools.",
      "Cover AI memory, computer hardware, online safety, and everyday apps.",
    ],
    icon: "play",
    tags: ["AI", "Phones", "Internet"],
    result: { value: "15+", label: "Shorts published" },
    shorts: [
      { id: "aYatw-C7WKI", title: "Factory reset: can your photos come back?" },
      { id: "GRAlfUH0qa0", title: "4 NFC sticker tricks" },
      { id: "37vgPuZStH0", title: "4 new WhatsApp features" },
    ],
    link: { label: "@thebyteyaar", href: PROFILE.youtube },
  },
];
