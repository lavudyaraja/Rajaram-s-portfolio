"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, ArrowRight, BookOpen } from "lucide-react";
import ArticleVisual from "./ArticleVisual";
import { motion, useReducedMotion } from "motion/react";
import { POSTS, readingTime } from "@/data/blog";
import { portfolioBody, portfolioDisplay } from "@/lib/fonts";
import styles from "./BlogSection.module.css";

const topics = ["All articles", "Frontend", "AI & backend"] as const;

export default function BlogSection() {
  const [topic, setTopic] = useState<(typeof topics)[number]>("All articles");
  const reducedMotion = useReducedMotion();
  const posts = POSTS.slice(1).filter(post => topic === "All articles" || (topic === "Frontend" ? post.category === "Frontend" : post.category !== "Frontend"));
  const featured = POSTS[0];

  return <section id="blog" className={`${styles.section} ${portfolioBody.className}`} aria-labelledby="writing-heading">
    <div className={styles.container}>
      <div className={styles.eyebrow}><span /> THE NOTEBOOK <BookOpen size={15} /></div>
      <header className={styles.header}><h2 id="writing-heading" className={`${styles.heading} ${portfolioDisplay.className}`}>Beyond the code.<br /><span>Notes from the build.</span></h2><p>Ideas, patterns, and lessons from building software.<br />A space for sharing what I learn along the way.</p></header>
      <motion.article initial={{ opacity: 0, y: reducedMotion ? 0 : 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: reducedMotion ? 0 : .45 }} className={styles.featured}>
        <ArticleVisual />
        <div className={styles.featureCopy}><div className={styles.metadata}><span>FEATURED ARTICLE</span><span className={styles.soon}>{readingTime(featured)}</span></div><h3 className={portfolioDisplay.className}>{featured.title}</h3><p>{featured.preview}</p><div className={styles.tags}>{featured.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className={styles.takeaways}><span>INSIDE THE ARTICLE</span><ul><li>Keep database access on the server.</li><li>Pass only the values the screen needs.</li><li>Give interactive controls a small client boundary.</li></ul></div><Link href={`/blog/${featured.id}`} className={styles.textLink}>Read article <ArrowRight size={16} /></Link></div>
      </motion.article>
      <div className={styles.listHeader} id="upcoming-notes"><div><span className={styles.smallLabel}>THE JOURNAL</span><h3 className={portfolioDisplay.className}>Ideas worth sharing.</h3></div><div className={styles.filters} role="group" aria-label="Filter articles">{topics.map(item => <button key={item} type="button" aria-pressed={topic === item} onClick={() => setTopic(item)} className={topic === item ? styles.active : ""}>{item}</button>)}</div></div>
      <div className={styles.list}>
        {posts.map(post => <motion.article key={post.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reducedMotion ? 0 : .25 }} className={styles.note}><span className={styles.number}>{String(POSTS.indexOf(post) + 1).padStart(2, "0")}</span><div className={styles.noteContent}><div className={styles.noteMeta}><span>{post.category}</span><span>{readingTime(post)}</span></div><h3 className={portfolioDisplay.className}><Link href={`/blog/${post.id}`}>{post.title}</Link></h3><p>{post.preview}</p><Link href={`/blog/${post.id}`} className={styles.textLink}>Read article <ArrowRight size={14} /></Link></div><BookOpen size={18} className={styles.noteIcon} /></motion.article>)}
      </div>
      <footer className={styles.footer}><div><span className={styles.smallLabel}>PREFER TO WATCH?</span><p className={portfolioDisplay.className}>Learn with me at The Basics Room.</p></div><a href="https://www.youtube.com/@thebasicsroom" target="_blank" rel="noopener noreferrer">Explore YouTube <ArrowUpRight size={17} /></a></footer>
    </div>
  </section>;
}
