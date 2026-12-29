"use client";

import { portfolioBody, portfolioDisplay } from "@/lib/fonts";
import { Binary, Bot, Boxes, FileSearch, Flame, Grid3x3, Layers, ListTree, Network, Plug, SearchCheck, Zap, type LucideIcon } from "lucide-react";
import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import type { IconType } from "react-icons";
import { FaAws, FaDatabase } from "react-icons/fa6";
import { SiClaude, SiCplusplus, SiDocker, SiFastapi, SiGit, SiGooglegemini, SiJetpackcompose, SiKotlin, SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiNumpy, SiOpenai, SiOpencv, SiPandas, SiPostgresql, SiPrisma, SiPython, SiPytorch, SiRazorpay, SiReact, SiRedis, SiScikitlearn, SiTailwindcss, SiTensorflow, SiTypescript } from "react-icons/si";
import styles from "./CombinedSkills.module.css";
import ParticleMorph, { type Shape } from "./ParticleMorph";

type Skill = [name: string, icon: LucideIcon | IconType, colour: string];
type Group = { title: string; shape: Shape; tone: string; used: string; skills: Skill[] };

// The same six groups as the resume: three on the left, three on the right.
const GROUPS: Group[] = [
  { title: "Machine learning", shape: "leaf", tone: "#a3e635", used: "BiDCNet and TomatoGuard AI", skills: [["PyTorch", SiPytorch, "#ff6a4d"], ["TensorFlow", SiTensorflow, "#ffa726"], ["scikit-learn", SiScikitlearn, "#f7a645"], ["CNNs", Network, "#a3e635"], ["Vision Transformers", Grid3x3, "#a3e635"], ["Grad-CAM", Flame, "#ff8a5c"], ["OpenCV", SiOpencv, "#7db2ff"], ["pandas", SiPandas, "#c9b8ff"], ["NumPy", SiNumpy, "#5fc0e6"]] },
  { title: "LLMs and agents", shape: "network", tone: "#bda4f4", used: "CiteLens, WritePermit, and Automation", skills: [["RAG", FileSearch, "#bda4f4"], ["Embeddings", Binary, "#bda4f4"], ["pgvector", FaDatabase, "#7fb2e5"], ["Hybrid search", SearchCheck, "#bda4f4"], ["AI agents", Bot, "#bda4f4"], ["MCP", Plug, "#e8e4ff"], ["Claude", SiClaude, "#e58b6a"], ["Gemini API", SiGooglegemini, "#8ab4f8"], ["OpenAI API", SiOpenai, "#ffffff"], ["Groq API", Zap, "#ff8a66"]] },
  { title: "Web and mobile", shape: "device", tone: "#77d3dc", used: "KatterPrint and Quicklywash", skills: [["Next.js", SiNextdotjs, "#ffffff"], ["React", SiReact, "#61dafb"], ["Node.js", SiNodedotjs, "#7ccf5c"], ["FastAPI", SiFastapi, "#1fd1ad"], ["Tailwind CSS", SiTailwindcss, "#38bdf8"], ["Kotlin", SiKotlin, "#b38cff"], ["Jetpack Compose", SiJetpackcompose, "#5b9bff"], ["Razorpay", SiRazorpay, "#6aa5ff"]] },
  { title: "Data and cloud", shape: "database", tone: "#8fb8f5", used: "Quicklywash and KatterPrint", skills: [["PostgreSQL", SiPostgresql, "#7fb2e5"], ["MySQL", SiMysql, "#6fb8d6"], ["MongoDB", SiMongodb, "#5ccb6f"], ["Prisma", SiPrisma, "#e6ebf5"], ["Redis", SiRedis, "#ff6b5c"], ["AWS RDS", FaAws, "#ffb347"], ["Docker", SiDocker, "#4eadff"], ["Git", SiGit, "#ff7350"]] },
  { title: "Languages", shape: "device", tone: "#ecc668", used: "KatterPrint, TokenLoom, and BiDCNet", skills: [["Python", SiPython, "#ffd95a"], ["TypeScript", SiTypescript, "#5aa7ff"], ["Kotlin", SiKotlin, "#b38cff"], ["SQL", FaDatabase, "#ecc668"], ["C++", SiCplusplus, "#79aef2"]] },
  { title: "CS fundamentals", shape: "network", tone: "#f29bc0", used: "my B.Tech coursework", skills: [["Data structures", ListTree, "#f29bc0"], ["Algorithms", Layers, "#f29bc0"], ["OOP", Boxes, "#f29bc0"]] },
];

