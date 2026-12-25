"use client";

import { CERTS } from "@/data/certifications";
import { portfolioBody, portfolioDisplay } from "@/lib/fonts";
import { ArrowUpRight, X } from "lucide-react";
import { useInView } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./CertificationSection.module.css";

const middle = (CERTS.length - 1) / 2;

export default function Certifications() {
  const [active, setActive] = useState(Math.floor(middle));
  const [lifted, setLifted] = useState(false);
  const deck = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const previousOverflow = useRef<string | null>(null);
  const dealt = useInView(deck, { once: true, amount: 0.35 });
  const cert = CERTS[active];

  function open(index: number) {
    setActive(index);
    if (previousOverflow.current === null) previousOverflow.current = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    dialog.current?.showModal();
  }
  function restoreScroll() {
    if (previousOverflow.current !== null) document.documentElement.style.overflow = previousOverflow.current;
    previousOverflow.current = null;
  }
  useEffect(() => restoreScroll, []);

  return <section id="certificates" aria-labelledby="credentials-title" className={`${styles.section} ${portfolioBody.className}`}>
    <div className={styles.container}>
      <h2 id="credentials-title" className={`${styles.heading} ${portfolioDisplay.className}`}>{CERTS.length} certificates, <span>each one you can verify.</span></h2>

      <ul ref={deck} className={styles.deck} data-dealt={dealt} onPointerLeave={() => setLifted(false)}>
        {CERTS.map((item, index) => {
          const offset = index - middle;
          const distance = index - active;
          // Neighbours step aside, and the push fades with distance.
          const push = lifted && distance !== 0 ? Math.sign(distance) * 62 / Math.abs(distance) : 0;
          return <li key={item.id} data-active={lifted && distance === 0} style={{ "--offset": offset, "--drop": offset * offset, "--push": `${push}px`, "--order": index } as CSSProperties}>
            <button type="button" aria-label={`Open the ${item.title} certificate from ${item.org}`} onPointerEnter={event => { if (event.pointerType === "mouse") { setActive(index); setLifted(true); } }} onFocus={() => { setActive(index); setLifted(true); }} onBlur={() => setLifted(false)} onClick={() => open(index)}>
              <Image src={item.image} alt="" width={720} height={510} sizes="(max-width: 767px) 80vw, 330px" draggable={false} />
            </button>
            <p className={styles.small}><strong>{item.title}</strong>{item.org}, {item.date}</p>
          </li>;
        })}
      </ul>

      <div className={styles.caption}>
        <div key={cert.id}><strong className={portfolioDisplay.className}>{cert.title}</strong><span>{cert.org}, {cert.date}</span></div>
        <a href={cert.link} target="_blank" rel="noopener noreferrer">Verify on {cert.org}<ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
    </div>

    <dialog ref={dialog} className={`${styles.dialog} ${portfolioBody.className}`} aria-label={`${cert.title} certificate`} onClose={restoreScroll} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <button type="button" className={styles.close} onClick={() => dialog.current?.close()} aria-label="Close certificate"><X size={20} /></button>
      <Image src={cert.image} alt={`${cert.title} certificate issued by ${cert.org}`} width={1200} height={850} sizes="90vw" />
      <div><p><strong>{cert.title}</strong><span>{cert.org}, {cert.date}</span></p><a href={cert.link} target="_blank" rel="noopener noreferrer">Verify<ArrowUpRight size={16} aria-hidden="true" /></a></div>
    </dialog>
  </section>;
}
