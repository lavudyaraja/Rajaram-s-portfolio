"use client";

import { SKILLS } from "@/data/skills";
import { portfolioBody, portfolioDisplay } from "@/lib/fonts";
import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import styles from "./CombinedSkills.module.css";
import ParticleMorph, { type Shape } from "./ParticleMorph";
import { SKILL_ICONS } from "./SkillIcons";

const GROUPS: { shape: Shape; title: string; line: string; skills: string[]; used: string }[] = [
  { shape: "leaf", title: "Vision models", line: "Train a model, then show where it looked.", skills: ["PyTorch", "TensorFlow", "Keras", "Vision Transformers", "CNN", "OpenCV", "Scikit-learn", "NumPy", "Pandas"], used: "BiDCNet and TomatoGuard AI" },
  { shape: "network", title: "LLM apps and agents", line: "Answers with sources, and agents that use tools.", skills: ["RAG", "Vector DB", "Transformers", "CrewAI", "MCP", "Groq API", "n8n"], used: "Agent Company and AI Agents & RAG" },
  { shape: "device", title: "Web and mobile products", line: "From the first screen to the payment.", skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "FastAPI", "Kotlin", "Razorpay"], used: "KatterPrint, Quicklywash, and TokenLoom" },
  { shape: "database", title: "Data and delivery", line: "Store it safely, ship it, keep it running.", skills: ["PostgreSQL", "Prisma", "Redis", "MongoDB", "MySQL", "AWS RDS", "Docker", "Git", "Linux"], used: "Quicklywash and KatterPrint" },
];
const known = new Set<string>(SKILLS);

export default function Skills() {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const inView = useInView(panel, { amount: 0.4 });
  const reducedMotion = useReducedMotion();

  // Play through the four shapes once, then rest. Any choice by the visitor stops it.
  useEffect(() => {
    if (!inView || touched || reducedMotion || active === GROUPS.length - 1) return;
    const timer = window.setTimeout(() => setActive(value => value + 1), 3600);
    return () => window.clearTimeout(timer);
  }, [active, inView, touched, reducedMotion]);

  function choose(index: number) { setTouched(true); setActive(index); }

  return (
    <section id="skills" aria-labelledby="skills-heading" className={`${portfolioBody.className} ${styles.section}`}>
      <div className={styles.container}>
        <h2 id="skills-heading" className={`${portfolioDisplay.className} ${styles.heading}`}>From the model <span>to the product.</span></h2>

        <div ref={panel} className={styles.panel}>
          <div className={styles.stage}><ParticleMorph shape={GROUPS[active].shape} className={styles.canvas} /></div>
          <ul className={styles.groups}>
            {GROUPS.map(({ title, line, skills, used }, index) => {
              const open = index === active;
              return <li key={title} data-open={open}>
                <h3><button type="button" aria-expanded={open} aria-controls={`skill-group-${index}`} onClick={() => choose(index)} onPointerEnter={event => { if (event.pointerType === "mouse") choose(index); }}>
                  <span className={portfolioDisplay.className}>{title}</span><i aria-hidden="true" />
                </button></h3>
                <div id={`skill-group-${index}`} className={styles.fold}><div>
                  <p>{line}</p>
                  <ul className={styles.skills}>{skills.map(skill => {
                    const Icon = known.has(skill) ? SKILL_ICONS[skill as (typeof SKILLS)[number]] : null;
                    return <li key={skill}>{Icon && <Icon size={15} aria-hidden="true" />}{skill}</li>;
                  })}</ul>
                  <p className={styles.used}>Used in {used}</p>
                </div></div>
              </li>;
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
