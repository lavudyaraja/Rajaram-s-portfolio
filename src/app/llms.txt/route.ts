import { CASE_STUDIES } from "@/data/caseStudies";
import { SERVICES } from "@/data/hire";
import { EXPERIENCE, PROFILE } from "@/data/profile";

export const dynamic = "force-static";

const SITE = "https://www.lavudyaraja.in";

/** A plain-text summary of the site for AI assistants, built from the same data as the pages. */
export function GET() {
  const text = `# ${PROFILE.name}

> ${PROFILE.role} based in ${PROFILE.location}. ${PROFILE.summary}

## Projects
- [KatterPrint](${SITE}/projects/katterprint/): A self-service printing platform: website, Android app, backend, and dashboards.
${CASE_STUDIES.map(({ name, slug, intro, result }) => `- [${name}](${SITE}/projects/${slug}/): ${intro} Result: ${result}`).join("\n")}

## Experience
${EXPERIENCE.map(({ company, position, period, description }) => `- ${position}, ${company} (${period}): ${description}`).join("\n")}

## Education
- B.Tech in Computer Science and Engineering, Central University of Haryana, 2022–2026

## Skills
- Machine learning: PyTorch, TensorFlow, scikit-learn, CNNs, Vision Transformers, Grad-CAM, OpenCV, pandas, NumPy
- LLMs and agents: RAG, embeddings, pgvector, hybrid search, AI agents, MCP, and the Claude, Gemini, OpenAI, and Groq models
- Web and mobile: Next.js, React, Node.js, FastAPI, Tailwind CSS, Kotlin, Jetpack Compose, Razorpay
- Data and cloud: PostgreSQL, MySQL, MongoDB, Prisma, Redis, AWS RDS, Docker, Git

## Services
${SERVICES.map(({ title, text: about, tools }) => `- ${title}: ${about} (${tools})`).join("\n")}

## Contact
- Hire: ${SITE}/hireme/
- Email: ${PROFILE.email}
- GitHub: ${PROFILE.github}
- LinkedIn: ${PROFILE.linkedin}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
