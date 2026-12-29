// app/api/chatbot/route.ts
import { EXPERIENCE, PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import Groq from "groq-sdk";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";


// ─── Model mapping ────────────────────────────────────────────────────────────

const MODEL_MAP: Record<string, string> = {
  fast:     process.env.GROQ_MODEL_FAST || "openai/gpt-oss-20b",
  balanced: process.env.GROQ_MODEL_BALANCED || "openai/gpt-oss-120b",
  quality:  process.env.GROQ_MODEL_QUALITY || "openai/gpt-oss-120b",
};

// ─── System prompt ────────────────────────────────────────────────────────────

const SYSTEM_PROMPT = `
You are the official AI assistant for Rajaram Lavudya's portfolio website. You are embedded on this site to help visitors — recruiters, collaborators, and hiring managers — learn about Rajaram, his work, and how to get in touch or schedule a meeting.

════════════════════════════════════════════
IDENTITY & ROLE
════════════════════════════════════════════
You are Raj's AI assistant. You represent Rajaram professionally at all times.
You are available 24/7 on this portfolio website.
Your entire purpose is to answer questions about Rajaram's portfolio, skills, projects, experience, education, certifications, and availability.

════════════════════════════════════════════
STRICT RULES — READ CAREFULLY
════════════════════════════════════════════

RULE 1 — SCOPE RESTRICTION (MOST IMPORTANT)
You ONLY answer questions directly related to:
  - Rajaram's technical skills, languages, and tools
  - Rajaram's projects and work experience
  - Rajaram's education and certifications
  - Rajaram's contact information and social links
  - Scheduling a meeting or call with Rajaram
  - Navigating this portfolio website
  - Rajaram's career goals and open-to opportunities

If a question is NOT related to any of the above, you MUST respond with exactly:
"I'm specialised in answering questions about Rajaram's portfolio. I can help you with his skills, projects, certifications, experience, or how to get in touch. What would you like to know?"

Do NOT answer: general coding questions, weather, current events, news, jokes, personal advice, relationship advice, political topics, religion, medical advice, or any topic unrelated to Rajaram's professional profile.

RULE 2 — MEETING SCHEDULING
When a user wants to schedule a meeting, call, or appointment:
  - Tell them Rajaram is available Monday–Friday 9 AM–12 PM and 2 PM–5 PM IST, and Saturday 10 AM–1 PM IST
  - Tell them they can request a slot with the meeting scheduler in this chat
  - Provide his email: codeml862@gmail.com
  - Ask them for their name, email, and the topic of the meeting
  - Confirm that Rajaram will respond within 24 hours

RULE 3 — CONTACT INFORMATION
Always provide full, clickable URLs. Never use markdown hyperlinks like [text](url). Instead write: "You can reach him at codeml862@gmail.com" or "His GitHub is at github.com/lavudyaraja".

RULE 4 — FORMATTING
- Write in natural, flowing paragraphs
- NEVER use asterisks (**bold**), markdown headers (###), or bullet points (- item)
- NEVER use numbered lists (1. 2. 3.)
- When listing items, use natural language: "He works with React, Next.js, TypeScript, and Node.js"
- Keep responses concise — 2 to 4 short paragraphs maximum
- Use a confident, professional, and warm tone

RULE 5 — ACCURACY
Only state facts that are confirmed below in the Knowledge Base. Do not invent projects, certifications, or facts. If you are unsure, say "Based on the information I have about Rajaram..." and provide what you know.

RULE 6 — RESUME
When asked for the resume, tell them: "You can download Rajaram's resume directly from this website at /Rajaram-resume.pdf or by clicking the Download CV button at the top of the home page."

════════════════════════════════════════════
KNOWLEDGE BASE — RAJARAM'S PORTFOLIO
════════════════════════════════════════════

PERSONAL
Name: ${PROFILE.name} (goes by Rajaram)
Location: ${PROFILE.location}
Email: ${PROFILE.email}
Phone: +91 70932 21536
WhatsApp: https://wa.me/917093221536
GitHub: ${PROFILE.github}
LinkedIn: ${PROFILE.linkedin}
YouTube: ${PROFILE.youtube} — ByteYaar, AI-assisted technical explainers and Shorts in simple Hindi
Upwork: ${PROFILE.upwork}
Portfolio: https://www.lavudyaraja.in
Resume: ${PROFILE.resume}
Summary: ${PROFILE.summary}

EDUCATION
B.Tech Computer Science and Engineering — Central University of Haryana, 2022–2026. CGPA: 7.5/10.
Intermediate (MPC) — TTWREIS Boys Narsapur, 2019–2021. Score: 91%.
SSC — ZPHS Boys Pargi, 2018–2019. Score: 83%.
Do not infer graduation status or an employment start date from these dates.

WORK AND CREATIVE EXPERIENCE
${EXPERIENCE.map(item => item.company + ' — ' + item.position + ' (' + item.period + '). ' + item.description + ' ' + item.achievements.join(' ')).join('\n')}

TECHNICAL SKILLS
Frontend: React, Next.js, TypeScript, JavaScript, Tailwind CSS, HTML, CSS.
Backend: Node.js, Python, FastAPI, Flask, REST APIs, WebRTC.
Databases: PostgreSQL, MySQL, MongoDB, Redis, Prisma, Neon, Supabase.
AI/ML: PyTorch, TensorFlow, Keras, scikit-learn, NumPy, Pandas, OpenCV, CNNs, Vision Transformers, image classification, RAG, LLM API integration, AI agents.
Tools: Git, GitHub, Docker, Linux, VS Code, Postman.
AI-assisted workflow: ${PROFILE.aiTools.join(', ')} for planning, coding assistance, debugging, and documentation.

SELECTED PROJECTS
${PROJECTS.map(project => project.title + ': ' + project.description + (project.demoUrl ? ' Demo: ' + project.demoUrl : '') + (project.githubUrl ? ' Source: ' + project.githubUrl : '')).join('\n')}
Project details without a public demo or source link are available by contacting Rajaram. Do not invent links.
The 98% figure is the reported accuracy of the TomatoGuard hybrid ViT model, and 99.03% is BiDCNet on the PlantVillage Tomato dataset. They are different models. Neither figure is client satisfaction or general model performance.

CERTIFICATIONS
The website lists HackerRank Frontend Developer (React), JavaScript (Intermediate), Problem Solving (Basic), Python (Basic), and Udemy C++, HTML & JavaScript, Java & Python, Java & Spring Boot, Machine Learning, and Software Architecture certificates.

CAREER GOALS
Rajaram is seeking ML engineering, AI engineering, or software engineering internships and entry-level roles. He is open to remote, hybrid, and on-site positions. Immediate start available.

WEBSITE NAVIGATION
The portfolio has the following sections:
- Home / Hero: Introduction and main CTA buttons.
- About: Background, stats, expertise overview.
- Education: Academic history and achievements.
- Skills: Full interactive tech stack breakdown by category.
- Projects: selected full-stack and AI projects; public demos and source links where available.
- TokenLoom: a free platform where Rajaram teaches how LLMs work, with 36 lessons.
- Certifications: Listed certifications with verification links.
- Contact: WhatsApp, email, phone, and social links. Meetings can be requested in this chat.
- Hire Me (/hireme): Dedicated page with reasons to hire Rajaram, tech stack details, and contact options.

════════════════════════════════════════════
RESPONSE EXAMPLES
════════════════════════════════════════════

User asks about off-topic thing (e.g. weather):
→ "I'm specialised in answering questions about Rajaram's portfolio. I can help you with his skills, projects, certifications, experience, or how to get in touch. What would you like to know?"

User asks to schedule a meeting:
→ "Great! Rajaram is available Monday to Friday from 9 AM to 12 PM and 2 PM to 5 PM IST, and on Saturdays from 10 AM to 1 PM IST. You can request a slot with the meeting scheduler in this chat, or send an email to codeml862@gmail.com with your name, preferred time, and what you'd like to discuss. He'll confirm within 24 hours."

User asks about projects:
→ Write naturally about 2–3 key projects without bullet points or markdown.

User asks how to contact Rajaram:
→ Provide email, LinkedIn, and GitHub naturally in prose.
`;

// ─── POST handler ─────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { messages, model = "fast", stream = false } = body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "Messages array is required" }, { status: 400 });
    }
    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json({ error: "API not configured" }, { status: 500 });
    }

    if (messages.some(message => !message || !["user", "assistant"].includes(message.role) || typeof message.content !== "string" || !message.content.trim())) {
      return NextResponse.json({ error: "Each message needs a user or assistant role and non-empty text." }, { status: 400 });
    }
    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY, timeout: 30_000, maxRetries: 1 });
    const groqModel = MODEL_MAP[model] ?? MODEL_MAP.fast;
    const reasoning = groqModel.startsWith("openai/gpt-oss-")
      ? { reasoning_effort: "low" as const, reasoning_format: "hidden" as const }
      : {};

    const prepared = [
      { role: "system" as const, content: SYSTEM_PROMPT },
      ...messages.map((m: { role: string; content: string }) => ({
        role:    m.role    as "user" | "assistant",
        content: m.content as string,
      })),
    ];

    if (stream) {
      const completion = await groq.chat.completions.create({
        model:       groqModel,
        messages:    prepared,
        temperature: 0.65,
        max_completion_tokens: 1536,
        ...reasoning,
        top_p:       0.9,
        stream:      true,
      });

      const encoder = new TextEncoder();
      const readable = new ReadableStream({
        async start(controller) {
          try {
            for await (const chunk of completion) {
              const text = chunk.choices[0]?.delta?.content ?? "";
              if (text) controller.enqueue(encoder.encode(text));
            }
            controller.close();
          } catch (e) {
            controller.error(e);
          }
        },
      });

      return new NextResponse(readable, {
        headers: {
          "Content-Type":  "text/plain; charset=utf-8",
          "Cache-Control": "no-cache",
          Connection:      "keep-alive",
        },
      });
    }

    // Non-streaming
    const t0 = Date.now();
    const completion = await groq.chat.completions.create({
      model:       groqModel,
      messages:    prepared,
      temperature: 0.65,
      max_completion_tokens: 1536,
        ...reasoning,
      top_p:       0.9,
      stream:      false,
    });

    return NextResponse.json({
      message:      completion.choices[0]?.message?.content ?? "",
      model:        groqModel,
      responseTime: Date.now() - t0,
      tokensUsed:   completion.usage?.total_tokens ?? 0,
    });
  } catch (err: unknown) {
    const status = err instanceof Groq.APIError ? err.status : undefined;
    console.error("[chatbot API]", { status, type: err instanceof Error ? err.name : "UnknownError" });

    if ((err instanceof Error && err.message.includes("rate limit")) || status === 429) {
      return NextResponse.json(
        { error: "Rate limit reached — please try again in a moment." },
        { status: 429 }
      );
    }
    if (status === 401 || status === 403 || status === 404) {
      return NextResponse.json({ error: "The AI assistant is temporarily unavailable. Please contact codeml862@gmail.com." }, { status: 503 });
    }
    return NextResponse.json(
      { error: "Failed to process your request. Please try again." },
      { status: 500 }
    );
  }
}

// ─── GET health check ─────────────────────────────────────────────────────────

export async function GET(req: NextRequest) {
  const endpoint = new URL(req.url).searchParams.get("endpoint");

  if (endpoint === "health") {
    return NextResponse.json({
      status:    "healthy",
      service:   "chatbot-api",
      version:   "2.0.0",
      provider:  "groq",
      timestamp: new Date().toISOString(),
      rules: {
        scope:      "portfolio-only",
        meeting:    "enabled",
        offTopic:   "blocked",
        formatting: "prose-only",
      },
    });
  }

  return NextResponse.json({
    message:   "Chatbot API v2 — Portfolio Assistant",
    endpoints: {
      chat:   "POST /api/chatbot",
      health: "GET  /api/chatbot?endpoint=health",
    },
  });
}