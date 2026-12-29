import { PROJECT_PAGES } from "@/data/caseStudies";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { portfolioBody, portfolioDisplay } from "@/lib/fonts";
import { ArrowUpRight, Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import styles from "./ProjectsSection.module.css";

const NAMES: Record<string, string> = {
  katterprint: "KatterPrint", quicklywash: "Quicklywash", tokenloom: "TokenLoom",
  writepermit: "WritePermit", automation: "Automation",
  "ai-platform-frontend": "CiteLens",
  "1": "AvalokAI", "11": "Developer Portfolio", "12": "TomatoGuard AI",
};

const FEATURED: { id: string; client?: boolean; tags: string[]; problem: string; built: string; result: string }[] = [
  {
    id: "katterprint",
    tags: ["Next.js", "Kotlin", "Razorpay"],
    problem: "Printing a PDF means standing in a queue and handing your file to someone else.",
    built: "The website, the Android app, admin and vendor dashboards, and the order and payment flow.",
    result: "Upload, scan the printer's QR code, pay, print. Live at katterprint.com.",
  },
  {
    id: "12",
    tags: ["PyTorch", "FastAPI", "Next.js"],
    problem: "Many tomato leaf diseases look alike to the eye.",
    built: "BiDCNet, the CNN-Transformer I proposed, with heatmaps that show where it looked.",
    result: "99.03% accuracy on PlantVillage Tomato, in a web app anyone can try.",
  },
  {
    id: "quicklywash",
    client: true,
    tags: ["Next.js", "PostgreSQL", "AWS"],
    problem: "A laundry business needed one place for bookings, payments, and riders.",
    built: "The booking site, Razorpay payments, and a dashboard for admins, staff, and riders.",
    result: "Delivered to the client. Live at quicklywash.com.",
  },
];

const MORE: Record<string, { problem: string; built: string; result: string }> = {
  writepermit: {
    problem: "One wrong guess by an AI agent can delete every customer in a database.",
    built: "A gate that measures each change first, then allows it, blocks it, or asks a person.",
    result: "Stopped 46 of 50 dangerous tasks in my benchmark.",
  },
  automation: {
    problem: "Small shops lose time turning customer messages into quotations by hand.",
    built: "GST quotations, a workflow canvas, and a company of AI agents that works after your approval.",
    result: "Working on my own computer. Still in progress.",
  },
  "ai-platform-frontend": {
    problem: "An AI answer about a long document is hard to trust without its source.",
    built: "A RAG app that answers in English, Telugu, or Hindi and cites each claim.",
    result: "Live, with a click from every citation to its sentence.",
  },
  "1": {
    problem: "Checking handwritten exam answers takes teachers a lot of time.",
    built: "A vision model reads the answers and grades them against the rubric. The teacher reviews every mark.",
    result: "Upload, grading, and review built. Still in progress.",
  },
  "11": {
    problem: "A resume lists projects, but it cannot show how they work.",
    built: "This site, with interactive project pages and an assistant that answers questions.",
    result: "Live at lavudyaraja.in.",
  },
};

const featured = FEATURED.flatMap(item => {
  const project = PROJECTS.find(({ id }) => id === item.id);
  return project ? [{ ...item, project }] : [];
});
// TokenLoom has its own section on the home page.
const others = PROJECTS.filter(({ id }) => id !== "tokenloom" && !FEATURED.some(item => item.id === id));

export default function ProjectsSection() {
  return <section id="projects" aria-labelledby="projects-heading" className={`${styles.section} ${portfolioBody.className}`}>
    <div className={styles.container}>
      <header className={styles.header}>
        <h2 id="projects-heading" className={`${styles.heading} ${portfolioDisplay.className}`}>Built, shipped, <span>and live.</span></h2>
        <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">Visit my GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
      </header>

      <div className={styles.featured}>
        {featured.map(({ project, client, tags, problem, built, result }) => <article key={project.id} className={styles.lead}>
          <div className={styles.shot} data-reveal="shot"><Image src={project.imageUrl.replace(/^\.\//, "/")} alt={`${NAMES[project.id]} home page, built by Rajaram Lavudya`} width={1440} height={900} sizes="(max-width: 767px) 92vw, 60vw" /></div>
          <div className={styles.body}>
            <div className={styles.moreTop}><h3 className={portfolioDisplay.className}>{NAMES[project.id]}</h3>{client && <span>Client project</span>}</div>
            <dl className={styles.story}>
              <div><dt>Problem</dt><dd>{problem}</dd></div>
              <div><dt>What I built</dt><dd>{built}</dd></div>
              <div><dt>Result</dt><dd>{result}</dd></div>
            </dl>
            <ul className={styles.tags} aria-label="Technologies">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
            <div className={styles.links}>
              <a className={styles.live} href={project.demoUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${NAMES[project.id]} (new tab)`}>Open live site<ArrowUpRight size={17} aria-hidden="true" /></a>
              {PROJECT_PAGES.filter(page => page.projectId === project.id).map(page => <Link key={page.href} href={page.href} className={styles.source}>About {page.name}</Link>)}
              {project.githubUrl && <a className={styles.source} href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${NAMES[project.id]} source code (new tab)`}><Github size={16} aria-hidden="true" />Source</a>}
            </div>
          </div>
        </article>)}
      </div>

      <h3 className={`${styles.moreHeading} ${portfolioDisplay.className}`}>More projects</h3>
      <ul className={styles.more}>
        {others.map(project => <li key={project.id}>
          <div className={styles.shot} data-reveal="shot"><Image src={project.imageUrl.replace(/^\.\//, "/")} alt={`${NAMES[project.id]} by Rajaram Lavudya`} width={1440} height={900} sizes="(max-width: 767px) 92vw, 45vw" style={project.id === "1" ? { objectPosition: "top center" } : undefined} /></div>
          <div className={styles.moreTop}><h4 className={portfolioDisplay.className}>{NAMES[project.id] || project.title}</h4></div>
          {MORE[project.id] ? <dl className={styles.story}>
            <div><dt>Problem</dt><dd>{MORE[project.id].problem}</dd></div>
            <div><dt>What I built</dt><dd>{MORE[project.id].built}</dd></div>
            <div><dt>Result</dt><dd>{MORE[project.id].result}</dd></div>
          </dl> : <p>{project.description}</p>}
          <ul className={styles.tags} aria-label="Skills used">{project.tags.slice(0, 4).map(tag => <li key={tag}>{tag}</li>)}</ul>
          <div className={styles.links}>
            {project.demoUrl && project.id !== "11" && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${NAMES[project.id]} (new tab)`}>Live<ArrowUpRight size={15} aria-hidden="true" /></a>}
            {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${NAMES[project.id]} source code (new tab)`}>Source<Github size={14} aria-hidden="true" /></a>}
            {PROJECT_PAGES.filter(page => page.projectId === project.id).map(page => <Link key={page.href} href={page.href}>How it works<ArrowUpRight size={15} aria-hidden="true" /></Link>)}
            {!project.githubUrl && !project.demoUrl && <a href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(`About ${NAMES[project.id]}`)}`}>Ask me about it</a>}
          </div>
        </li>)}
      </ul>
    </div>
  </section>;
}
