"use client";

import { PROFILE } from "@/data/profile";
import { portfolioBody, portfolioDisplay } from "@/lib/fonts";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import PixelPortrait from "./PixelPortrait";
import styles from "./ContactCTA.module.css";

const CHANNELS = [
  { label: "WhatsApp", value: "Chat with me", href: "https://wa.me/917093221536?text=Hi%20Rajaram%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect!" },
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
        <p>A job, a freelance project, or a question. I reply within 24 hours.</p>
        <div className={styles.email}>
          <a href={`mailto:${PROFILE.email}`} className={portfolioDisplay.className}>{PROFILE.email}</a>
          <button type="button" onClick={copy}>{copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}<span aria-live="polite">{copied ? "Copied" : "Copy"}</span></button>
        </div>
        <ul>{CHANNELS.map(({ label, value, href }) => <li key={label}><a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}><span>{label}</span><strong>{value}<ArrowUpRight size={15} aria-hidden="true" /></strong></a></li>)}</ul>
        <Link href="/hireme/" className={styles.hire}>See how I work<ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <PixelPortrait />
      </div>
    </div>
  </section>;
}