export default function Skills() {
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const [wires, setWires] = useState<{ width: number; height: number; lines: string[] }>();
  const inView = useInView(stage, { amount: 0.25 });
  const reducedMotion = useReducedMotion();
  const group = GROUPS[active];

  // It moves from group to group until the visitor picks one.
  useEffect(() => {
    if (!inView || touched || reducedMotion) return;
    const timer = window.setTimeout(() => setActive(value => (value + 1) % GROUPS.length), 3400);
    return () => window.clearTimeout(timer);
  }, [active, inView, touched, reducedMotion]);

  // A curve from the picture in the middle to each card.
  useLayoutEffect(() => {
    const box = stage.current;
    if (!box) return;
    const size = new ResizeObserver(() => {
      const base = box.getBoundingClientRect();
      const hub = box.querySelector("[data-hub]")!.getBoundingClientRect();
      const [x, y] = [hub.left - base.left + hub.width / 2, hub.top - base.top + hub.height / 2];
      setWires({ width: base.width, height: base.height, lines: [...box.querySelectorAll("[data-card]")].map(card => {
        const r = card.getBoundingClientRect();
        const left = r.left < hub.left;
        const ex = (left ? r.right : r.left) - base.left;
        const ey = r.top - base.top + r.height / 2;
        const sx = x + (left ? -1 : 1) * hub.width * 0.36;
        const sy = y + (ey - y) * 0.22;
        const bend = (sx + ex) / 2;
        return `M${sx} ${sy}C${bend} ${sy} ${bend} ${ey} ${ex} ${ey}`;
      }) });
    });
    size.observe(box);
    return () => size.disconnect();
  }, []);

  function pick(index: number) { setTouched(true); setActive(index); }

  return <section id="skills" aria-labelledby="skills-heading" className={`${portfolioBody.className} ${styles.section}`}>
    <div className={styles.container}>
      <h2 id="skills-heading" className={`${portfolioDisplay.className} ${styles.heading}`}>Skills <span>I build with.</span></h2>
      <div ref={stage} className={styles.stage} data-running={inView}>
        {wires && <svg className={styles.wires} width={wires.width} height={wires.height} aria-hidden="true">{wires.lines.map((d, index) => <g key={GROUPS[index].title} style={{ color: GROUPS[index].tone }} data-active={index === active}><path d={d} /><path className={styles.pulse} d={d} pathLength={100} style={{ animationDelay: `${index * -0.5}s` }} /></g>)}</svg>}

        {/* Phones show one group at a time. */}
        <div className={styles.tabs} role="group" aria-label="Skill groups">{GROUPS.map(({ title, tone }, index) => <button key={title} type="button" aria-pressed={index === active} style={{ "--tone": tone } as CSSProperties} onClick={() => pick(index)}>{title}</button>)}</div>

        <div className={styles.hub} data-hub="" aria-hidden="true">
          <div><ParticleMorph shape={group.shape} className={styles.canvas} /></div>
          <p key={active} className={portfolioDisplay.className}>{group.title}<small className={portfolioBody.className}>Used in {group.used}</small></p>
        </div>

        {GROUPS.map(({ title, tone, skills, used }, index) => <article key={title} data-card="" data-reveal="" data-active={index === active} className={styles.card} style={{ "--tone": tone } as CSSProperties} onPointerEnter={() => pick(index)}>
          <h3 className={portfolioDisplay.className}>{title}</h3>
          <ul>{skills.map(([name, Icon, colour], i) => <li key={name} style={{ "--icon": colour, "--i": i } as CSSProperties}><Icon size={26} color={colour} aria-hidden="true" /><span>{name}</span></li>)}</ul>
          <p className="sr-only">Used in {used}</p>
        </article>)}
      </div>
    </div>
  </section>;
}
