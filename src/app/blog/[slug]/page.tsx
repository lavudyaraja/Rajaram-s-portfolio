import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { POSTS, readingTime } from "@/data/blog";
import { portfolioBody, portfolioDisplay } from "@/lib/fonts";
import styles from "./article.module.css";

export function generateStaticParams() {
  return POSTS.map(post => ({ slug: post.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS.find(item => item.id === slug);
  return { title: post?.title || "Article not found", description: post?.preview };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = POSTS.find(item => item.id === slug);
  if (!post) notFound();
  const next = POSTS[(POSTS.indexOf(post) + 1) % POSTS.length];
  return <main className={`${styles.page} ${portfolioBody.className}`}><article className={styles.article}>
    <nav className={styles.nav}><Link href="/blog">← All articles</Link><Link href="/">Rajaram Lavudya</Link></nav>
    <header className={styles.header}><div className={styles.meta}>{post.category}<span>{readingTime(post)}</span></div><h1 className={portfolioDisplay.className}>{post.title}</h1><p>{post.preview}</p><div className={styles.author}>Written by Rajaram Lavudya <span>November 15, 2026</span></div></header>
    <nav aria-label="Article contents" className={styles.contents}><span>IN THIS ARTICLE</span>{post.sections.map((section, index) => <a key={section.heading} href={`#section-${index + 1}`}>{String(index + 1).padStart(2, "0")} / {section.heading}</a>)}</nav>
    {post.sections.map((section, index) => <section id={`section-${index + 1}`} key={section.heading} className={styles.body}><h2 className={portfolioDisplay.className}>{section.heading}</h2><p>{section.text}</p>{section.code && <pre tabIndex={0}><code>{section.code}</code></pre>}</section>)}
    <aside className={styles.reference}><span>FURTHER READING</span><a href={post.source.url} target="_blank" rel="noopener noreferrer">{post.source.title} ↗</a></aside>
    <footer className={styles.next}><span>READ NEXT</span><Link href={`/blog/${next.id}`} className={portfolioDisplay.className}>{next.title} →</Link></footer>
  </article></main>;
}
