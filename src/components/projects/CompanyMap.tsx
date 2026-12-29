"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import styles from "./CompanyMap.module.css";
import { Person } from "./Person";

type Key = "sales" | "deals" | "marketing" | "customers" | "operations" | "office" | "knowledge" | "intelligence";
type Department = { key: Key; title: string; angle: number; about: string; count: number; people: string[]; work: [title: string, agent: string][] };

// Departments, kinds of work and faces as in the app. Agents are the ids the faces are drawn from.
const DEPARTMENTS: Department[] = [
  { key: "sales", title: "Sales", angle: -136, count: 8, about: "finds people who need you and starts the talk.", people: ["sales", "research", "proposals"], work: [["Rank the new leads", "sales"], ["Find new prospects", "research"], ["Follow-up messages", "sales"]] },
  { key: "deals", title: "Deals", angle: -90, count: 7, about: "goes from a quotation to a yes.", people: ["proposals", "competitors", "sales", "replies"], work: [["Check a quotation", "proposals"], ["Compare prices with the market", "competitors"], ["Negotiation plan", "sales"]] },
  { key: "marketing", title: "Marketing", angle: -44, count: 14, about: "plans posts, videos, search and advertisements.", people: ["ideas", "competitors", "linkedin", "social"], work: [["Content ideas for today", "ideas"], ["LinkedIn post", "linkedin"], ["Newsletter", "copywriter"]] },
  { key: "customers", title: "Customers", angle: 180, count: 7, about: "writes answers and takes care of customers.", people: ["replies", "copywriter", "sales", "research"], work: [["Answer a customer", "replies"], ["Answer comments", "replies"], ["Handle a complaint", "replies"]] },
  { key: "operations", title: "Operations", angle: 0, count: 10, about: "looks after plans, processes and technology.", people: ["ceo", "copywriter", "diagrams", "cto"], work: [["Plan of the day", "ceo"], ["Write a work instruction", "copywriter"], ["Draw a process", "diagrams"]] },
  { key: "office", title: "Back office", angle: 136, count: 7, about: "handles money, letters and agreements.", people: ["ceo", "copywriter"], work: [["Payment reminder", "ceo"], ["Check the GST on an invoice", "ceo"], ["Write an email or letter", "copywriter"]] },
  { key: "intelligence", title: "Intelligence", angle: 44, count: 7, about: "watches what happens inside and outside the company.", people: ["ceo", "trends", "competitors", "research"], work: [["Morning brief", "ceo"], ["News that matters to us", "trends"], ["Watch the competitors", "competitors"]] },
  { key: "knowledge", title: "Knowledge", angle: 90, count: 4, about: "writes down what the company knows.", people: ["copywriter", "ceo", "research"], work: [["Page about the company", "copywriter"], ["Lessons of the week", "ceo"], ["Explain something simply", "research"]] },
];
const HUB = { width: 490, height: 430, ring: 94 };
const GOLDEN = Math.PI * (3 - Math.sqrt(5));
const armAt = (angle: number, far = HUB.ring): Point => [Math.cos((angle * Math.PI) / 180) * far, Math.sin((angle * Math.PI) / 180) * far];
const short = (n: number) => n.toFixed(1);

type Point = [number, number];
/** A line with round corners. */
function path(points: Point[]): string {
  const p = points.filter((a, i) => !i || a[0] !== points[i - 1][0] || a[1] !== points[i - 1][1]);
  return p.map((b, i) => {
    if (!i) return `M${b[0]} ${b[1]}`;
    const [a, c] = [p[i - 1], p[i + 1]];
    if (!c) return `L${b[0]} ${b[1]}`;
    const near = (q: Point) => { const d = Math.hypot(q[0] - b[0], q[1] - b[1]); const r = Math.min(12, d / 2) / d; return `${b[0] + (q[0] - b[0]) * r} ${b[1] + (q[1] - b[1]) * r}`; };
    return `L${near(a)}Q${b[0]} ${b[1]} ${near(c)}`;
  }).join("");
}

/** The middle: one arm for each department, one dot for each kind of work. */
function Hub({ at, onPick }: { at: Key; onPick: (key: Key) => void }) {
  return <svg className={styles.hubArt} viewBox={`${-HUB.width / 2} ${-HUB.height / 2} ${HUB.width} ${HUB.height}`} aria-hidden="true">
    <g className={styles.core}>{Array.from({ length: 230 }, (_, i) => { const far = 54 * Math.sqrt((i + 0.5) / 230); return <circle key={i} cx={short(Math.cos(i * GOLDEN) * far)} cy={short(Math.sin(i * GOLDEN) * far)} r={short(0.7 + ((i * 7) % 5) * 0.22)} data-hot={i % 9 === 0} />; })}</g>
    <circle className={styles.halo} r="26" /><circle className={styles.middle} r="26" /><text className={styles.you} y="5">You</text>
    {DEPARTMENTS.map(({ key, title, angle, count }, k) => {
      const [x, y] = armAt(angle);
      const [lx, ly] = armAt(angle, HUB.ring + 92);
      const spread = Math.min(66, 20 + count * 4);
      const side = Math.cos((angle * Math.PI) / 180);
      const upright = Math.abs(side) < 0.3;
      return <g key={key} className={styles.arm} data-tone={key} data-at={at === key} onClick={() => onPick(key)}>
        {Array.from({ length: count }, (_, i) => {
          const [ex, ey] = armAt(angle + (i / (count - 1) - 0.5) * spread * 1.5, HUB.ring + 34 + ((i * 37) % 28));
          return <g key={i}><path d={`M${short(x)} ${short(y)}Q${short((x * 1.18 + ex) / 2)} ${short((y * 1.18 + ey) / 2)} ${short(ex)} ${short(ey)}`} /><circle cx={short(ex)} cy={short(ey)} r="2.8" style={{ animationDelay: `${(i % 5) * 0.16}s` }} /></g>;
        })}
        <circle className={styles.node} cx={short(x)} cy={short(y)} r="15" />
        <text className={styles.number} x={short(x)} y={short(y + 4)}>{String(k + 1).padStart(2, "0")}</text>
        <text className={styles.name} x={short(lx)} y={short(ly + 4)} textAnchor={upright ? "middle" : side > 0 ? "start" : "end"} transform={upright ? undefined : `translate(${side > 0 ? -34 : 34} 0)`}>{title}</text>
      </g>;
    })}
  </svg>;
}

