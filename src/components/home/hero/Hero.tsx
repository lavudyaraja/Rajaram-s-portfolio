"use client";

import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { portfolioBody as bodyFont, portfolioDisplay as displayFont } from "@/lib/fonts";
import { ArrowDown, ArrowRight, ArrowUpRight, AudioLines, BrainCircuit, Briefcase, Code2, Download, Github, Linkedin, MapPin, Youtube } from "lucide-react";
import Image from "next/image";
import type { PointerEvent } from "react";
import FlowGlobes from "./FlowGlobes";
import styles from "./Hero.module.css";


const SOCIALS = [
  { label: "GitHub", icon: Github, href: PROFILE.github },
  { label: "LinkedIn", icon: Linkedin, href: PROFILE.linkedin },
  { label: "Upwork", icon: Briefcase, href: PROFILE.upwork },
  { label: "YouTube", icon: Youtube, href: PROFILE.youtube },
];

const WORK = [
  { number: "01", category: "FULL-STACK", title: "Web engineering", detail: "KatterPrint · Next.js · Razorpay", icon: Code2, href: "#projects", external: false, tone: "web" },
  { number: "02", category: "ML / DEEP LEARNING", title: "Applied intelligence", detail: "TomatoGuard AI · PyTorch · FastAPI", icon: BrainCircuit, href: "#projects", external: false, tone: "ai" },
  { number: "03", category: "TECHNICAL CONTENT", title: "Making tech make sense", detail: "BasicRoom · Visual explainers", icon: AudioLines, href: PROFILE.youtube, external: true, tone: "creative" },
];

function moveSpotlight(event: PointerEvent<HTMLAnchorElement>) {
  if (event.pointerType === "touch") return;
  const bounds = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);
  event.currentTarget.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);
}

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className={`${bodyFont.className} ${styles.hero}`}>
      <div className={styles.backdrop} aria-hidden="true" />
      <div className={styles.container}>
        <FlowGlobes />
        <div className={styles.topline}>
          <span className={styles.location}><MapPin size={14} aria-hidden="true" />{PROFILE.location}<span className={styles.locationNote}>Available worldwide</span></span>
          <a href={`mailto:${PROFILE.email}`} className={styles.availability}><span aria-hidden="true" />Open to opportunities<ArrowUpRight size={13} aria-hidden="true" /></a>
        </div>

        <div className={styles.content}>
          <div className={styles.intro}>
            <span className={styles.avatar}>
              <Image src="/Rajaimage1.jpg" alt="Rajaram Lavudya" width={112} height={112} priority sizes="68px" />
            </span>
            <span>Hey there, I’m Rajaram <span aria-hidden="true">✳</span></span>
          </div>
          <h1 id="hero-heading" className={`${displayFont.className} ${styles.headline}`}>Rajaram <span>Lavudya<span className={styles.period}>.</span></span></h1>
          <p className={styles.role}><span>ML / Deep Learning Engineer</span><span className={styles.roleDivider} aria-hidden="true" /><span>Full-Stack Developer</span></p>
          <p className={styles.description}>I build intelligent systems and the interfaces people use them through. From deep learning models to full-stack products, I turn complex ideas into software that works.</p>

          <div className={styles.actions}>
            <a href="#projects" className={styles.primary}>Explore my work<span><ArrowUpRight size={19} aria-hidden="true" /></span></a>
            <a href={PROFILE.resume} download="Rajaram_Lavudya_Resume.pdf" className={styles.secondary}><Download size={17} aria-hidden="true" />Download CV</a>
          </div>
          <div className={styles.socials}>
            {SOCIALS.map(({ label, icon: Icon, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`}><Icon size={15} aria-hidden="true" />{label}</a>
            ))}
          </div>
        </div>

        <div className={styles.work}>
          <div className={styles.workHeading}><p>What I bring to the table</p><a href="#projects">{PROJECTS.length} selected projects<ArrowRight size={14} aria-hidden="true" /></a></div>
          <div className={styles.workGrid}>
            {WORK.map(({ number, category, title, detail, icon: Icon, href, external, tone }) => (
              <a key={number} href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} onPointerMove={moveSpotlight} className={styles.workCard}>
                <div className={styles.cardTop}><span>{number}<i aria-hidden="true">/</i>{category}</span><span className={`${styles.cardIcon} ${styles[tone]}`}><Icon size={19} aria-hidden="true" /></span></div>
                <div className={styles.cardTitle}><h2 className={displayFont.className}>{title}</h2><ArrowUpRight size={17} aria-hidden="true" /></div>
                <p className={styles.cardDetail}>{detail}</p>
              </a>
            ))}
          </div>
        </div>

        <div className={styles.bottomline}><p>Next.js <span>·</span> TypeScript <span>·</span> Python <span>·</span> PyTorch</p><a href="#about">More about me<ArrowDown size={14} aria-hidden="true" /></a></div>
      </div>
    </section>
  );
}
