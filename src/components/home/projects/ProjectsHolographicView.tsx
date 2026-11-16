"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { Github, ExternalLink } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import ProjectSparkles from "@/components/home/projects/ProjectSparkles";
import { Project } from "@/types/project";

// ─── Per-project unique neon color ──────────────────────────────────────────
// Each project gets its OWN color — no two cards share the same
const PROJECT_COLORS: Record<string, string> = {
  "1":  "#007c91",   // AvalokAI           → neon cyan
  "2":  "#15803d",   // ML Framework     → neon green
  "9":  "#be185d",   // Maternal Health  → neon rose
  "11": "#c2410c",   // Portfolio        → neon orange
  "12": "#be123c",   // TomatoGuard AI   → neon red
};

// Fallback colors for any additional projects
const FALLBACK_COLORS = ["#00BFA5","#FFAB00","#7C4DFF","#FF6E40","#64DD17","#00B0FF"];

function getColor(p: Project, idx: number): string {
  return PROJECT_COLORS[p.id] ?? FALLBACK_COLORS[idx % FALLBACK_COLORS.length];
}

// ─── Fix relative imageUrls ───────────────────────────────────────────────────
function fixImgUrl(url: string) {
  if (!url) return "";
  if (url.startsWith("./")) return url.slice(1);
  return url;
}

// ─── rgba helper ─────────────────────────────────────────────────────────────
function hexToRgba(hex: string, a: number) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${a})`;
}

// ─── Sparkles ─────────────────────────────────────────────────────────────────
// ─── Connection wires (each uses the source card's unique color) ──────────────
interface CRect { x: number; y: number; w: number; h: number }

function Connections({ rects, colors, cols }: { rects: CRect[]; colors: string[]; cols: number }) {
  if (!rects.length) return null;

  const wires: { x1:number; y1:number; x2:number; y2:number; color:string; id:string }[] = [];

  rects.forEach((A, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);

    // Horizontal →
    const ri = i + 1;
    if (col < cols - 1 && ri < rects.length) {
      const B = rects[ri];
      wires.push({ x1: A.x+A.w, y1: A.y+A.h/2, x2: B.x, y2: B.y+B.h/2, color: colors[i], id:`h-${i}` });
    }
    // Vertical ↓
    const bi = i + cols;
    if (row < Math.ceil(rects.length/cols)-1 && bi < rects.length) {
      const B = rects[bi];
      wires.push({ x1: A.x+A.w/2, y1: A.y+A.h, x2: B.x+B.w/2, y2: B.y, color: colors[i], id:`v-${i}` });
    }
  });

  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex:0 }} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="wglow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="4" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      {wires.map((w, idx) => {
        const pid = `wp-${w.id}`;
        const spd = 1.6 + (idx % 5) * 0.35;
        const del = ((idx * 0.3) % 2).toFixed(2);
        return (
          <g key={w.id}>
            <line x1={w.x1} y1={w.y1} x2={w.x2} y2={w.y2} stroke={w.color} strokeWidth="3" opacity="0.18" filter="url(#wglow)"/>
            <line x1={w.x1} y1={w.y1} x2={w.x2} y2={w.y2} stroke={w.color} strokeWidth="1.2" opacity="0.50" strokeDasharray="5 5"/>
            <path id={pid} d={`M${w.x1} ${w.y1} L${w.x2} ${w.y2}`} fill="none" stroke="none"/>
            <circle r="3" fill={w.color} opacity="0.95" filter="url(#wglow)">
              <animateMotion dur={`${spd}s`} repeatCount="indefinite" begin={`${del}s`}>
                <mpath href={`#${pid}`}/>
              </animateMotion>
            </circle>
            {/* Node A */}
            <circle cx={w.x1} cy={w.y1} r="6" fill={w.color} opacity="0.14" filter="url(#wglow)"/>
            <circle cx={w.x1} cy={w.y1} r="3.5" fill={w.color} opacity="0.85"/>
            <circle cx={w.x1} cy={w.y1} r="1.5" fill="white" opacity="0.9"/>
            {/* Node B */}
            <circle cx={w.x2} cy={w.y2} r="6" fill={w.color} opacity="0.14" filter="url(#wglow)"/>
            <circle cx={w.x2} cy={w.y2} r="3.5" fill={w.color} opacity="0.85"/>
            <circle cx={w.x2} cy={w.y2} r="1.5" fill="white" opacity="0.9"/>
          </g>
        );
      })}
    </svg>
  );
}

// ─── Project Card ─────────────────────────────────────────────────────────────
const Card = React.forwardRef<
  HTMLDivElement,
  { project: Project; color: string }
