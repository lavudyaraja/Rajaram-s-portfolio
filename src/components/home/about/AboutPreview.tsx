import { PROFILE } from "@/data/profile";
import { portfolioBody, portfolioDisplay } from "@/lib/fonts";
import { ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";
import styles from "./AboutPreview.module.css";

const FOCUS_AREAS = [
  { title: "ML and deep learning", description: "Computer vision models, from training to a fair test, with heatmaps that show where the model looked.", tools: "PyTorch · TensorFlow · scikit-learn", proof: "TomatoGuard AI", href: "/projects/tomatoguard-ai/" },
  { title: "Full-stack products", description: "The interface, the backend, the database, and the payments, for web and Android.", tools: "Next.js · TypeScript · PostgreSQL", proof: "KatterPrint", href: "/projects/katterprint/" },
  { title: "LLM apps and learning", description: "Chat over documents with cited sources, AI agents, and lessons on how LLMs work.", tools: "RAG · AI agents · LLM APIs", proof: "TokenLoom", href: "/projects/tokenloom/" },
];

export default function AboutPreview() {
  return <section id="about" aria-labelledby="about-heading" className={`${portfolioBody.className} ${styles.about}`}>
    <div className={styles.container}>
      <div className={styles.intro}>
        <h2 id="about-heading" className={portfolioDisplay.className}>The person behind <span>the projects.</span></h2>
        <div className={styles.story}>
          <p className={portfolioDisplay.className}>I’m Rajaram Lavudya, an ML engineer and full-stack developer based in {PROFILE.location}.</p>
          <p>I studied computer science at the Central University of Haryana and did deep learning research as an intern at the University of Delhi. Now I build <Link href="/projects/katterprint/">KatterPrint</Link>, take on freelance projects, and explain technology in simple Hindi on <a href={PROFILE.youtube} target="_blank" rel="noopener noreferrer">ByteYaar</a>.</p>
          <a href={`mailto:${PROFILE.email}`} className={styles.contact}><Mail size={17} aria-hidden="true" />Let’s work together</a>
        </div>
      </div>

      <ul className={styles.focus} aria-label="What I focus on">
        {FOCUS_AREAS.map(({ title, description, tools, proof, href }) => <li key={title}>
          <h3 className={portfolioDisplay.className}>{title}</h3>
          <div><p>{description}</p><span>{tools}</span></div>
          <Link href={href}>{proof}<ArrowUpRight size={18} aria-hidden="true" /></Link>
        </li>)}
      </ul>
    </div>
  </section>;
}
