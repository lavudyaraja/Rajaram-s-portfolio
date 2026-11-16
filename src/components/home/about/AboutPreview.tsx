import { PROFILE } from "@/data/profile";
import { portfolioBody, portfolioDisplay } from "@/lib/fonts";
import { ArrowDownRight, ArrowUpRight, BrainCircuit, Code2, Mail, Play, Sparkles } from "lucide-react";
import styles from "./AboutPreview.module.css";

const FOCUS_AREAS = [
  { number: "01", icon: BrainCircuit, title: "ML / Deep Learning", description: "Computer vision, CNNs, Vision Transformers, and model evaluation.", detail: "PyTorch · TensorFlow · scikit-learn" },
  { number: "02", icon: Code2, title: "Full-stack development", description: "Responsive applications, backend APIs, and database workflows.", detail: "Next.js · TypeScript · FastAPI · PostgreSQL" },
  { number: "03", icon: Sparkles, title: "AI-powered products", description: "RAG interfaces, AI agents, and LLM integrations built around useful workflows.", detail: "RAG · AI agents · LLM APIs" },
];

export default function AboutPreview() {
  return (
    <section id="about" aria-labelledby="about-heading" className={`${portfolioBody.className} ${styles.about}`}>
      <div className={styles.container}>
        <div className={styles.sectionLabel}><span aria-hidden="true">01 /</span> A little about me <ArrowDownRight size={16} aria-hidden="true" /></div>

        <div className={styles.layout}>
          <div className={styles.biography}>
            <h2 id="about-heading" className={`${portfolioDisplay.className} ${styles.heading}`}>The person behind<br /><span>the projects.</span></h2>
            <div className={styles.story}>
              <p>My work connects <strong>ML / Deep Learning</strong> with full-stack engineering. I build the applications, APIs, and interfaces that turn trained models into useful products.</p>
              <p>At <a href="#experience">KatterPrint</a>, I work on printing workflows, dashboards, and payment integration. Outside product development, I create technical explainers on <a href={PROFILE.youtube} target="_blank" rel="noopener noreferrer">BasicRoom<ArrowUpRight size={12} aria-hidden="true" /></a>, turning complex technology into accessible stories.</p>
            </div>

            <div className={styles.actions}>
              <a href={`mailto:${PROFILE.email}`} className={styles.contact}><Mail size={16} aria-hidden="true" />Let’s work together<ArrowUpRight size={16} aria-hidden="true" /></a>
              <a href="#experience" className={styles.experience}>Explore my experience<ArrowDownRight size={16} aria-hidden="true" /></a>
            </div>
          </div>

          <div className={styles.focusAreas} aria-label="Areas I work in">
              <p className={styles.focusLabel}>Where I focus</p>
              {FOCUS_AREAS.map(({ number, icon: Icon, title, description, detail }) => (
                <article key={number} className={styles.focusRow}>
                  <span className={styles.focusIcon}><Icon size={19} aria-hidden="true" /></span>
                  <div><h3>{title}</h3><p>{description}</p><span className={styles.detail}>{detail}</span></div>
                  <span className={styles.number} aria-hidden="true">{number}</span>
                </article>
              ))}
          </div>
        </div>

        <div className={styles.note}>
          <div className={styles.noteIntro}><span aria-hidden="true">✳</span><div><h3>Always building. Always learning.</h3><p>Software engineering, applied research, and a little creative curiosity.</p></div></div>
          <a href={PROFILE.youtube} target="_blank" rel="noopener noreferrer"><Play size={14} aria-hidden="true" />Watch BasicRoom<ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
