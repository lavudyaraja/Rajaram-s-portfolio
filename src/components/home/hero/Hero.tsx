"use client";

import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { portfolioBody as bodyFont, portfolioDisplay as displayFont } from "@/lib/fonts";
import { ArrowDown, ArrowUpRight, Briefcase, Download, Github, Linkedin, MapPin, Youtube } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import styles from "./Hero.module.css";


const SOCIALS = [
  { label: "GitHub", icon: Github, href: PROFILE.github },
  { label: "LinkedIn", icon: Linkedin, href: PROFILE.linkedin },
  { label: "Upwork", icon: Briefcase, href: PROFILE.upwork },
  { label: "YouTube", icon: Youtube, href: PROFILE.youtube },
];

function Letters({ text }: { text: string }) {
  return <span className={styles.word} aria-hidden="true">{[...text].map((letter, index) => <i key={index} style={{ animationDelay: `${index * 45}ms` }}>{letter}</i>)}</span>;
}

const PROOF = [
  { value: "99.03%", label: "BiDCNet accuracy on PlantVillage Tomato" },
  { value: "3", label: "products live on the web" },
  { value: String(PROJECTS.length), label: "selected projects, AI and full-stack" },
];

function Digits({ value }: { value: string }) {
  return <><span className="sr-only">{value}</span><span className={styles.digits} aria-hidden="true">{[...value].map((char, index) => /\d/.test(char)
    ? <span key={index} className={styles.digit}><span style={{ "--to": -Number(char), animationDelay: `${450 + index * 90}ms` } as CSSProperties}>0<br />1<br />2<br />3<br />4<br />5<br />6<br />7<br />8<br />9</span></span>
    : <span key={index}>{char}</span>)}</span></>;
}

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className={`${bodyFont.className} ${styles.hero}`}>
      <div className={styles.backdrop} aria-hidden="true" />
      <div className={styles.container}>
        <div className={styles.topline}>
          <span className={styles.location}><MapPin size={14} aria-hidden="true" />{PROFILE.location}<span className={styles.locationNote}>Available worldwide</span></span>
          <a href={`mailto:${PROFILE.email}`} className={styles.availability}><span aria-hidden="true" />Open to opportunities<ArrowUpRight size={13} aria-hidden="true" /></a>
        </div>

        <p className={styles.role}><span>ML / Deep Learning Engineer</span><span className={styles.roleDivider} aria-hidden="true" /><span>Full-Stack Developer</span></p>
        <h1 id="hero-heading" className={`${displayFont.className} ${styles.headline}`}><span className="sr-only">Rajaram Lavudya</span><Letters text="Rajaram" /><span className={styles.period} aria-hidden="true">.</span></h1>

        <div className={styles.content}>
          <p className={`${displayFont.className} ${styles.lead}`}>I train the model, then build the product around it.</p>
          <div className={styles.copy}>
            <p className={styles.description}>I proposed BiDCNet, a CNN-Transformer for plant disease, as a research intern at the University of Delhi. Now I build <Link href="/projects/katterprint/">KatterPrint</Link> and take on freelance web and AI projects.</p>
            <div className={styles.actions}>
              <a href="#projects" className={styles.primary}>Explore my work<span><ArrowUpRight size={19} aria-hidden="true" /></span></a>
              <Link href="/hireme/" className={styles.hire}>Hire me<ArrowUpRight size={18} aria-hidden="true" /></Link>
              <a href={PROFILE.resume} download="Rajaram_Lavudya_Resume.pdf" className={styles.secondary}><Download size={17} aria-hidden="true" />Download CV</a>
            </div>
            <div className={styles.socials}>
              {SOCIALS.map(({ label, icon: Icon, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`}><Icon size={15} aria-hidden="true" />{label}</a>
              ))}
            </div>
          </div>
        </div>

        <dl className={styles.proof}>
          {PROOF.map(({ value, label }) => <div key={label}><dt>{label}</dt><dd className={displayFont.className}><Digits value={value} /></dd></div>)}
        </dl>

        <div className={styles.bottomline}><p>Next.js <span>·</span> TypeScript <span>·</span> Python <span>·</span> PyTorch</p><a href="#projects">See the projects<ArrowDown size={14} aria-hidden="true" /></a></div>
      </div>
    </section>
  );
}
