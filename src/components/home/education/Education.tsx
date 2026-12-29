import { PROFILE } from "@/data/profile";
import { portfolioBody, portfolioDisplay } from "@/lib/fonts";
import { ArrowUpRight, MapPin } from "lucide-react";
import styles from "./Education.module.css";

const COURSEWORK = ["Data Structures & Algorithms", "DBMS", "Operating Systems", "Machine Learning"];
const LEARNING = [
  { title: "Algorithms & systems", text: "Problem solving, databases, and software engineering.", link: "See my code on GitHub", href: PROFILE.github },
  { title: "ML / Deep Learning", text: "Training vision models and testing them on real data.", link: "Try TomatoGuard AI", href: "https://tomatoguard-ai.vercel.app/" },
  { title: "Full-stack engineering", text: "Connecting web interfaces with data and backend services.", link: "Open KatterPrint", href: "https://katterprint.com/" },
];

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className={`${portfolioBody.className} ${styles.section}`}>
      <div className={styles.container}>
        <h2 id="education-heading" className={`${portfolioDisplay.className} ${styles.heading}`}>Where I learned <span>the basics.</span></h2>

        <article className={styles.card} aria-labelledby="degree-heading">
          <div className={styles.degree}>
            <p className={styles.period}>2022 – 2026</p>
            <h3 id="degree-heading" className={portfolioDisplay.className}>B.Tech in Computer Science & Engineering</h3>
            <p className={styles.institution}>Central University of Haryana</p>
            <p className={styles.location}><MapPin size={14} aria-hidden="true" />Mahendragarh, Haryana, India</p>
            <p className={styles.cgpa}><strong className={portfolioDisplay.className}>7.5</strong><span>out of 10 CGPA</span></p>
            <ul className={styles.coursework} aria-label="Coursework">{COURSEWORK.map(subject => <li key={subject}>{subject}</li>)}</ul>
          </div>

          <ul className={styles.learning} aria-label="Core learning, with a project for each">
            {LEARNING.map(({ title, text, link, href }) => <li key={title}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                <h4 className={portfolioDisplay.className}>{title}</h4>
                <p>{text}</p>
                <span>{link}<ArrowUpRight size={17} aria-hidden="true" /></span>
              </a>
            </li>)}
          </ul>
        </article>

        <p className={styles.school}><strong>Intermediate MPC 91%</strong> — TTWREIS Narsapur</p>
      </div>
    </section>
  );
}
