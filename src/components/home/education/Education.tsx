"use client";

import { portfolioBody, portfolioDisplay } from "@/lib/fonts";
import { ArrowUpRight, BookOpen, MapPin, University } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import styles from "./Education.module.css";

const COURSEWORK = ["Data Structures & Algorithms", "Machine Learning", "Database Management Systems", "Artificial Intelligence"];
const SCHOOLS = [
  { period: "2019 – 2021", name: "Intermediate (MPC), TTWREIS COE Boys Narsapur", score: "91%" },
  { period: "2018 – 2019", name: "SSC, ZPHS Boys No-2 Pargi", score: "83%" },
];

export default function Education() {
  const reduceMotion = useReducedMotion();
  const entrance = reduceMotion ? undefined : { y: [10, 0] };

  return (
    <section id="education" aria-labelledby="education-heading" className={`${portfolioBody.className} ${styles.section}`}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div><h2 id="education-heading" className={`${portfolioDisplay.className} ${styles.heading}`}>Academic <span>journey.</span></h2></div>
          <p className={styles.intro}>From a curiosity for mathematics and science to building with computer science.</p>
        </header>

        <motion.article className={styles.featured} initial={false} whileInView={entrance} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} aria-labelledby="degree-heading">
          <div className={styles.featuredTop}>
            <div className={styles.recordLabel}><span aria-hidden="true">01</span><University size={15} aria-hidden="true" />University education</div>
            <span className={styles.period}>2022 – 2026</span>
          </div>
          <div className={styles.featuredGrid}>
            <div className={styles.degreeContent}>
              <h3 id="degree-heading" className={`${portfolioDisplay.className} ${styles.degree}`}>B.Tech in Computer Science & Engineering</h3>
              <p className={styles.institution}>Central University of Haryana</p>
              <p className={styles.location}><MapPin size={13} aria-hidden="true" />Mahendragarh, Haryana, India</p>
              <div className={styles.degreeBottom}>
                <div className={styles.cgpa}><span className={portfolioDisplay.className}>7.5<span> / 10</span></span><span>CGPA</span></div>
                <p>Exploring the connection between algorithms, intelligent systems, and useful applications.</p>
              </div>
            </div>
            <div className={styles.focusPanel}>
              <p className={styles.focusLabel}>Core learning areas</p>
              <ol className={styles.focusList}>
                <li><span aria-hidden="true">01</span><div><h4>Algorithms & systems</h4><p>Problem solving, databases, and software engineering.</p></div></li>
                <li><span aria-hidden="true">02</span><div><h4>ML / Deep Learning</h4><p>Machine learning, artificial intelligence, and applied project work.</p></div></li>
                <li><span aria-hidden="true">03</span><div><h4>Full-stack engineering</h4><p>Connecting web interfaces with data and backend services.</p></div></li>
              </ol>
            </div>
          </div>
          <ul className={`${styles.coursework} ${styles.subjects}`} aria-label="Key coursework">{COURSEWORK.map(subject => <li key={subject}>{subject}</li>)}</ul>
        </motion.article>

        <ul className={styles.schools}>{SCHOOLS.map(({ period, name, score }) => <li key={name}><span>{period}</span><span>{name}</span><span>{score}</span></li>)}</ul>

        <div className={styles.footer}><span className={styles.footerIcon}><BookOpen size={17} aria-hidden="true" /></span><p>The learning continues through projects, research, and hands-on practice.</p><a href="#certificates">Beyond the classroom<ArrowUpRight size={15} aria-hidden="true" /></a></div>
      </div>
    </section>
  );
}
