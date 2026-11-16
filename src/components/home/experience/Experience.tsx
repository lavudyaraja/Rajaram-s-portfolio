"use client";

import { EXPERIENCE, PROFILE } from "@/data/profile";
import { portfolioBody, portfolioDisplay } from "@/lib/fonts";
import { ArrowDownRight, ArrowUpRight, BrainCircuit, Code2, Download, Sparkles, Video } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef, type PointerEvent } from "react";
import styles from "./Experience.module.css";

const WORK_TYPES = [
  { label: "Product engineering", icon: Code2 },
  { label: "Applied machine learning", icon: BrainCircuit },
  { label: "Creative practice", icon: Video },
];

export default function Experience() {
  const timeline = useRef<HTMLOListElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: timeline, offset: ["start 75%", "end 65%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  function moveSpotlight(event: PointerEvent<HTMLElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
  }

  return (
    <section id="experience" aria-labelledby="experience-heading" className={`${portfolioBody.className} ${styles.section}`}>
      <div className={styles.container}>
        <div className={styles.sectionLabel}><span aria-hidden="true">02 /</span> Experience & creative work <ArrowDownRight size={16} aria-hidden="true" /></div>
        <div className={styles.layout}>
          <div className={styles.intro}>
            <h2 id="experience-heading" className={`${portfolioDisplay.className} ${styles.heading}`}>Building products.<br /><span>Sharing ideas.</span></h2>
            <p className={styles.summary}>Hands-on work across full-stack engineering, machine learning, and the stories that make technology easier to understand.</p>
            <div className={styles.introLinks}>
              <motion.a href={PROFILE.resume} download className={styles.resume} whileTap={reduceMotion ? undefined : { scale: 0.98 }}><Download size={15} aria-hidden="true" />Download résumé<ArrowUpRight size={15} aria-hidden="true" /></motion.a>
              <a href={PROFILE.upwork} target="_blank" rel="noopener noreferrer" className={styles.upwork}>Work with me on Upwork<ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>
            <div className={styles.sideNote}><span aria-hidden="true" />From product workflows to visual explainers.</div>
          </div>
          <div className={styles.timelineWrap}>
            <div className={styles.rail} aria-hidden="true"><motion.span style={{ scaleY: reduceMotion ? 1 : progress }} /></div>
            <ol ref={timeline} className={styles.timeline} aria-label="Selected work experience">
              {EXPERIENCE.map((item, index) => {
                const { label, icon: Icon } = WORK_TYPES[index] ?? WORK_TYPES[0];
                return (
                  <motion.li key={item.company} className={styles.entry} initial={false} whileInView={reduceMotion ? undefined : { y: [14, 0] }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
                    <span className={styles.marker} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    <article className={styles.card} onPointerMove={moveSpotlight}>
                      <div className={styles.meta}><span><Icon size={14} aria-hidden="true" />{label}</span><span>{item.period}</span></div>
                      <h3 className={`${portfolioDisplay.className} ${styles.company}`}>{item.company}</h3>
                      <p className={styles.position}>{item.position}</p>
                      <p className={styles.description}>{item.description}</p>
                      <ul className={styles.achievements}>{item.achievements.map(point => <li key={point}>{point}</li>)}</ul>
                      <div className={styles.tags} aria-label="Skills used">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                      {item.href && <a href={item.href} target="_blank" rel="noopener noreferrer" className={styles.channel}>Explore BasicRoom<ArrowUpRight size={15} aria-hidden="true" /></a>}
                    </article>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
        <div className={styles.workflow}>
          <div className={styles.workflowIntro}><span className={styles.workflowIcon}><Sparkles size={19} aria-hidden="true" /></span><div><h3>AI-assisted. Human-directed.</h3><p>I use AI tools for planning, coding, debugging, and documentation.</p></div></div>
          <ul className={styles.tools} aria-label="AI development tools">{PROFILE.aiTools.map(tool => <li key={tool}>{tool}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
