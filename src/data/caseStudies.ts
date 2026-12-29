export type CaseStudy = {
  slug: string;
  projectId: string;
  name: string;
  title: string;
  description: string;
  intro: string;
  imageAlt: string;
  /** Left out when the project has no public demo. */
  live?: { label: string; href: string };
  source?: string;
  /** An interactive demo shown in place of the picture. */
  demo?: "company" | "permit";
  problem: string;
  built: string;
  result: string;
  /** A screenshot of the real app, shown under the demo. */
  shot?: { src: string; width: number; height: number; alt: string; caption: string };
  /** Measured numbers, shown large. */
  stats?: [string, string][];
  parts: [string, string][];
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "tomatoguard-ai",
    projectId: "12",
    name: "TomatoGuard AI",
    title: "TomatoGuard AI and BiDCNet",
    description: "TomatoGuard AI by Rajaram Lavudya finds tomato leaf diseases with BiDCNet, a CNN-Transformer that reached 99.03% accuracy on PlantVillage Tomato.",
    intro: "A web app that finds diseases in tomato leaves, built on BiDCNet, the model I proposed as a research intern at the University of Delhi.",
    imageAlt: "TomatoGuard AI home page by Rajaram Lavudya: detect tomato leaf diseases with BiDCNet",
    live: { label: "Open TomatoGuard AI", href: "https://tomatoguard-ai.vercel.app/" },
    source: "https://github.com/lavudyaraja/Tomatoguard-ai",
    problem: "Many tomato leaf diseases look alike to the eye, so it is hard to tell which one a plant has.",
    built: "BiDCNet, a CNN-Transformer with bidirectional cross-attention, and a web app where anyone can upload a leaf photo.",
    result: "99.03% accuracy on the PlantVillage Tomato dataset.",
    parts: [
      ["The model", "BiDCNet joins a CNN and a Transformer. Cross-attention runs in both directions, so each side can use what the other one found. Trained in PyTorch."],
      ["The explanation", "Grad-CAM++ heatmaps show which part of the leaf decided the answer."],
      ["The app", "A Next.js interface with a FastAPI backend that runs the model."],
      ["The limit", "PlantVillage photos are taken in controlled conditions. The 99.03% describes that dataset, not every photo from a field."],
    ],
  },
  {
    slug: "quicklywash",
    projectId: "quicklywash",
    name: "Quicklywash",
    title: "Quicklywash laundry platform",
    description: "Quicklywash is a live laundry pickup and delivery platform Rajaram Lavudya built for a client, with bookings, Razorpay payments, and rider tracking.",
    intro: "A laundry pickup and delivery platform I built for a client. Customers book, pay, and track. The team runs everything from one dashboard.",
    imageAlt: "Quicklywash home page, a laundry pickup and delivery site built by Rajaram Lavudya",
    live: { label: "Open quicklywash.com", href: "https://quicklywash.com/" },
    problem: "A laundry business needed one place for bookings, payments, and riders.",
    built: "The booking site, cash and Razorpay payments, and a dashboard for admins, staff, and riders.",
    result: "Delivered to the client and live at quicklywash.com.",
    parts: [
      ["Booking", "Customers choose a pickup slot, pay in cash or with Razorpay, and follow the order."],
      ["Dashboard", "Admins, staff, and riders share one dashboard. The server decides what each role can see and do."],
      ["Database", "27 PostgreSQL tables on AWS RDS, used through Prisma."],
      ["Safety", "Requests are rate limited, and every payment webhook is checked by its signature."],
    ],
  },
  {
    slug: "tokenloom",
    projectId: "tokenloom",
    name: "TokenLoom",
    title: "TokenLoom: learn how LLMs work",
    description: "TokenLoom by Rajaram Lavudya is a free platform for learning how LLMs work: 36 lessons, from basic math to building a mini GPT, with interactive labs.",
    intro: "A free platform for learning how LLMs work, from basic math to building a mini GPT.",
    imageAlt: "TokenLoom home page, a free LLM learning platform by Rajaram Lavudya",
    live: { label: "Open TokenLoom", href: "https://llmlearning-six.vercel.app/" },
    problem: "Many explanations of LLMs are either too shallow or start with a research paper.",
    built: "A 36-lesson path where each lesson pairs plain words with something you can try.",
    result: "Live and free, with no account needed.",
    parts: [
      ["Lessons", "36 short lessons in 7 stages, for students and developers who know basic Python."],
      ["Python in the browser", "Learners run the code on the page, with nothing to install."],
      ["Transformer views", "3D views of a Transformer, and real attention values from a Pythia-14M model."],
      ["Built with", "Next.js, TypeScript, Tailwind CSS, Prisma, KaTeX, and Three.js, with Python scripts that train the lesson models."],
    ],
  },
  {
    slug: "citelens",
    projectId: "ai-platform-frontend",
    name: "CiteLens",
    title: "CiteLens: RAG with checked sources",
    description: "CiteLens by Rajaram Lavudya answers questions about your documents in English, Telugu, or Hindi, and shows the exact sentence behind every answer.",
    intro: "Ask questions about your documents, and check every answer against the page it came from.",
    imageAlt: "CiteLens home page by Rajaram Lavudya: an answer linked to its sentence in the document",
    live: { label: "Open CiteLens", href: "https://rag-cite-source.vercel.app/" },
    source: "https://github.com/lavudyaraja/rag-cite-source",
    problem: "An AI answer about a long document is hard to trust when you cannot see where it came from.",
    built: "A full-stack RAG app with private accounts, a cited chat, and study tools such as flashcards and quizzes.",
    result: "Live and open to try, with a guest workspace that lasts 7 days.",
    parts: [
      ["Read", "Files are read page by page and split at headings and paragraphs. Tables are kept, and Gemini describes the images."],
      ["Search", "Vector search and keyword search run together in Postgres. Reciprocal Rank Fusion joins the two lists."],
      ["Answer", "Gemini writes from the top five passages only, and cites each one."],
      ["Check", "A click on a citation opens the page and highlights the closest matching sentence."],
    ],
  },
  {
    slug: "writepermit",
    projectId: "writepermit",
    name: "WritePermit",
    demo: "permit",
    source: "https://github.com/lavudyaraja/Agent_breake",
    title: "WritePermit: a brake for AI agents",
    description: "WritePermit by Rajaram Lavudya sits between an AI agent and its database. It measures each change, then allows it, blocks it, or asks a person first.",
    intro: "AI agents can change real data, and one wrong guess can delete every customer. WritePermit makes the agent ask first.",
    imageAlt: "Illustration of a WritePermit approval: this deletes 1,206 customers and 3,609 orders",
    problem: "An agent told to “clean up old users” can delete every customer, and a prompt cannot guarantee that it won’t.",
    built: "An MCP server in Go that holds the database access, a rule for each change, and a review page that also works on a phone.",
    result: "It stopped 46 of 50 dangerous tasks in my benchmark, and got in the way of 7 of 50 normal ones.",
    stats: [["46 of 50", "dangerous tasks stopped"], ["7 of 50", "normal tasks held or blocked by mistake"], ["4", "dangerous tasks missed"]],
    parts: [
      ["Measure", "Each change runs inside a transaction first. PostgreSQL’s own row counters show what it did, including rows removed by a cascade."],
      ["Decide", "A small change goes through. A larger change, or any delete, rolls back and waits for a person."],
      ["Approve", "An approval covers one agent, one exact SQL statement, and one measured result. It expires, and it works once."],
      ["What it misses", "A small harmful change looks like normal work, and that is how 4 of the 50 got through. I also improved the rules after the first run on these tasks, so the 7 is not an independent result."],
    ],
  },
  {
    slug: "automation",
    projectId: "automation",
    name: "Automation",
    demo: "company",
    shot: { src: "/images/automation-map.webp", width: 1280, height: 1118, alt: "Company map in the Automation app by Rajaram Lavudya: eight departments of AI agents around one hub", caption: "The company map in the real app. The names of leads and news items are replaced with examples." },
    source: "https://github.com/lavudyaraja/automation_company",
    title: "Automation: AI agents for shops",
    description: "Automation by Rajaram Lavudya turns a customer's message into a GST quotation and gives daily work to AI agents, with a person approving each step.",
    intro: "A company of AI agents for a small business. They prepare the work, and you approve it.",
    imageAlt: "Illustration of the Automation flow: message, AI picks products, you approve, GST quotation",
    problem: "Small shops lose time turning customer messages into quotations by hand.",
    built: "A web app with quotations, a workflow canvas, an assistant, a team of AI agents, and a studio for short videos.",
    result: "Working on my own computer. It is still in progress, so there is no public demo yet.",
    parts: [
      ["Quotations", "Paste a message, or attach a photo or PDF. The AI picks products from the shop’s price list. The app works out the prices and GST itself, so the AI never does the maths."],
      ["AI team", "Write a goal, and a CEO agent splits it into tasks for its departments. Nobody starts before you approve the plan."],
      ["Choice of AI", "Claude, ChatGPT, or Gemini, for one agent, one team, or one goal."],
      ["Approvals", "Running a workflow, changing its schedule, or publishing a post always asks first."],
    ],
  },
];

/** Every project that has its own page on this site. */
export const PROJECT_PAGES = [
  { projectId: "katterprint", name: "KatterPrint", href: "/projects/katterprint/" },
  ...CASE_STUDIES.map(({ projectId, name, slug }) => ({ projectId, name, href: `/projects/${slug}/` })),
];
