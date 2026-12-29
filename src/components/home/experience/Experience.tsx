import { EXPERIENCE, PROFILE } from "@/data/profile";
import { portfolioBody, portfolioDisplay } from "@/lib/fonts";
import { ArrowUpRight, Download, Leaf, Play, Printer, Shirt } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Experience.module.css";

const ICONS = { printer: Printer, leaf: Leaf, shirt: Shirt, play: Play };

function ExperienceCard({ item }: { item: (typeof EXPERIENCE)[number] }) {
  const { company, position, period, description, achievements, icon, tags, featured, result, image, shorts, link } = item;
  const Icon = ICONS[icon];

  return <li className={styles.card} data-featured={featured} data-reveal="">
    <div className={styles.meta}><span className={styles.icon}><Icon size={18} aria-hidden="true" /></span><span>{period}</span></div>
    <h3 className={portfolioDisplay.className}>{company}</h3>
    <p className={styles.position}>{position}</p>

    {image && <div className={styles.shot}><Image src={image} alt={`${company === "University of Delhi" ? "TomatoGuard AI with BiDCNet" : company} by Rajaram Lavudya`} width={1440} height={900} sizes="(max-width: 767px) 92vw, 46vw" /></div>}
    {shorts && <ul className={styles.shorts}>{shorts.map(({ id, title }) => <li key={id}><a href={`https://www.youtube.com/shorts/${id}`} target="_blank" rel="noopener noreferrer" aria-label={`Watch: ${title}`}><Image src={`/images/videos/${id}.jpg`} alt="" width={360} height={640} sizes="(max-width: 767px) 30vw, 10vw" /></a></li>)}</ul>}

    {result && <p className={styles.result}><strong className={portfolioDisplay.className}>{result.value}</strong><span>{result.label}</span></p>}
    <p className={styles.description}>{description}</p>
    {featured && <ul className={styles.points}>{achievements.map(point => <li key={point}>{point}</li>)}</ul>}

    <div className={styles.foot}>
      <ul className={styles.tags} aria-label="Main topics">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
      {link && (link.href.startsWith("/")
        ? <Link href={link.href} className={styles.link}>{link.label}<ArrowUpRight size={16} aria-hidden="true" /></Link>
        : <a href={link.href} target="_blank" rel="noopener noreferrer" className={styles.link}>{link.label}<ArrowUpRight size={16} aria-hidden="true" /></a>)}
    </div>
  </li>;
}

export default function Experience() {
  return <section id="experience" aria-labelledby="experience-heading" className={`${portfolioBody.className} ${styles.section}`}>
    <div className={styles.container}>
      <header className={styles.header}>
        <h2 id="experience-heading" className={portfolioDisplay.className}>Where I’ve done <span>the work.</span></h2>
        <div>
          <a href={PROFILE.resume} download="Rajaram_Lavudya_Resume.pdf"><Download size={16} aria-hidden="true" />Resume</a>
          <a href={PROFILE.upwork} target="_blank" rel="noopener noreferrer">Upwork<ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </header>

      <ul className={styles.cards}>
        {[...EXPERIENCE.filter(item => item.featured), ...EXPERIENCE.filter(item => !item.featured)].map(item => <ExperienceCard key={item.company} item={item} />)}
      </ul>
      <p className={styles.tools}>I use {PROFILE.aiTools.join(" and ")} for planning, coding, debugging, and documentation. The decisions are mine.</p>
    </div>
  </section>;
}
