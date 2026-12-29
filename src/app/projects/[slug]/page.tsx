import MotionLayer from "@/components/MotionLayer";
import CompanyMap from "@/components/projects/CompanyMap";
import PermitDemo from "@/components/projects/PermitDemo";
import { CASE_STUDIES } from "@/data/caseStudies";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { portfolioBody, portfolioDisplay } from "@/lib/fonts";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "../katterprint/katterprint.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = CASE_STUDIES.find(item => item.slug === slug);
  return study ? { title: study.title, description: study.description } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const study = CASE_STUDIES.find(item => item.slug === slug);
  const project = PROJECTS.find(({ id }) => id === study?.projectId);
  if (!study || !project) notFound();

  const url = `https://www.lavudyaraja.in/projects/${slug}/`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CreativeWork", name: study.name, description: study.description, url, image: `https://www.lavudyaraja.in${project.imageUrl}`, keywords: project.tags.join(", "), author: { "@type": "Person", "@id": "https://www.lavudyaraja.in/#person", name: PROFILE.name, url: "https://www.lavudyaraja.in/" }, ...(study.live ? { sameAs: study.live.href } : {}) },
      { "@type": "BreadcrumbList", itemListElement: [["Projects", "https://www.lavudyaraja.in/projects/"], [study.name, url]].map(([name, item], index) => ({ "@type": "ListItem", position: index + 1, name, item })) },
    ],
  };

  return <main className={`${styles.page} ${portfolioBody.className}`}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <div className={styles.container}>
      <nav className={styles.top} aria-label="Page">
        <Link href="/#projects"><ArrowLeft size={17} aria-hidden="true" />All projects</Link>
        {study.live && <a href={study.live.href} target="_blank" rel="noopener noreferrer">{study.live.label}<ArrowUpRight size={16} aria-hidden="true" /></a>}
      </nav>

      <header className={`${styles.hero} ${styles.stacked}`}>
        <h1 className={portfolioDisplay.className}>{study.name}</h1>
        <p className={portfolioDisplay.className}>{study.intro}</p>
      </header>
      {study.demo === "company" ? <CompanyMap /> : study.demo === "permit" ? <PermitDemo /> : <div className={styles.cover} data-reveal="shot"><Image src={project.imageUrl} alt={study.imageAlt} width={1440} height={900} priority sizes="(max-width: 1280px) 94vw, 1184px" /></div>}

      <section className={styles.short} aria-labelledby="summary-heading">
        <h2 id="summary-heading" className="sr-only">In short</h2>
        <dl>{[["Problem", study.problem], ["What I built", study.built], ["Result", study.result]].map(([title, text]) => <div key={title}><dt>{title}</dt><dd className={portfolioDisplay.className}>{text}</dd></div>)}</dl>
      </section>

      {study.stats && <section className={styles.stats} aria-labelledby="stats-heading">
        <h2 id="stats-heading" className={portfolioDisplay.className}>Measured on 100 tasks</h2>
        <dl>{study.stats.map(([value, label]) => <div key={label}><dt>{label}</dt><dd className={portfolioDisplay.className}>{value}</dd></div>)}</dl>
      </section>}

      {study.shot && <figure className={styles.real}>
        <Image src={study.shot.src} alt={study.shot.alt} width={study.shot.width} height={study.shot.height} sizes="(max-width: 1280px) 94vw, 1184px" />
        <figcaption>{study.shot.caption}</figcaption>
      </figure>}

      <section className={styles.how} aria-labelledby="parts-heading">
        <h2 id="parts-heading" className={portfolioDisplay.className}>How it works</h2>
        <dl>{study.parts.map(([title, text]) => <div key={title}><dt className={portfolioDisplay.className}>{title}</dt><dd>{text}</dd></div>)}</dl>
      </section>

      <footer className={styles.end}>
        <h2 className={portfolioDisplay.className}>Need something like this built?</h2>
        <div><a href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(`I read about ${study.name}`)}`}>Email me<ArrowUpRight size={18} aria-hidden="true" /></a>{study.source && <a href={study.source} target="_blank" rel="noopener noreferrer">Source on GitHub</a>}<Link href="/hireme/">How I work</Link></div>
      </footer>
    </div>
    <MotionLayer />
  </main>;
}
