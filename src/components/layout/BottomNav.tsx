"use client";

import { PROFILE } from "@/data/profile";
import { portfolioBody } from "@/lib/fonts";
import { ArrowUpRight, Award, BookOpen, Brain, Briefcase, Download, FolderKanban, GraduationCap, Grid2X2, Home, UserRound, X } from "lucide-react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import styles from "./BottomNav.module.css";

const items = [
  { id: "home", label: "Home", href: "/", icon: Home, primary: true },
  { id: "projects", label: "Projects", href: "#projects", icon: FolderKanban, primary: true },
  { id: "experience", label: "Experience", href: "#experience", icon: Briefcase },
  { id: "about", label: "About", href: "#about", icon: UserRound, primary: true },
  { id: "skills", label: "Skills", href: "#skills", icon: Brain, primary: true },
  { id: "tokenloom", label: "TokenLoom", href: "#tokenloom", icon: BookOpen },
  { id: "education", label: "Education", href: "#education", icon: GraduationCap },
  { id: "certificates", label: "Certifications", href: "#certificates", icon: Award },
  { id: "resume", label: "Resume", href: PROFILE.resume, icon: Download },
  { id: "contact", label: "Hire Me", href: "/hireme/", icon: ArrowUpRight, primary: true },
];

export default function BottomNav() {
  const [visible, setVisible] = useState(true);
  const [active, setActive] = useState("home");
  const bar = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const previousOverflow = useRef<string | null>(null);
  const reduceMotion = useReducedMotion();

  function restoreScroll() {
    if (previousOverflow.current !== null) document.documentElement.style.overflow = previousOverflow.current;
    previousOverflow.current = null;
  }
  function openMenu() {
    previousOverflow.current = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    menu.current?.showModal();
  }
  useEffect(() => {
    let previous = window.scrollY;
    let accumulated = 0;
    let frame = 0;
    function update() {
      frame = 0;
      const current = Math.max(0,window.scrollY);
      const delta = current - previous;
      previous = current;
      if (delta) accumulated = Math.sign(delta) === Math.sign(accumulated) ? accumulated + delta : delta;
      if (current < 30) setVisible(true);
      else if (Math.abs(accumulated) > 16 && !bar.current?.contains(document.activeElement)) setVisible(accumulated > 0);
      let nearest = "home";
      for (const item of items) {
        const section = document.getElementById(item.id);
        if (section && section.getBoundingClientRect().top <= window.innerHeight * .4) nearest = item.id;
      }
      setActive(nearest);
    }
    function scroll() { if (!frame) frame = requestAnimationFrame(update); }
    update();
    window.addEventListener("scroll",scroll,{ passive: true });
    window.addEventListener("resize",scroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll",scroll);
      window.removeEventListener("resize",scroll);
      if (previousOverflow.current !== null) document.documentElement.style.overflow = previousOverflow.current;
    };
  }, []);

  function navigate(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (id === "resume" || id === "contact") { menu.current?.close(); restoreScroll(); return; }
    const target = id === "home" ? null : document.getElementById(id);
    if (id !== "home" && !target) return;
    event.preventDefault();
    menu.current?.close();
    restoreScroll();
    if (event.detail > 0) event.currentTarget.blur();
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    if (id === "home") window.scrollTo({ top: 0, behavior });
    else target?.scrollIntoView({ behavior });
    setActive(id);
  }

  return <>
    <nav ref={bar} aria-label="Main navigation" className={`${styles.bar} ${portfolioBody.className}`} data-visible={visible} onFocus={() => setVisible(true)}>
      <span className={styles.meteorField} aria-hidden="true" />
      <LayoutGroup id="portfolio-bottom-navigation">
        {items.map(({ id, label, href, icon: Icon, primary }) => <motion.a key={id} href={href} download={id === "resume" ? "Rajaram_Lavudya_Resume.pdf" : undefined} className={`${styles.item} ${!primary ? styles.secondary : ""} ${id === "contact" ? styles.hire : ""}`} aria-label={label} aria-current={active === id ? "location" : undefined} onClick={event => navigate(event,id)}
          whileTap={reduceMotion ? undefined : { scale: .92, y: 0 }}
          transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 24, mass: .65 }}>
          {active === id && id !== "contact" && <motion.span className={styles.indicator} layoutId="active-dock-item" transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 32 }} />}
          <span className={styles.icon}><Icon size={id === "contact" ? 21 : 18} aria-hidden="true" /></span>
        </motion.a>)}
      </LayoutGroup>
      <button type="button" className={`${styles.item} ${styles.more}`} onClick={openMenu} aria-label="More navigation options" aria-haspopup="dialog" aria-controls="navigation-menu"><span className={styles.icon}><Grid2X2 size={18} /></span></button>
    </nav>
    <dialog ref={menu} id="navigation-menu" className={`${styles.menu} ${portfolioBody.className}`} onClose={restoreScroll} aria-label="Portfolio navigation" onClick={event => { if (event.currentTarget === event.target) menu.current?.close(); }}>
      <header><button type="button" onClick={() => menu.current?.close()} aria-label="Close navigation"><X size={18} /></button></header>
      <div className={styles.menuGrid}>{items.map(({ id,label,href,icon: Icon }) => <a key={id} href={href} download={id === "resume" ? "Rajaram_Lavudya_Resume.pdf" : undefined} onClick={event => navigate(event,id)} aria-current={active === id ? "location" : undefined}><span className={styles.appIcon}><Icon size={23} aria-hidden="true" /></span><span className={styles.appLabel}>{label}</span></a>)}</div>
    </dialog>
  </>;
}