/** The company map of the Automation app. The work moves from one department to the next. */
export default function CompanyMap() {
  const stage = useRef<HTMLDivElement>(null);
  const [wires, setWires] = useState<{ width: number; height: number; lines: Partial<Record<Key, string>> }>();
  const [turn, setTurn] = useState(0);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState(false);
  const active = DEPARTMENTS[turn];

  useLayoutEffect(() => {
    const box = stage.current;
    const art = box?.querySelector("[data-hub] > svg");
    if (!box || !art) return;
    const draw = () => {
      const base = box.getBoundingClientRect();
      const hub = art.getBoundingClientRect();
      const scale = Math.min(hub.width / HUB.width, hub.height / HUB.height);
      const [hx, hy] = [hub.left - base.left + hub.width / 2, hub.top - base.top + hub.height / 2];
      const lines: Partial<Record<Key, string>> = {};
      for (const { key, angle } of DEPARTMENTS) {
        const r = box.querySelector(`[data-dept="${key}"]`)!.getBoundingClientRect();
        const [l, t, rt, b] = [r.left - base.left, r.top - base.top, r.right - base.left, r.bottom - base.top];
        const [ax, ay] = armAt(angle, (HUB.ring + 15) * scale);
        const [x, y] = [hx + ax, hy + ay];
        if (key === "deals") lines[key] = path([[x, y], [x, b]]);
        else if (key === "knowledge") lines[key] = path([[x, y], [x, t]]);
        else if (key === "sales" || key === "marketing") { const px = key === "sales" ? rt - 40 : l + 40; lines[key] = path([[x, y], [x, b + 24], [px, b + 24], [px, b]]); }
        else { const left = key === "customers" || key === "office"; const px = left ? rt : l; const py = Math.min(Math.max(y, t + 30), b - 30); const mid = left ? px + 16 : px - 16; lines[key] = path([[x, y], [mid, y], [mid, py], [px, py]]); }
      }
      setWires({ width: base.width, height: base.height, lines });
    };
    const size = new ResizeObserver(draw);
    size.observe(box);
    // It runs only while it is on the screen.
    const view = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting));
    view.observe(box);
    return () => { size.disconnect(); view.disconnect(); };
  }, []);
  useEffect(() => { if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true); }, []);
  const running = seen && !paused;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setTurn((turn + 1) % DEPARTMENTS.length), 3000);
    return () => window.clearTimeout(timer);
  }, [turn, running]);
  const pick = (key: Key) => setTurn(DEPARTMENTS.findIndex(d => d.key === key));

  return <section className={styles.map} aria-labelledby="map-heading" data-running={running}>
    <header className={styles.head}>
      <div><h2 id="map-heading">Company map</h2><p><b data-tone={active.key}>{active.title}:</b> {active.about}</p></div>
      <button type="button" onClick={() => setPaused(!paused)}>{paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}{paused ? "Play" : "Pause"}</button>
    </header>
    <div ref={stage} className={styles.stage}>
      {wires && <svg className={styles.wires} width={wires.width} height={wires.height} aria-hidden="true">{DEPARTMENTS.map(({ key }, i) => <g key={key} data-tone={key} data-at={active.key === key}><path d={wires.lines[key]} /><path className={styles.pulse} pathLength={100} style={{ animationDelay: `${i * -0.45}s` }} d={wires.lines[key]} /></g>)}</svg>}
      {DEPARTMENTS.map(({ key, title, count, people, work }, i) => <section key={key} data-dept={key} data-tone={key} data-at={active.key === key} className={styles.dept} style={{ gridArea: key }} onPointerEnter={event => { if (event.pointerType === "mouse") pick(key); }}>
        <header><em>{String(i + 1).padStart(2, "0")}</em><h3>{title}</h3><span className={styles.faces}>{people.map(id => <span key={id}><Person name={id} /></span>)}</span></header>
        <ul>{work.map(([name, agent], k) => <li key={name}><span><Person name={agent} /></span><b>{name}</b><i style={{ animationDelay: `${k * 0.25}s` }} /></li>)}</ul>
        <p>{count} kinds of work</p>
      </section>)}
      <div className={styles.hub} data-hub=""><Hub at={active.key} onPick={pick} /></div>
    </div>
  </section>;
}