>(({ project, color }, ref) => {
  const [hovered, setHovered] = useState(false);
  const localRef = useRef<HTMLDivElement>(null);
  const imgSrc = fixImgUrl(project.imageUrl);

  const colorA18  = hexToRgba(color, 0.18);
  const colorA08  = hexToRgba(color, 0.08);
  const colorA50  = hexToRgba(color, 0.50);
  const colorA70  = hexToRgba(color, 0.70);
  const colorA25  = hexToRgba(color, 0.25);

  const setRefs = useCallback((node: HTMLDivElement | null) => {
    (localRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
  }, [ref]);

  const statusLabel = project.status === "in-progress" ? "In Progress" : "Completed";
  const statusDot   = project.status === "in-progress" ? "#40C4FF" : "#15803d";

  return (
    // ── OUTER: handles transform only (no overflow/border-radius here) ──
    <div
      ref={setRefs}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        transform: hovered ? "translateY(-6px) scale(1.02)" : "translateY(0) scale(1)",
        transition: "transform 0.40s cubic-bezier(0.34,1.56,0.64,1)",
        position: "relative",
        zIndex: hovered ? 10 : 2,
        height: "100%",
      }}
    >
      {/* ── INNER: border + overflow-hidden + border-radius (no transform here!) ── */}
      <div
        style={{
          border: `1.5px solid ${hovered ? color : "rgba(15,23,42,0.12)"}`,
          boxShadow: hovered
            ? `0 0 0 1.5px ${colorA70}, 0 0 55px ${colorA25}, 0 0 110px ${colorA08}`
            : "0 0 0 1px rgba(15,23,42,0.10), 0 0 30px rgba(15,23,42,0.08)",
          transition: "box-shadow 0.32s cubic-bezier(0.22,1,0.36,1), border-color 0.25s ease",
          borderRadius: "1rem",
          overflow: "hidden",
          position: "relative",
          height: "100%",
          cursor: "pointer",
        }}
      >
        {/* ── Background image ── */}
        <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
          {imgSrc ? (
            <img
              src={imgSrc}
              alt={project.title}
              style={{
                width: "100%", height: "100%", objectFit: "cover", display: "block",
                transform: hovered ? "scale(1.07)" : "scale(1.0)",
                filter: hovered
                  ? "brightness(0.14) blur(5px) saturate(0.4)"
                  : "brightness(1.0) contrast(1.05) saturate(1.1)",
                transition: "transform 0.50s ease, filter 0.42s ease",
              }}
              onError={e => {
                const el = e.target as HTMLImageElement;
                el.style.display = "none";
                if (el.parentElement)
                  el.parentElement.style.background =
                    `linear-gradient(135deg, ${hexToRgba(color, 0.28)} 0%, #ffffff 100%)`;
              }}
            />
          ) : (
            <div style={{
              width: "100%", height: "100%",
              background: `linear-gradient(135deg, ${hexToRgba(color, 0.22)} 0%, #ffffff 100%)`,
            }} />
          )}
        </div>

        {/* ── Neon border glow (default only, subtle) ── */}
        <div
          style={{
            position: "absolute", inset: 0, zIndex: 10, pointerEvents: "none",
            boxShadow: `inset 0 0 40px ${hexToRgba(color, 0.08)}`,
            opacity: hovered ? 0 : 1,
            transition: "opacity 0.30s ease",
          }}
        />

        {/* ── HOVER full content overlay ── */}
        <div
          style={{
            position: "absolute", inset: 0, zIndex: 30,
            display: "flex", flexDirection: "column", justifyContent: "space-between",
            padding: 20,
            opacity: hovered || !imgSrc ? 1 : 0,
            transform: hovered || !imgSrc ? "translateY(0)" : "translateY(14px)",
            transition: "opacity 0.30s ease, transform 0.36s cubic-bezier(0.22,1,0.36,1)",
            background: "rgba(255,255,255,0.96)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            pointerEvents: hovered || !imgSrc ? "auto" : "none",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <span style={{
                display: "inline-block", padding: "2px 10px", borderRadius: 999,
                fontSize: 9, fontFamily: "monospace", fontWeight: 700,
                letterSpacing: "0.12em", textTransform: "uppercase",
                background: colorA08, border: `1px solid ${colorA50}`, color,
              }}>{project.category.toUpperCase()}</span>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: statusDot, boxShadow: `0 0 6px ${statusDot}` }}/>
                <span style={{ fontSize: 9, fontFamily: "monospace", color: "#475569", letterSpacing: "0.06em" }}>{statusLabel}</span>
              </div>
            </div>

            <h3 style={{ fontWeight: 700, fontSize: 15, lineHeight: 1.3, color, margin: "0 0 8px", textShadow: "none" }}>
              {project.title}
            </h3>

            <p style={{ color: "#475569", fontSize: 11.5, lineHeight: 1.6, margin: "0 0 12px",
              display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
              {project.description}
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {project.tags.slice(0, 5).map(t => (
                <span key={t} style={{
                  padding: "2px 8px", borderRadius: 6, fontSize: 9,
                  fontFamily: "monospace", letterSpacing: "0.04em",
                  border: `1px solid ${colorA50}`, background: colorA08, color,
                }}>{t}</span>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", gap: 10, paddingTop: 12, borderTop: "1px solid rgba(15,23,42,0.10)" }}>
            {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              style={{
                display: "flex", alignItems: "center", gap: 6,
                fontSize: 11, fontWeight: 700, padding: "6px 14px", borderRadius: 8,
                color: "#ffffff", background: color, boxShadow: `0 0 18px ${colorA50}`,
                textDecoration: "none",
              }}>
              Live Demo <ExternalLink size={10} />
            </a>}
            {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              style={{
                display: "flex", alignItems: "center", gap: 6,
                fontSize: 11, fontWeight: 600, padding: "6px 14px", borderRadius: 8,
                border: `1px solid ${colorA50}`, background: colorA08, color,
                textDecoration: "none",
              }}>
              <Github size={11} /> GitHub
            </a>}
            {!project.demoUrl && !project.githubUrl && <a href="mailto:codeml862@gmail.com" style={{ color, fontSize: 11, fontWeight: 600, textDecoration: "underline", textUnderlineOffset: 3 }}>Ask about this project <ExternalLink size={11} style={{ display: "inline" }} /></a>}
          </div>
        </div>
      </div>
    </div>
  );
});
Card.displayName = "ProjectCard";

// ─── Main ─────────────────────────────────────────────────────────────────────
const COLS = 3;

export default function ProjectsHolographicView() {
  const gridRef  = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [rects, setRects] = useState<CRect[]>([]);
  const colors = PROJECTS.map((p, i) => getColor(p, i));

  const measure = useCallback(() => {
    const parent = gridRef.current;
    if (!parent) return;
    const pb = parent.getBoundingClientRect();
    setRects(
      cardRefs.current.map(el => {
        if (!el) return { x:0, y:0, w:0, h:0 };
        const r = el.getBoundingClientRect();
        return { x: r.left-pb.left, y: r.top-pb.top, w: r.width, h: r.height };
      })
    );
  }, []);

  useEffect(() => {
    const t = setTimeout(measure, 100);
    const ro = new ResizeObserver(measure);
    if (gridRef.current) ro.observe(gridRef.current);
    window.addEventListener("resize", measure);
    return () => { clearTimeout(t); ro.disconnect(); window.removeEventListener("resize", measure); };
  }, [measure]);

  return (
    <section
      id="projects"
      className="relative w-full min-h-screen overflow-hidden"
      style={{ background: "linear-gradient(160deg, #ffffff 0%, #ffffff 55%, #ffffff 100%)" }}
    >
      {/* Sparkles */}
      <div className="absolute inset-0 z-0"><ProjectSparkles /></div>

      {/* Ambient glows — one per theme color */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[5%] left-[8%] w-[500px] h-[500px] rounded-full blur-[160px]" style={{ background: hexToRgba("#007c91", 0.018) }}/>
        <div className="absolute top-[5%] right-[8%] w-[450px] h-[450px] rounded-full blur-[150px]" style={{ background: hexToRgba("#9333ea", 0.018) }}/>
        <div className="absolute bottom-[5%] left-[30%] w-[450px] h-[450px] rounded-full blur-[150px]" style={{ background: hexToRgba("#be185d", 0.018) }}/>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        {/* Header */}
        <div className="mb-14 text-center">
          <div className="flex items-center justify-center gap-2.5 mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"/>
            <span className="font-mono text-xs text-slate-600 tracking-widest uppercase">03 — Projects Portfolio</span>
          </div>
          <h2 className="font-black tracking-tight leading-none text-slate-900 text-4xl sm:text-5xl xl:text-6xl">
            Featured{" "}
            <span className="bg-gradient-to-r from-[#007c91] via-[#9333ea] to-[#c2410c] bg-clip-text text-transparent">
              Projects.
            </span>
          </h2>
          <p className="text-slate-600 text-sm mt-4 font-mono tracking-wide">
            {PROJECTS.length} projects · Hover to explore
          </p>
        </div>

        {/* Grid + wires */}
        <div ref={gridRef} className="relative">
          <Connections rects={rects} colors={colors} cols={COLS} />

          <div
            className="grid gap-5"
            style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)`, gridAutoRows: "320px" }}
          >
            {PROJECTS.map((prj, i) => (
              <Card
                key={prj.id}
                project={prj}
                color={colors[i]}
                ref={el => { cardRefs.current[i] = el; }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
