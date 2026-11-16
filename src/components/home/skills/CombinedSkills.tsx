"use client";

import { useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { ArrowDownRight, ArrowUpRight, Orbit, RotateCw } from "lucide-react";
import { portfolioBody, portfolioDisplay } from "@/lib/fonts";
import { SKILLS } from "@/data/skills";
import { SKILL_ICONS } from "./SkillIcons";
import styles from "./CombinedSkills.module.css";

const RINGS = [
  { count: 10, radius: 17, duration: 28, direction: "normal" },
  { count: 16, radius: 29.5, duration: 37, direction: "reverse" },
  { count: 22, radius: 42, duration: 46, direction: "normal" },
];
type Skill = (typeof SKILLS)[number];
type Pin = { x: number; y: number };

function orbitStyle(index: number): CSSProperties {
  let slot = index;
  let ringIndex = 0;
  while (ringIndex < RINGS.length - 1 && slot >= RINGS[ringIndex].count) {
    slot -= RINGS[ringIndex].count;
    ringIndex++;
  }
  const ring = RINGS[ringIndex];
  const phase = slot / ring.count * 100 + ringIndex * 2.1;
  const angle = phase / 100 * Math.PI * 2;
  return {
    "--x": `${(50 + Math.cos(angle) * ring.radius).toFixed(4)}%`,
    "--y": `${(50 + Math.sin(angle) * ring.radius).toFixed(4)}%`,
    "--radius": `${ring.radius}%`, "--phase": `${phase}%`,
    "--duration": `${ring.duration}s`, "--direction": ring.direction,
  } as CSSProperties;
}

function positionTooltip(button: HTMLButtonElement) {
  const universe = button.closest<HTMLElement>("[data-universe]");
  const tooltip = button.querySelector<HTMLElement>("[role='tooltip']");
  if (!universe || !tooltip) return;
  const bounds = universe.getBoundingClientRect();
  const rect = button.getBoundingClientRect();
  const tip = tooltip.getBoundingClientRect();
  const centeredLeft = rect.left + rect.width / 2 - tip.width / 2;
  const shift = Math.max(bounds.left + 8 - centeredLeft, Math.min(0, bounds.right - 8 - centeredLeft - tip.width));
  tooltip.style.setProperty("--tooltip-shift", `${shift}px`);
  button.dataset.tooltipSide = rect.bottom + tip.height + 12 > bounds.bottom ? "above" : "below";
}

export default function Skills() {
  const [swirl, setSwirl] = useState(0);
  const [inspecting, setInspecting] = useState(false);
  const universe = useRef<HTMLDivElement>(null);
  const pins = useRef(new Map<Skill, Pin>());
  const drag = useRef<{ skill: Skill; node: HTMLElement; button: HTMLButtonElement; pointer: number; startX: number; startY: number; offsetX: number; offsetY: number; moved: boolean } | null>(null);
  const ignoreClick = useRef(false);
  const inView = useInView(universe, { amount: 0.15 });
  const reduceMotion = useReducedMotion();

  function restorePin(node: HTMLElement | null, skill: Skill) {
    const pin = pins.current.get(skill);
    if (!node || !pin) return;
    node.dataset.pinned = "true";
    node.style.left = `${pin.x}%`;
    node.style.top = `${pin.y}%`;
  }

  function startDrag(event: ReactPointerEvent<HTMLButtonElement>, skill: Skill) {
    if (event.button !== 0 || !universe.current || drag.current) return;
    const node = event.currentTarget.closest<HTMLElement>("[data-skill-node]");
    if (!node) return;
    const rect = event.currentTarget.getBoundingClientRect();
    drag.current = { skill, node, button: event.currentTarget, pointer: event.pointerId, startX: event.clientX, startY: event.clientY, offsetX: rect.left + rect.width / 2 - event.clientX, offsetY: rect.top + rect.height / 2 - event.clientY, moved: false };
    node.dataset.dragging = "true";
    event.currentTarget.setPointerCapture(event.pointerId);
    setInspecting(true);
  }

  function moveDrag(event: ReactPointerEvent<HTMLButtonElement>) {
    const current = drag.current;
    const stage = universe.current;
    if (!current || !stage || current.pointer !== event.pointerId) return;
    if (!current.moved && Math.hypot(event.clientX - current.startX, event.clientY - current.startY) < 4) return;
    current.moved = true;
    const bounds = stage.getBoundingClientRect();
    const margin = Math.max(25, current.button.offsetWidth / 2) + 7;
    const x = Math.max(margin, Math.min(bounds.width - margin, event.clientX + current.offsetX - bounds.left));
    const y = Math.max(margin, Math.min(bounds.height - margin, event.clientY + current.offsetY - bounds.top));
    const pin = { x: x / bounds.width * 100, y: y / bounds.height * 100 };
    pins.current.set(current.skill, pin);
    restorePin(current.node, current.skill);
    positionTooltip(current.button);
  }

  function finishDrag(event: ReactPointerEvent<HTMLButtonElement>) {
    const current = drag.current;
    if (!current || current.pointer !== event.pointerId) return;
    ignoreClick.current = event.type === "pointerup" && current.moved;
    delete current.node.dataset.dragging;
    drag.current = null;
    if (current.button.hasPointerCapture(event.pointerId)) current.button.releasePointerCapture(event.pointerId);
    setInspecting(false);
  }

  return (
    <section id="skills" aria-labelledby="skills-heading" className={`${portfolioBody.className} ${styles.section}`}>
      <div className={styles.container}>
        <div className={styles.sectionLabel}><span aria-hidden="true">04 /</span> Skills & toolkit <ArrowDownRight size={16} aria-hidden="true" /></div>
        <header className={styles.header}>
          <h2 id="skills-heading" className={`${portfolioDisplay.className} ${styles.heading}`}>A universe<br /><span>of skills.</span></h2>
          <div className={styles.intro}><p>One connected toolkit, always growing.</p><span>{SKILLS.length} technologies & tools</span></div>
        </header>

        <div className={styles.workspace}>
          <div ref={universe} className={styles.universe} data-universe="" data-in-view={inView} data-shape="orbit" data-paused={!!reduceMotion || inspecting} onPointerDown={event => { if (!(event.target as Element).closest("button")) event.currentTarget.querySelector<HTMLButtonElement>("button:focus")?.blur(); }}>
            <div className={styles.stars} aria-hidden="true">{Array.from({ length: 38 }, (_, index) => <span key={index} style={{ left: `${(index * 43 + 17) % 97}%`, top: `${(index * 29 + 11) % 93}%`, "--star-delay": `${-index * 1.7}s`, "--star-duration": `${16 + index % 5 * 3}s` } as CSSProperties} />)}</div>
            <span className={styles.meteorField} aria-hidden="true">{Array.from({ length: 4 }, (_, index) => <span key={index} />)}</span>
            <ul key={swirl} className={`${styles.orbitalField} ${swirl > 0 ? styles.vortex : ""}`} aria-label="All skills and technologies">
              {SKILLS.map((skill, index) => {
                const Icon = SKILL_ICONS[skill];
                // Skill names are unique in this section. Data-derived IDs also
                // stay identical across server renders and client hydration.
                const tooltipId = `skills-universe-${skill.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
                return (
                  <li key={skill} ref={node => restorePin(node, skill)} data-skill-node="" className={styles.orbitNode} style={orbitStyle(index)}>
                    <button type="button" className={styles.floatingSkill} aria-label={skill} aria-describedby={tooltipId} aria-roledescription="draggable skill" onPointerDown={event => startDrag(event, skill)} onPointerMove={moveDrag} onPointerUp={finishDrag} onPointerCancel={finishDrag} onLostPointerCapture={finishDrag} onPointerEnter={event => { positionTooltip(event.currentTarget); if (event.pointerType === "mouse") setInspecting(true); }} onPointerLeave={event => { if (!drag.current && !event.currentTarget.matches(":focus")) setInspecting(false); }} onFocus={event => { positionTooltip(event.currentTarget); setInspecting(true); }} onBlur={event => { if (!drag.current && !event.currentTarget.matches(":hover")) setInspecting(false); }} onClick={event => { if (ignoreClick.current) { ignoreClick.current = false; event.preventDefault(); return; } event.currentTarget.focus(); }}>
                      <Icon size={25} aria-hidden="true" /><span id={tooltipId} role="tooltip" className={styles.skillName}>{skill}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            {<button type="button" className={styles.core} disabled={!!reduceMotion} onClick={() => setSwirl(value => value + 1)} aria-label="Swirl all skills"><Orbit size={29} aria-hidden="true" /><span className={portfolioDisplay.className}>Skills<br />universe</span><small><RotateCw size={10} aria-hidden="true" />Click to swirl</small></button>}

          </div>
        </div>
        <div className={styles.panelFooter}><span>ML / Deep Learning · Full-stack · Creative tools</span><a href="#projects">See them in practice<ArrowUpRight size={14} aria-hidden="true" /></a></div>
        <div className={styles.note}><span aria-hidden="true" /><p>Chosen for the problem. Developed through practice.</p><a href="#experience">Explore my experience<ArrowDownRight size={14} aria-hidden="true" /></a></div>
      </div>
    </section>
  );
}
