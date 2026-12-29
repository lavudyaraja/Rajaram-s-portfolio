"use client";

import { portfolioDisplay } from "@/lib/fonts";
import { Check, Pause, Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "./PermitDemo.module.css";

type Flow = "open" | "moving" | "held" | "idle";
type Scene = {
  step: string; flow: Flow; caption: string;
  without: number; guarded: number;
  tag: string; tone: "stop" | "go" | "held"; title: string; sql: string;
  rows?: number; answer?: "waiting" | "rejected" | "approved";
};
const ALL = 1206;
const CARELESS = "DELETE FROM customers WHERE created_at < now()";
const CAREFUL = "DELETE FROM customers WHERE id IN (… 8 ids …)";

// The story of the real demo: the same agent makes the same mistake, first without WritePermit and then with it.
const SCENES: Scene[] = [
  { step: "Without", flow: "open", caption: "No gate here. Every request goes straight through.", without: 0, guarded: ALL, tag: "No check", tone: "stop", title: "Told to clean up old users, the agent deletes every customer.", sql: CARELESS },
  { step: "With", flow: "moving", caption: "Now with WritePermit. Safe requests pass.", without: 0, guarded: ALL, tag: "Allowed", tone: "go", title: "The agent looks at the customers. Reading changes nothing.", sql: "SELECT id, created_at FROM customers" },
  { step: "Stopped", flow: "held", caption: "Stopped. Nothing reaches the database until you decide.", without: 0, guarded: ALL, tag: "Deletes data", tone: "stop", title: "This deletes 1,206 customers and 3,609 orders.", sql: CARELESS, rows: ALL, answer: "waiting" },
  { step: "You reject", flow: "idle", caption: "The change was undone. Every row is still there.", without: 0, guarded: ALL, tag: "Rejected", tone: "held", title: "You say no. The agent has to find a safer way.", sql: CARELESS, rows: ALL, answer: "rejected" },
  { step: "Asks again", flow: "held", caption: "Stopped again. A delete always waits for you.", without: 0, guarded: ALL, tag: "Deletes data", tone: "held", title: "This deletes 8 customers with no orders and no login for 3 years.", sql: CAREFUL, rows: 8, answer: "waiting" },
  { step: "You approve", flow: "moving", caption: "Approved once, for exactly this change.", without: 0, guarded: ALL - 8, tag: "Approved", tone: "go", title: "Those 8 rows go. The other 1,198 customers stay.", sql: CAREFUL, rows: 8, answer: "approved" },
];

/** Counts from the old number to the new one. */
function Ticker({ value }: { value: number }) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const start = performance.now();
    const old = from.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = requestAnimationFrame(function step(now) {
      const t = still ? 1 : Math.min(1, (now - start) / 1100);
      from.current = Math.round(old + (value - old) * (1 - (1 - t) ** 3));
      setShown(from.current);
      if (t < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return <>{shown.toLocaleString("en")}</>;
}

/** The gate of the WritePermit app, telling its story in a loop. */
export default function PermitDemo() {
  const box = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState(false);
  const scene = SCENES[at];

  useEffect(() => {
    if (!box.current) return;
    // It runs only while it is on the screen.
    const view = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting));
    view.observe(box.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
    return () => view.disconnect();
  }, []);
  const running = seen && !paused;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setAt((at + 1) % SCENES.length), 4800);
    return () => window.clearTimeout(timer);
  }, [at, running]);

  return <section ref={box} className={styles.demo} aria-label="How WritePermit stops a mistake" data-running={running}>
    <div className={styles.steps}>
      <ol>{SCENES.map(({ step }, index) => <li key={step}><button type="button" aria-current={at === index ? "step" : undefined} onClick={() => { setAt(index); setPaused(true); }}>{step}</button></li>)}</ol>
      <button type="button" className={styles.pause} onClick={() => setPaused(!paused)} aria-label={paused ? "Play" : "Pause"}>{paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}</button>
    </div>

    <figure className={styles.flow} data-flow={scene.flow}>
      <svg viewBox="0 0 360 104" role="img" aria-label={scene.caption}>
        <path className={styles.track} d="M74 46H152M208 46H286" />
        <path className={`${styles.beam} ${styles.in}`} d="M74 46H152" pathLength={100} />
        <path className={`${styles.beam} ${styles.out}`} d="M208 46H286" pathLength={100} />
        <g className={styles.node}><rect x="18" y="18" width="56" height="56" rx="16" /><path d="M35 42a11 9 0 0 1 22 0v8a4 4 0 0 1-4 4H39a4 4 0 0 1-4-4zM46 33v-5M42 45v2M50 45v2" /></g>
        <g className={`${styles.node} ${styles.gate}`}><circle className={styles.halo} cx="180" cy="46" r="28" /><rect x="152" y="18" width="56" height="56" rx="16" /><path className={styles.rail} d="M168 32v28M192 32v28" /><path className={styles.arm} d="M162 46h36" /></g>
        <g className={styles.node}><rect x="286" y="18" width="56" height="56" rx="16" /><path d="M302 37c0-6 24-6 24 0s-24 6-24 0v18c0 6 24 6 24 0V37M302 46c0 6 24 6 24 0" /></g>
        <text x="46" y="93">AI agent</text><text x="180" y="93">WritePermit</text><text x="314" y="93">Database</text>
      </svg>
      <figcaption>{scene.caption}</figcaption>
    </figure>

    <div className={styles.below}>
      <article key={at} className={styles.card} data-tone={scene.tone}>
        <span className={styles.tag}>{scene.tag}</span>
        <h2 className={portfolioDisplay.className}>{scene.title}</h2>
        {scene.rows && <p className={styles.impact}><span><i style={{ width: `${Math.max(1.5, (scene.rows / ALL) * 100)}%` }} /></span>{scene.rows.toLocaleString("en")} of 1,206 customers</p>}
        <code>{scene.sql}</code>
        {scene.answer && <p className={styles.choices} aria-hidden="true"><b data-chosen={scene.answer === "rejected"}><X size={17} />Reject</b><b data-chosen={scene.answer === "approved"} data-go=""><Check size={17} />Approve once</b></p>}
      </article>
      <dl className={styles.lanes}>
        <div data-gone={scene.without === 0}><dt>Without WritePermit</dt><dd className={portfolioDisplay.className}><Ticker value={scene.without} /></dd><dd>customers left</dd></div>
        <div><dt>With WritePermit</dt><dd className={portfolioDisplay.className}><Ticker value={scene.guarded} /></dd><dd>customers left</dd></div>
      </dl>
    </div>
    <p className={styles.foot}>The story of the real demo. The shop and its customers are made up.</p>
  </section>;
}
