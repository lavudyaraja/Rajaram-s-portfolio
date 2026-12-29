"use client";

import { HIRE_LINKS } from "@/data/hire";
import { PROFILE } from "@/data/profile";
import { PROJECT_PAGES } from "@/data/caseStudies";
import { portfolioBody as footerFont } from "@/lib/fonts";
import { ArrowUp } from "lucide-react";
import Link from "next/link";
import ViewCount from "@/components/views/ViewCount";
import styles from "./footer.module.css";

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-600 focus-visible:ring-offset-4";

export default function Footer() {
  return (
    <footer className={`${styles.footer} ${footerFont.className} border-t border-slate-200 bg-white text-slate-900`}>
      <div className="mx-auto max-w-screen-xl px-6 sm:px-10 lg:px-14">
        <Link href="/" aria-label="Rajaram, home" className={`block rounded-sm border-b border-slate-200 py-5 text-center sm:py-7 ${FOCUS}`}>
          <span className="block text-[clamp(3.25rem,9vw,8rem)] font-extrabold leading-[1.15] tracking-[-0.055em]">Rajaram<span className="text-lime-600">.</span></span>
        </Link>

        <nav aria-label="Footer" className="flex flex-wrap justify-between gap-x-10 gap-y-2 border-b border-slate-200 py-5 text-sm font-semibold text-slate-600">
          <ul className="flex flex-wrap gap-x-6">{[{ name: "Hire me", href: "/hireme/" }, ...PROJECT_PAGES].map(({ name, href }) => <li key={href}><Link href={href} className={`inline-flex min-h-11 items-center hover:text-lime-700 ${FOCUS}`}>{name}</Link></li>)}</ul>
          <ul className="flex flex-wrap gap-x-6">{[["Email", HIRE_LINKS.email], ["GitHub", PROFILE.github], ["LinkedIn", PROFILE.linkedin], ["WhatsApp", HIRE_LINKS.whatsapp]].map(([label, href]) => <li key={label}><a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`inline-flex min-h-11 items-center hover:text-lime-700 ${FOCUS}`}>{label}</a></li>)}</ul>
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 py-5 text-xs text-slate-500">
          <p>© 2026 Rajaram Lavudya</p>
          <ViewCount />
          <p lang="hi">जय श्री सीताराम 🙏</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })} className={`inline-flex min-h-11 items-center gap-2 rounded-sm font-medium transition-colors hover:text-slate-900 ${FOCUS}`}>Back to top <ArrowUp size={14} aria-hidden="true" /></button>
        </div>
      </div>
    </footer>
  );
}
