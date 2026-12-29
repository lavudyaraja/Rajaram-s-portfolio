"use client";

import { HIRE_LINKS, STEPS } from "@/data/hire";
import { PROFILE } from "@/data/profile";
import { portfolioBody, portfolioDisplay } from "@/lib/fonts";
import { ArrowUpRight, CalendarClock, Check, Copy, Mail, MessageCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import PixelPortrait from "./PixelPortrait";
import styles from "./ContactCTA.module.css";

const CHANNELS = [
  { label: "WhatsApp", value: "Usually within 2 hours", href: HIRE_LINKS.whatsapp },
  { label: "Phone", value: "+91 70932 21536", href: "tel:+917093221536" },
  { label: "LinkedIn", value: "lavudyaraja5228", href: PROFILE.linkedin },
  { label: "GitHub", value: "lavudyaraja", href: PROFILE.github },
];

export default function ContactCTA() {
  const [copied, setCopied] = useState(false);
  function copy() {
    navigator.clipboard.writeText(PROFILE.email).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }).catch(() => undefined);
  }

  return <section id="contact" aria-labelledby="contact-heading" className={`${styles.section} ${portfolioBody.className}`}>
    <div className={styles.container}>
      <div className={styles.panel}>
        <div className={styles.copy}>
        <h2 id="contact-heading" className={portfolioDisplay.className}>Tell me what you need built.</h2>
        <p>Website, dashboard, AI chatbot, or ML model: I build it and put it live. Job, freelance project, or a question, I reply within 24 hours.</p>
        <div className={styles.actions}>
          <a href={HIRE_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className={styles.primary}><MessageCircle size={18} aria-hidden="true" />Message on WhatsApp</a>
          <a href={HIRE_LINKS.email}><Mail size={18} aria-hidden="true" />Email me</a>
          <Link href="/hireme/">Hire me<ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className={styles.email}>
          <a href={`mailto:${PROFILE.email}`} className={portfolioDisplay.className}>{PROFILE.email}</a>
          <button type="button" onClick={copy}>{copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}<span aria-live="polite">{copied ? "Copied" : "Copy"}</span></button>
        </div>
        <ul>{CHANNELS.map(({ label, value, href }) => <li key={label}><a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}><span>{label}</span><strong>{value}<ArrowUpRight size={15} aria-hidden="true" /></strong></a></li>)}</ul>
        </div>
        <PixelPortrait />
      </div>

      <div className={styles.how}>
        <ol>{STEPS.map(({ title, text }) => <li key={title}><strong className={portfolioDisplay.className}>{title}</strong><p>{text}</p></li>)}</ol>
        <div>
          <a href={HIRE_LINKS.call} target="_blank" rel="noopener noreferrer" className={styles.call}><CalendarClock size={18} aria-hidden="true" />Book a free 15-minute call</a>
          <p>Live now: <a href="https://quicklywash.com/" target="_blank" rel="noopener noreferrer">Quicklywash, built for a client</a> and <a href="https://katterprint.com/" target="_blank" rel="noopener noreferrer">KatterPrint</a>. Based in Delhi, working remotely across India and worldwide.</p>
        </div>
      </div>
    </div>
  </section>;
}
