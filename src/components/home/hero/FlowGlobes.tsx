"use client";

import { useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";
import styles from "./Hero.module.css";

export default function FlowGlobes() {
  const root = useRef<HTMLDivElement>(null);
  const visible = useInView(root, { amount: .1 });
  const reducedMotion = useReducedMotion();

  return <div ref={root} className={styles.globes} data-running={visible && !reducedMotion} aria-hidden="true">
    {["cyan", "lavender"].map(tone => <div key={tone} className={styles.globe} data-tone={tone}>
      <span className={styles.globeHalo} />
      <span className={`${styles.globeRing} ${styles.ringBack}`} />
      <span className={styles.globeSphere}><span className={styles.globeNebula} /><span className={styles.globeStars} /></span>
      <span className={`${styles.globeRing} ${styles.ringFront}`} />
      <span className={styles.globeSatellite} />
    </div>)}
  </div>;
}
