"use client";

import { portfolioBody, portfolioDisplay } from "@/lib/fonts";
import { ArrowDownRight, ArrowUpRight, BookOpen, ChevronDown, GraduationCap, MapPin, School, University } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import styles from "./Education.module.css";

const COURSEWORK = ["Data Structures & Algorithms", "Machine Learning", "Web Development", "Database Management Systems", "Software Engineering", "Computer Networks", "Artificial Intelligence"];
const FOUNDATIONS = [
  { number: "02", level: "Higher secondary", period: "2019 – 2021", degree: "Intermediate — MPC", institution: "TTWREIS COE Boys Narsapur", subjects: "Mathematics, Physics & Chemistry", score: "91%", icon: GraduationCap },
  { number: "03", level: "Secondary school", period: "2018 – 2019", degree: "Secondary School Certificate", institution: "ZPHS Boys No-2 Pargi", subjects: "A foundation in science and mathematics", score: "83%", icon: School },
];

export default function Education() {
  const reduceMotion = useReducedMotion();
  const entrance = reduceMotion ? undefined : { y: [10, 0] };

  return (
    <section id="education" aria-labelledby="education-heading" className={`${portfolioBody.className} ${styles.section}`}>
      <div className={styles.container}>
        <div className={styles.sectionLabel}><span aria-hidden="true">03 /</span> Education <ArrowDownRight size={16} aria-hidden="true" /></div>
        <header className={styles.header}>
          <div><p className={styles.eyebrow}>The foundations behind the work</p><h2 id="education-heading" className={`${portfolioDisplay.className} ${styles.heading}`}>Academic <span>journey.</span></h2></div>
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
          <details className={styles.coursework}>
            <summary><span><BookOpen size={15} aria-hidden="true" />Explore coursework<span className={styles.courseCount}>{COURSEWORK.length} subjects</span></span><ChevronDown size={16} aria-hidden="true" /></summary>
            <ul className={styles.subjects}>{COURSEWORK.map(subject => <li key={subject}>{subject}</li>)}</ul>
          </details>
        </motion.article>

        <div className={styles.foundationGrid}>
          {FOUNDATIONS.map(({ number, level, period, degree, institution, subjects, score, icon: Icon }) => (
            <motion.article key={number} className={styles.foundation} initial={false} whileInView={entrance} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
              <div className={styles.foundationTop}><span className={styles.recordLabel}><span aria-hidden="true">{number}</span>{level}</span><span className={styles.period}>{period}</span></div>
              <div className={styles.schoolContent}><span className={styles.schoolIcon}><Icon size={21} aria-hidden="true" /></span><div><h3 className={`${portfolioDisplay.className} ${styles.schoolDegree}`}>{degree}</h3><p className={styles.schoolName}>{institution}</p></div></div>
              <div className={styles.foundationBottom}><p>{subjects}</p><div className={styles.schoolScore}><span className={portfolioDisplay.className}>{score}</span><span>Score</span></div></div>
            </motion.article>
          ))}
        </div>

        <div className={styles.footer}><span className={styles.footerIcon}><BookOpen size={17} aria-hidden="true" /></span><p>The learning continues through projects, research, and hands-on practice.</p><a href="#certificates">Beyond the classroom<ArrowUpRight size={15} aria-hidden="true" /></a></div>
      </div>
    </section>
  );
}
