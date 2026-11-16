"use client";

import Link from "next/link";
import PixelPortrait from "./PixelPortrait";
import styles from "./footer.module.css";
import { PROFILE } from "@/data/profile";
import { portfolioBody as footerFont } from "@/lib/fonts";
import { ArrowUp, ArrowUpRight, Briefcase, Github, Linkedin, Twitter, Youtube } from "lucide-react";

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-600 focus-visible:ring-offset-4";

const LINKS = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Education", href: "/#education" },
  { label: "Articles", href: "/#blog" },
  { label: "Certifications", href: "/#certificates" },
];

const SOCIALS = [
  { label: "YouTube", icon: Youtube, href: PROFILE.youtube },
  { label: "Upwork", icon: Briefcase, href: PROFILE.upwork },
  { label: "GitHub", icon: Github, href: "https://github.com/lavudyaraja" },
  { label: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/in/lavudyaraja5228/" },
  { label: "Twitter", icon: Twitter, href: "https://x.com/LavudyaRaj22988" },
];

export default function Footer() {
  return (
    <footer className={`${styles.footer} ${footerFont.className} border-t border-slate-200 bg-white text-slate-900`}>
      <div className="mx-auto max-w-screen-xl px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col gap-6 border-b border-slate-200 py-8 sm:flex-row sm:items-center sm:justify-between sm:py-10">
          <div>
            <p className="mb-2 text-xs font-medium text-slate-500">Have a good idea? Let’s make it real.</p>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Your next project starts here<span className="text-lime-600">.</span></h2>
          </div>
          <a href="mailto:codeml862@gmail.com" className={`group inline-flex min-h-12 w-fit shrink-0 items-center gap-4 rounded-full border border-slate-300 bg-white py-2 pl-5 pr-2 text-sm font-semibold transition-colors hover:border-lime-600 ${FOCUS}`}>
            Say hello
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime-400 text-slate-950 transition-colors group-hover:bg-lime-300"><ArrowUpRight size={18} aria-hidden="true" /></span>
          </a>
        </div>

        <div className={styles.grid}>
          <div>
            <p className="text-base font-semibold tracking-tight">Engineering ideas into experiences.</p>
            <p className="mt-3 max-w-sm text-sm leading-7 text-slate-600">I’m Rajaram, an ML engineer and full-stack developer building useful AI systems and considered digital products.</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600">
              <span>Delhi, India</span>
              <span className="h-1 w-1 rounded-full bg-slate-300" aria-hidden="true" />
              <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-lime-600" aria-hidden="true" />Open to work</span>
            </div>
            <a href="mailto:codeml862@gmail.com" className={`mt-5 inline-block max-w-full break-all rounded-sm text-sm font-medium underline decoration-slate-300 underline-offset-4 transition-colors hover:text-lime-700 ${FOCUS}`}>codeml862@gmail.com</a>
            <nav aria-label="Social profiles" className={styles.socials}>
              {SOCIALS.map(({ label, icon: Icon, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" title={label} aria-label={`${label} (opens in a new tab)`}>
                  <Icon size={17} aria-hidden="true" />
                </a>
              ))}
            </nav>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="mb-4 text-xs font-semibold text-slate-500">Explore</h3>
            <ul className="grid grid-cols-2 gap-x-5 gap-y-1">
              {LINKS.map(({ label, href }) => (
                <li key={label}><Link href={href} className={`inline-flex min-h-10 items-center rounded-sm text-sm font-medium text-slate-700 transition-colors hover:text-lime-700 ${FOCUS}`}>{label}</Link></li>
              ))}
            </ul>
            <a href="/Rajaram-resume.pdf" download className={`mt-3 inline-flex min-h-10 items-center gap-2 rounded-sm text-sm font-semibold text-slate-900 transition-colors hover:text-lime-700 ${FOCUS}`}>Download resume <ArrowUpRight size={15} aria-hidden="true" /></a>
          </nav>


          <PixelPortrait />
        </div>

        <Link href="/" aria-label="Rajaram Lavudya home" className={`${styles.name} block rounded-sm border-y border-slate-200 py-5 sm:py-7 ${FOCUS}`}>
          <span className="block text-[clamp(2.25rem,7.2vw,6.5rem)] font-extrabold leading-[1.15] tracking-[-0.055em]">Rajaram <span className="font-medium text-slate-400">Lavudya</span><span className="text-lime-600">.</span></span>
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 py-5 text-xs text-slate-500">
          <p>© 2026 Rajaram Lavudya</p>
          <p lang="hi">जय श्री सीताराम 🙏</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })} className={`inline-flex min-h-11 items-center gap-2 rounded-sm font-medium transition-colors hover:text-slate-900 ${FOCUS}`}>Back to top <ArrowUp size={14} aria-hidden="true" /></button>
        </div>
      </div>
    </footer>
  );
}
