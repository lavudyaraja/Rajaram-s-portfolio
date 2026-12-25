"use client";

import { EXPERIENCE, PROFILE } from "@/data/profile";
import { portfolioBody, portfolioDisplay } from "@/lib/fonts";
import { ArrowUpRight, Download, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import styles from "./Experience.module.css";

export default function Experience() {
  const [open, setOpen] = useState(0);

  return <section id="experience" aria-labelledby="experience-heading" className={`${portfolioBody.className} ${styles.section}`}>
    <div className={styles.container}>
      <header className={styles.header}>
        <h2 id="experience-heading" className={portfolioDisplay.className}>Where I’ve done <span>the work.</span></h2>
        <div>
          <a href={PROFILE.resume} download="Rajaram_Lavudya_Resume.pdf"><Download size={16} aria-hidden="true" />Résumé</a>
          <a href={PROFILE.upwork} target="_blank" rel="noopener noreferrer">Upwork<ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </header>

      <ol className={styles.rows}>
        {EXPERIENCE.map(({ company, position, period, description, achievements, image, link }, index) => {
          const active = open === index;
          return <li key={company} data-open={active}>
            <h3><button type="button" aria-expanded={active} aria-controls={`experience-${index}`} onClick={() => setOpen(active ? -1 : index)}>
              <span className={`${portfolioDisplay.className} ${styles.company}`}>{company}</span>
              <span className={styles.position}>{position}</span>
              <span className={styles.period}>{period}</span>
              <Plus size={24} strokeWidth={1.6} className={styles.mark} aria-hidden="true" />
            </button></h3>
            <div id={`experience-${index}`} className={styles.fold}><div className={styles.inner}>
              <div className={styles.detail} data-wide={!image}>
                <div>
                  <p className={`${portfolioDisplay.className} ${styles.description}`}>{description}</p>
                  <ul>{achievements.map(point => <li key={point}>{point}</li>)}</ul>
                  {link && (link.href.startsWith("/")
                    ? <Link href={link.href} className={styles.link}>{link.label}<ArrowUpRight size={17} aria-hidden="true" /></Link>
                    : <a href={link.href} target="_blank" rel="noopener noreferrer" className={styles.link}>{link.label}<ArrowUpRight size={17} aria-hidden="true" /></a>)}
                </div>
                {image && <div className={styles.shot}><Image src={image} alt="" width={1440} height={900} sizes="(max-width: 767px) 92vw, 46vw" /></div>}
              </div>
            </div></div>
          </li>;
        })}
      </ol>
      <p className={styles.tools}>I use {PROFILE.aiTools.join(" and ")} for planning, coding, debugging, and documentation. The decisions are mine.</p>
    </div>
  </section>;
}
