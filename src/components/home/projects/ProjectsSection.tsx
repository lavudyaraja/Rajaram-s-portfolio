"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Github, ArrowRight, Printer, Video, Workflow, Layers, Code2 } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { portfolioBody, portfolioDisplay } from "@/lib/fonts";
import styles from "./ProjectsSection.module.css";

const names: Record<string, string> = {
  katterprint: "KatterPrint", "ai-meetings": "AI Meeting Platform", "ai-platform-frontend": "AI Agents & RAG",
  "1": "AvalokAI", "2": "ML Framework", "9": "Maternal Health AI",
  "11": "Developer Portfolio", "12": "TomatoGuard AI",
};
const palettes = ["#d7d0ff", "#bfeadc", "#bfd7ff", "#ffdbbd", "#edc8e5"];
const filters = ["All", "AI & ML", "Web & full stack"] as const;

export default function ProjectsSection() {
  const [selectedId, setSelectedId] = useState("1");
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const reducedMotion = useReducedMotion();
  const projects = PROJECTS.filter(project => filter === "All" || (filter === "AI & ML" ? project.category === "ai" : project.category !== "ai"));
  const selected = projects.find(project => project.id === selectedId) || projects[0];
  const index = PROJECTS.indexOf(selected);
  const Icon = selected.id === "katterprint" ? Printer : selected.id === "ai-meetings" ? Video : selected.id === "11" ? Code2 : Workflow;
  const hasImage = selected.imageUrl && !failedImages[selected.id];

  return <section id="projects" aria-labelledby="projects-heading" className={`${styles.section} ${portfolioBody.className}`}>
    <div className={styles.container}>
      <div className={styles.eyebrow}><span className={styles.dot} /> SELECTED WORK <span className={styles.year}>DESIGN + ENGINEERING</span></div>
      <header className={styles.header}>
        <h2 id="projects-heading" className={`${styles.heading} ${portfolioDisplay.className}`}>A few things<br />I've <span>put into the world.</span></h2>
        <div className={styles.intro}><p>Useful products. Complex problems.<br />Thoughtful engineering, from the first<br className={styles.desktopBreak} /> interface to the intelligence behind it.</p><a href="https://github.com/lavudyaraja" target="_blank" rel="noopener noreferrer">Visit my GitHub <ArrowUpRight size={16} /></a></div>
      </header>
      <div className={styles.workspace}>
        <div className={styles.index}>
          <div className={styles.indexTop}><span>PROJECT INDEX / {String(projects.length).padStart(2, "0")}</span><Layers size={14} /></div>
          <div className={styles.filters} role="group" aria-label="Filter projects">{filters.map(item => <button key={item} type="button" aria-pressed={filter === item} className={filter === item ? styles.filterActive : ""} onClick={() => setFilter(item)}>{item}</button>)}</div>
          <div className={styles.projectList} role="group" aria-label="Choose a project">
            {projects.map(project => <button key={project.id} type="button" aria-pressed={selected.id === project.id} aria-controls="project-showcase" onClick={() => setSelectedId(project.id)} className={`${styles.projectRow} ${selected.id === project.id ? styles.selected : ""}`}>
              <span className={styles.number}>{String(PROJECTS.indexOf(project) + 1).padStart(2, "0")}</span>
              <span className={styles.rowCopy}><strong className={portfolioDisplay.className}>{names[project.id] || project.title}</strong><span>{project.category === "ai" ? "AI / Machine learning" : "Full-stack development"}</span></span>
              <ArrowUpRight size={19} className={styles.rowArrow} />
            </button>)}
          </div>
          <p className={styles.indexNote}><span className={styles.dot} /> Built with curiosity. Refined with care.</p>
        </div>
        <div id="project-showcase" className={styles.showcase} style={{ "--accent": palettes[index % palettes.length] } as CSSProperties}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.article key={selected.id} initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reducedMotion ? 0 : -8 }} transition={{ duration: reducedMotion ? 0 : .22 }} aria-labelledby="selected-project-title">
              <div className={styles.canvas}>
                <div className={styles.canvasTop}><span>PROJECT {String(index + 1).padStart(2, "0")}</span><span>{selected.status === "in-progress" ? "In progress" : "Completed"}<i /></span></div>
                {hasImage ? <div className={styles.browser} data-project={selected.id}><div className={styles.browserBar}><i /><i /><i /><span>{names[selected.id]}</span></div><Image src={selected.imageUrl.replace(/^\.\//, "/")} alt={`${names[selected.id] || selected.title} project interface`} width={1000} height={660} sizes="(max-width: 767px) 90vw, 55vw" className={styles.screenshot} onError={() => setFailedImages(previous => ({ ...previous, [selected.id]: true }))} /></div>
                  : <div className={styles.blueprint}><div className={styles.productIcon}><Icon size={36} strokeWidth={1.25} /></div><h3 className={portfolioDisplay.className}>{names[selected.id]}</h3><p>{selected.id === "katterprint" ? "Your documents. One seamless workflow." : selected.id === "ai-meetings" ? "Bring every conversation together." : selected.id === "11" ? "The portfolio you are exploring. Designed and built with care." : "Connect the interface to the intelligence."}</p><div className={styles.flow}>{selected.tags.slice(0, 3).map((tag, position) => <span key={tag}>{position > 0 && <ArrowRight size={12} />}<span>{tag}</span></span>)}</div></div>}
                <span className={styles.canvasCaption}>{selected.category === "ai" ? "INTELLIGENCE, APPLIED." : "FROM IDEA TO INTERFACE."}</span>
              </div>
              <div className={styles.projectBody}>
                <div className={styles.projectMeta}><span>{selected.category === "ai" ? "AI & MACHINE LEARNING" : "WEB & PRODUCT ENGINEERING"}</span><span>{selected.date?.slice(0, 4) || "ONGOING"}</span></div>
                <h3 id="selected-project-title" className={portfolioDisplay.className}>{names[selected.id] || selected.title}</h3>
                <p className={styles.description}>{selected.description}</p>
                <ul className={styles.tags} aria-label="Technologies">{selected.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
                <details className={styles.details}><summary>Behind the build <span>+</span></summary><p>{selected.longDescription || selected.description}</p></details>
                <div className={styles.actions}>
                  <a className={styles.primaryLink} href={selected.demoUrl || `mailto:codeml862@gmail.com?subject=${encodeURIComponent(`About ${selected.title}`)}`} {...(selected.demoUrl ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{selected.demoUrl ? "Open project" : "Let's talk about this build"}<ArrowUpRight size={17} /></a>
                  {selected.githubUrl && <a className={styles.sourceLink} href={selected.githubUrl} target="_blank" rel="noopener noreferrer"><Github size={16} /> Source code</a>}
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </div>
  </section>;
}
