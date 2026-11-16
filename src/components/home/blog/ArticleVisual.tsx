"use client";

import { useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { Server, Braces, MousePointer2 } from "lucide-react";
import styles from "./BlogSection.module.css";

export default function ArticleVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: .2 });
  const reducedMotion = useReducedMotion();
  return <div ref={ref} className={styles.journey} data-running={visible && !reducedMotion}>
    <div className={styles.journeyHeader}><span>INSIDE THE RENDER</span><code>Next.js</code></div>
    <div className={styles.renderScene} aria-hidden="true">
      <div className={styles.serverNode}><div className={styles.nodeIcon}><Server size={24} strokeWidth={1.4} /></div><div><small>01 / SERVER</small><strong>Fetch the data.</strong><span>page.tsx</span></div><i /></div>
      <div className={styles.transfer}><span /><span /><span /><small>serializable props</small></div>
      <div className={styles.clientNode}><div className={styles.windowTop}><span /><span /><span /><code>Quantity.tsx</code></div><div className={styles.clientBody}><Braces size={23} strokeWidth={1.4} /><small>02 / CLIENT</small><strong>Make it interactive.</strong><div className={styles.demoButton}><span>Copies</span><b>01</b><MousePointer2 size={17} className={styles.pointer} /></div></div></div>
      <div className={styles.renderNote}><span /> Small boundary. Focused interaction.</div>
    </div>
    <span className={styles.journeyFooter}>NEXT.JS <span>SERVER → CLIENT</span> REACT</span>
  </div>;
}
