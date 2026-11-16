"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Award, ArrowUpRight, ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { motion, useInView, useReducedMotion } from "motion/react";
import useEmblaCarousel from "embla-carousel-react";
import { CERTS } from "@/data/certifications";
import { portfolioBody, portfolioDisplay } from "@/lib/fonts";
import styles from "./CertificationSection.module.css";

export default function Certifications() {
  const [issuer, setIssuer] = useState("All credentials");
  const [selected, setSelected] = useState(CERTS[0]);
  const [failed, setFailed] = useState<Record<number, boolean>>({});
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [position, setPosition] = useState({ index: 0, count: 0, previous: false, next: false });
  const carousel = useRef<HTMLDivElement>(null);
  const inView = useInView(carousel, { amount: .15 });
  const [viewportRef, carouselApi] = useEmblaCarousel({ loop: true, align: "start", duration: 35 });
  const dialog = useRef<HTMLDialogElement>(null);
  const previousOverflow = useRef<string | null>(null);
  const reducedMotion = useReducedMotion();
  const filtered = CERTS.filter(cert => issuer === "All credentials" || cert.org === issuer);
  function preview(cert: typeof CERTS[number]) {
    setSelected(cert);
    setPreviewOpen(true);
    if (previousOverflow.current === null) previousOverflow.current = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    dialog.current?.showModal();
  }
  function restoreScroll() {
    setPreviewOpen(false);
    if (previousOverflow.current !== null) document.documentElement.style.overflow = previousOverflow.current;
    previousOverflow.current = null;
  }
  useEffect(() => () => {
    if (previousOverflow.current !== null) document.documentElement.style.overflow = previousOverflow.current;
  }, []);
  useEffect(() => {
    if (!carouselApi) return;
    function update() {
      if (!carouselApi) return;
      setPosition({ index: carouselApi.selectedScrollSnap(), count: carouselApi.scrollSnapList().length, previous: carouselApi.canScrollPrev(), next: carouselApi.canScrollNext() });
    }
    const startDrag = () => setDragging(true);
    const stopDrag = () => setDragging(false);
    update();
    carouselApi.on("select", update).on("reInit", update).on("pointerDown", startDrag).on("pointerUp", stopDrag);
    return () => { carouselApi.off("select", update).off("reInit", update).off("pointerDown", startDrag).off("pointerUp", stopDrag); };
  }, [carouselApi]);
  useEffect(() => { carouselApi?.scrollTo(0, true); }, [carouselApi, issuer]);
  useEffect(() => {
    if (!carouselApi || !inView || reducedMotion || hovered || focused || dragging || previewOpen || position.count < 2) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      if (carouselApi.canScrollNext()) carouselApi.scrollNext();
      else carouselApi.scrollTo(0);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [carouselApi, inView, reducedMotion, hovered, focused, dragging, previewOpen, position.count]);
  return <section id="certificates" className={`${styles.section} ${portfolioBody.className}`} aria-labelledby="credentials-title">
    <div className={styles.container}>
      <div className={styles.eyebrow}><span /> CONTINUOUS LEARNING <Award size={15} /></div>
      <header className={styles.header}><h2 id="credentials-title" className={`${styles.heading} ${portfolioDisplay.className}`}>Learning that<br /><span>goes into the work.</span></h2><div className={styles.headerCopy}><p>From programming fundamentals to applied machine learning. A collection of courses and assessments along the way.</p><span>{CERTS.length} credentials <i /> HackerRank & Udemy</span></div></header>
      <div className={styles.toolbar}><div className={styles.filters} role="group" aria-label="Filter credentials by issuer">{["All credentials", "HackerRank", "Udemy"].map(item => <button type="button" key={item} aria-pressed={issuer === item} onClick={() => setIssuer(item)} className={issuer === item ? styles.active : ""}>{item}<span>{item === "All credentials" ? CERTS.length : CERTS.filter(cert => cert.org === item).length}</span></button>)}</div><span className={styles.archiveLabel} aria-live="polite">{filtered.length} credentials · 2024–2025</span></div>
      <div ref={carousel} className={styles.carousel} role="region" aria-roledescription="carousel" aria-label="Certificates"
        onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false); }}>
      <div ref={viewportRef} className={styles.viewport}>
      <div className={styles.gallery}>
        {filtered.map(cert => <motion.article key={cert.id} initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .1 }} transition={{ duration: reducedMotion ? 0 : .3 }} className={styles.card} role="group" aria-roledescription="slide" aria-label={cert.title}>
          <button type="button" className={`${styles.document} ${cert.org === "Udemy" ? styles.udemy : ""}`} onClick={() => preview(cert)} aria-label={`Enlarge ${cert.title} certificate`}>
            <span className={styles.documentLabel}>{cert.category}<Maximize2 size={13} /></span>
            {failed[cert.id] ? <div className={styles.imageFallback}><Award size={30} /><span>{cert.title}</span></div> : <Image src={cert.image} alt={`${cert.title} certificate issued by ${cert.org}`} width={720} height={510} sizes="(max-width: 767px) 90vw, (max-width: 1000px) 45vw, 30vw" className={styles.scan} onError={() => setFailed(previous => ({ ...previous, [cert.id]: true }))} />}
            <span className={styles.enlarge}>View certificate <Maximize2 size={12} /></span>
          </button>
          <div className={styles.cardBody}><div className={styles.meta}><span>{cert.org}</span><span>{cert.date}</span></div><h3 className={portfolioDisplay.className}>{cert.title}</h3><p>{cert.description}</p><div className={styles.skills}>{cert.skills.slice(0, 3).map(skill => <span key={skill}>{skill}</span>)}</div><a href={cert.link} target="_blank" rel="noopener noreferrer" aria-label={`View ${cert.title} on ${cert.org}`}>View on {cert.org}<ArrowUpRight size={15} /></a></div>
        </motion.article>)}
      </div>
      </div>
      <div className={styles.carouselControls}>
        <span className={styles.carouselHint}>Swipe or drag to explore</span>
        <div className={styles.carouselActions}>
          <span className={styles.carouselCount}>{String(position.index + 1).padStart(2, "0")} / {String(position.count || filtered.length).padStart(2, "0")}</span>
          <button type="button" onClick={() => carouselApi?.scrollPrev(!!reducedMotion)} disabled={!position.previous} aria-label="Previous certificates"><ArrowLeft size={16} /></button>
          <button type="button" onClick={() => carouselApi?.scrollNext(!!reducedMotion)} disabled={!position.next} aria-label="Next certificates"><ArrowRight size={16} /></button>
        </div>
      </div>
      </div>
      <p className={styles.footnote}><Award size={14} /> A credential is a milestone. Building with what I learn is the next step.</p>
    </div>
    <dialog ref={dialog} className={`${styles.dialog} ${portfolioBody.className}`} aria-label={`${selected.title} certificate preview`} onClose={restoreScroll} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <button type="button" className={styles.closePreview} onClick={() => dialog.current?.close()} aria-label="Close certificate preview" autoFocus><X size={18} /></button>
      <div className={styles.previewStage}>{failed[selected.id] ? <p className={styles.previewFallback}>The image is unavailable. Open the issuer link to view this credential.</p> : <Image src={selected.image} alt={`${selected.title} certificate`} width={1200} height={850} sizes="90vw" className={styles.fullScan} />}</div>
      <a href={selected.link} target="_blank" rel="noopener noreferrer" className={styles.issuerLink}>View original on {selected.org}<ArrowUpRight size={15} /></a>
    </dialog>
  </section>;
}
