"use client";

import ProjectSparkles from "@/components/home/projects/ProjectSparkles";
import React, { useState, useRef, useEffect, useCallback } from "react";

// ─── Theme config ───────────────────────────────────────────────────────────
type Theme = "green" | "pink" | "blue" | "purple";

const T: Record<Theme, {
  border: string; glow: string; bg: string;
  iconBorder: string; iconGlow: string;
  link: string; tag: string; wire: string;
  shadow: string; hoverShadow: string;
}> = {
  green: {
    border:      "#00e676",
    glow:        "rgba(0,230,118,0.35)",
    bg:          "rgba(0,230,118,0.055)",
    iconBorder:  "rgba(0,230,118,0.55)",
    iconGlow:    "rgba(0,230,118,0.20)",
    link:        "#00e676",
    tag:         "border-[#00e676]/30 bg-[#00e676]/10 text-[#00e676]/90",
    wire:        "#00e676",
    shadow:      "0 0 0 1px rgba(0,230,118,0.25), 0 0 40px rgba(0,230,118,0.12)",
    hoverShadow: "0 0 0 1.5px rgba(0,230,118,0.60), 0 0 60px rgba(0,230,118,0.30)",
  },
  pink: {
    border:      "#e040fb",
    glow:        "rgba(224,64,251,0.35)",
    bg:          "rgba(224,64,251,0.055)",
    iconBorder:  "rgba(224,64,251,0.55)",
    iconGlow:    "rgba(224,64,251,0.20)",
    link:        "#e040fb",
    tag:         "border-[#e040fb]/30 bg-[#e040fb]/10 text-[#e040fb]/90",
    wire:        "#e040fb",
    shadow:      "0 0 0 1px rgba(224,64,251,0.25), 0 0 40px rgba(224,64,251,0.12)",
    hoverShadow: "0 0 0 1.5px rgba(224,64,251,0.60), 0 0 60px rgba(224,64,251,0.30)",
  },
  blue: {
    border:      "#40c4ff",
    glow:        "rgba(64,196,255,0.35)",
    bg:          "rgba(64,196,255,0.055)",
    iconBorder:  "rgba(64,196,255,0.55)",
    iconGlow:    "rgba(64,196,255,0.20)",
    link:        "#40c4ff",
    tag:         "border-[#40c4ff]/30 bg-[#40c4ff]/10 text-[#40c4ff]/90",
    wire:        "#40c4ff",
    shadow:      "0 0 0 1px rgba(64,196,255,0.25), 0 0 40px rgba(64,196,255,0.12)",
    hoverShadow: "0 0 0 1.5px rgba(64,196,255,0.60), 0 0 60px rgba(64,196,255,0.30)",
  },
  purple: {
    border:      "#7c4dff",
    glow:        "rgba(124,77,255,0.35)",
    bg:          "rgba(124,77,255,0.055)",
    iconBorder:  "rgba(124,77,255,0.55)",
    iconGlow:    "rgba(124,77,255,0.20)",
    link:        "#b388ff",
    tag:         "border-[#7c4dff]/30 bg-[#7c4dff]/10 text-[#b388ff]/90",
    wire:        "#7c4dff",
    shadow:      "0 0 0 1px rgba(124,77,255,0.25), 0 0 40px rgba(124,77,255,0.12)",
    hoverShadow: "0 0 0 1.5px rgba(124,77,255,0.60), 0 0 60px rgba(124,77,255,0.30)",
  },
};

// ─── SVG Icons ──────────────────────────────────────────────────────────────
function IconNetwork({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 56 56" fill="none" className="w-full h-full">
      {/* nodes */}
      {[[28,10],[10,38],[46,38],[28,50],[14,22],[42,22]].map(([cx,cy],i)=>(
        <circle key={i} cx={cx} cy={cy} r="4" fill={color} opacity="0.9"/>
      ))}
      {/* edges */}
      {[
        [28,10,10,38],[28,10,46,38],[28,10,14,22],[28,10,42,22],
        [10,38,14,22],[46,38,42,22],[10,38,28,50],[46,38,28,50],
        [14,22,42,22],[14,22,28,50],[42,22,28,50],
      ].map(([x1,y1,x2,y2],i)=>(
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="1.2" opacity="0.45"/>
      ))}
      <circle cx="28" cy="28" r="3" fill={color} opacity="0.6"/>
    </svg>
  );
}

function IconCube({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 56 56" fill="none" className="w-full h-full">
      <polygon points="28,6 50,18 50,38 28,50 6,38 6,18" stroke={color} strokeWidth="1.8" opacity="0.7"/>
      <polygon points="28,6 28,28 50,18" stroke={color} strokeWidth="1.2" fill="none" opacity="0.5"/>
      <polygon points="28,6 28,28 6,18" stroke={color} strokeWidth="1.2" fill="none" opacity="0.5"/>
      <line x1="28" y1="28" x2="28" y2="50" stroke={color} strokeWidth="1.2" opacity="0.5"/>
      <line x1="28" y1="28" x2="50" y2="38" stroke={color} strokeWidth="1.2" opacity="0.5"/>
      <line x1="28" y1="28" x2="6" y2="38" stroke={color} strokeWidth="1.2" opacity="0.5"/>
    </svg>
  );
}

function IconClock({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 56 56" fill="none" className="w-full h-full">
      <circle cx="28" cy="28" r="22" stroke={color} strokeWidth="2" opacity="0.8"/>
      <circle cx="28" cy="28" r="2.5" fill={color}/>
      {/* hour hand */}
      <line x1="28" y1="28" x2="28" y2="12" stroke={color} strokeWidth="2.5" strokeLinecap="round"/>
      {/* minute hand */}
      <line x1="28" y1="28" x2="40" y2="34" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      {/* tick marks */}
      {[0,30,60,90,120,150,180,210,240,270,300,330].map((deg,i)=>{
        const r=Math.PI*deg/180;
        const x1=28+18*Math.sin(r); const y1=28-18*Math.cos(r);
        const x2=28+22*Math.sin(r); const y2=28-22*Math.cos(r);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={i%3===0?1.8:0.8} opacity="0.5"/>;
      })}
    </svg>
  );
}

function IconAtom({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 56 56" fill="none" className="w-full h-full">
      <ellipse cx="28" cy="28" rx="22" ry="9" stroke={color} strokeWidth="1.8" opacity="0.7"/>
      <ellipse cx="28" cy="28" rx="22" ry="9" stroke={color} strokeWidth="1.8" opacity="0.7" transform="rotate(60 28 28)"/>
      <ellipse cx="28" cy="28" rx="22" ry="9" stroke={color} strokeWidth="1.8" opacity="0.7" transform="rotate(120 28 28)"/>
      <circle cx="28" cy="28" r="4.5" fill={color} opacity="0.9"/>
    </svg>
  );
}

function IconChain({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 56 56" fill="none" className="w-full h-full">
      {/* Left link */}
      <rect x="6" y="18" width="22" height="14" rx="7" stroke={color} strokeWidth="3" opacity="0.8"/>
      {/* Right link (overlapping) */}
      <rect x="28" y="24" width="22" height="14" rx="7" stroke={color} strokeWidth="3" opacity="0.8"/>
      {/* overlap fill to create chain illusion */}
      <rect x="28" y="18" width="5" height="14" fill="#060a14"/>
      <rect x="23" y="24" width="5" height="14" fill="#060a14"/>
    </svg>
  );
}

function IconCubes({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 56 56" fill="none" className="w-full h-full">
      {/* Back cube */}
      <polygon points="28,6 44,14 44,30 28,38 12,30 12,14" stroke={color} strokeWidth="1.4" opacity="0.4"/>
      {/* Front cube */}
      <polygon points="28,18 44,26 44,42 28,50 12,42 12,26" stroke={color} strokeWidth="1.8" opacity="0.8"/>
      <line x1="28" y1="18" x2="28" y2="34" stroke={color} strokeWidth="1.4" opacity="0.6"/>
      <line x1="28" y1="34" x2="44" y2="42" stroke={color} strokeWidth="1.4" opacity="0.6"/>
      <line x1="28" y1="34" x2="12" y2="42" stroke={color} strokeWidth="1.4" opacity="0.6"/>
    </svg>
  );
}

function IconCloud({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 56 56" fill="none" className="w-full h-full">
      <path d="M14 34 a10 10 0 0 1 2-20 a8 8 0 0 1 16 0 a8 8 0 0 1 10 8 a8 8 0 0 1-8 12 H14z"
        stroke={color} strokeWidth="2" opacity="0.8"/>
      {/* Upload arrow */}
      <line x1="28" y1="46" x2="28" y2="28" stroke={color} strokeWidth="2.5" strokeLinecap="round"/>
      <polyline points="21,35 28,27 35,35" stroke={color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" fill="none"/>
    </svg>
  );
}

function IconInfinity({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 56 56" fill="none" className="w-full h-full">
      <path
        d="M14,28 C14,20 20,14 28,14 C36,14 42,22 42,28 C42,34 36,42 28,42 C20,42 14,36 14,28 Z"
        stroke={color} strokeWidth="3" opacity="0.0"
      />
      {/* Infinity ∞ */}
      <path
        d="M12,28 C12,22 17,18 22,18 C27,18 30,22 34,28 C38,34 41,38 46,28 C41,18 38,18 34,28 C30,34 27,38 22,38 C17,38 12,34 12,28 Z"
        stroke={color} strokeWidth="2.8" strokeLinecap="round" opacity="0.85"
      />
    </svg>
  );
}

function IconRobot({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 56 56" fill="none" className="w-full h-full">
      {/* Head */}
      <rect x="12" y="16" width="32" height="26" rx="5" stroke={color} strokeWidth="2" opacity="0.8"/>
      {/* Eyes */}
      <circle cx="21" cy="28" r="3.5" stroke={color} strokeWidth="1.8" opacity="0.9"/>
      <circle cx="35" cy="28" r="3.5" stroke={color} strokeWidth="1.8" opacity="0.9"/>
      <circle cx="21" cy="28" r="1.5" fill={color} opacity="0.9"/>
      <circle cx="35" cy="28" r="1.5" fill={color} opacity="0.9"/>
      {/* Mouth */}
      <path d="M20 36 Q28 40 36 36" stroke={color} strokeWidth="1.8" strokeLinecap="round" opacity="0.7"/>
      {/* Antenna */}
      <line x1="28" y1="16" x2="28" y2="8" stroke={color} strokeWidth="2" opacity="0.7"/>
      <circle cx="28" cy="7" r="2.5" fill={color} opacity="0.9"/>
      {/* Ears */}
      <rect x="8" y="24" width="4" height="8" rx="2" stroke={color} strokeWidth="1.5" opacity="0.6"/>
      <rect x="44" y="24" width="4" height="8" rx="2" stroke={color} strokeWidth="1.5" opacity="0.6"/>
    </svg>
  );
}

// ─── Project Data ───────────────────────────────────────────────────────────
interface Project {
  id: string;
  theme: Theme;
  Icon: React.FC<{ color: string }>;
  title: string;
  desc: string;
  tags: string[];
}

const PROJECTS: Project[] = [
  {
    id: "p1", theme: "green",  Icon: IconNetwork,
    title: "Neural Net Visualizer",
    desc: "Visualize, train and analyze neural networks in real-time with interactive graphs.",
    tags: ["Python", "PyTorch", "React", "ML"],
  },
  {
    id: "p2", theme: "pink",   Icon: IconCube,
    title: "Aethos UI Framework",
    desc: "Next-gen UI framework for immersive web experiences with 3D & XR.",
    tags: ["WebXR", "Three.js", "TypeScript", "JS"],
  },
  {
    id: "p3", theme: "blue",   Icon: IconClock,
    title: "Chronos Dashboard",
    desc: "Real-time analytics and monitoring dashboard for modern applications.",
    tags: ["Next.js", "Tailwind", "Chart.js", "TS"],
  },
  {
    id: "p4", theme: "purple", Icon: IconAtom,
    title: "Chronos UI Design System",
    desc: "Beautifully crafted design system and component library for modern web apps.",
    tags: ["Figma", "CSS", "Vite", "TypeScript"],
  },
  {
    id: "p5", theme: "green",  Icon: IconChain,
    title: "Quantum Blockchain Suite",
    desc: "Build, deploy and scale Web3 applications with ease and security.",
    tags: ["Solidity", "Web3.js", "Hardhat", "JS"],
  },
  {
    id: "p6", theme: "pink",   Icon: IconCubes,
    title: "Aether Web AR",
    desc: "Create immersive Augmented Reality experiences that run directly in the browser.",
    tags: ["React", "AR.js", "Three.js", "WebXR"],
  },
  {
    id: "p7", theme: "blue",   Icon: IconCloud,
    title: "Loom Deploy",
    desc: "Instantly deploy fullstack applications to the cloud with one command.",
    tags: ["Docker", "AWS", "CI/CD", "Nginx"],
  },
  {
    id: "p8", theme: "pink",   Icon: IconInfinity,
    title: "DevFlow Automation",
    desc: "Automate your development workflow like never before. CI/CD, testing and more.",
    tags: ["GitHub Actions", "Docker", "CLI", "YAML"],
  },
  {
    id: "p9", theme: "blue",   Icon: IconRobot,
    title: "CodeLoom AI Assistant",
    desc: "Your AI pair programmer. Write, debug and optimize code 10x faster.",
    tags: ["AI", "OpenAI", "VS Code", "Node.js"],
  },
];

// ─── Sparkle background ─────────────────────────────────────────────────────
// ─── Connection lines ───────────────────────────────────────────────────────
interface CRect { x: number; y: number; w: number; h: number }

function Connections({ rects, projects, cols }: { rects: CRect[]; projects: Project[]; cols: number }) {
  if (!rects.length) return null;

  type Wire = { x1: number; y1: number; x2: number; y2: number; color: string; id: string };
  const wires: Wire[] = [];

  rects.forEach((A, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);

    // Horizontal → right neighbour: connect at vertical midpoint of each card's edge
    const ri = i + 1;
    if (col < cols - 1 && ri < rects.length) {
      const B = rects[ri];
      wires.push({
        x1: A.x + A.w, y1: A.y + A.h / 2,
        x2: B.x,       y2: B.y + B.h / 2,
        color: T[projects[i].theme].wire,
        id: `h-${i}`,
      });
    }

    // Vertical ↓ bottom neighbour: connect at horizontal midpoint of each card's edge
    const bi = i + cols;
    if (row < Math.ceil(rects.length / cols) - 1 && bi < rects.length) {
      const B = rects[bi];
      wires.push({
        x1: A.x + A.w / 2, y1: A.y + A.h,
        x2: B.x + B.w / 2, y2: B.y,
        color: T[projects[i].theme].wire,
        id: `v-${i}`,
      });
    }
  });

  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }} xmlns="http://www.w3.org/2000/svg">
      <defs>
        {(["green","pink","blue","purple"] as const).map(k => (
          <filter key={k} id={`gf-${k}`} x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="4" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        ))}
      </defs>

      {wires.map((w, idx) => {
        const themeKey = (Object.keys(T) as Theme[]).find(k => T[k].wire === w.color) || "blue";
        const fx = `gf-${themeKey}`;
        const pid = `wp-${w.id}`;
        const spd = 1.5 + (idx % 5) * 0.4;
        const del = ((idx * 0.3) % 2).toFixed(2);

        return (
          <g key={w.id}>
            {/* Glow halo */}
            <line x1={w.x1} y1={w.y1} x2={w.x2} y2={w.y2}
              stroke={w.color} strokeWidth="3" opacity="0.22" filter={`url(#${fx})`}/>
            {/* Core wire */}
            <line x1={w.x1} y1={w.y1} x2={w.x2} y2={w.y2}
              stroke={w.color} strokeWidth="1.2" opacity="0.55" strokeDasharray="5 5"/>

            {/* Travelling dot */}
            <path id={pid} d={`M${w.x1} ${w.y1} L${w.x2} ${w.y2}`} fill="none" stroke="none"/>
            <circle r="3" fill={w.color} opacity="0.95" filter={`url(#${fx})`}>
              <animateMotion dur={`${spd}s`} repeatCount="indefinite" begin={`${del}s`}>
                <mpath href={`#${pid}`}/>
              </animateMotion>
            </circle>

            {/* Node at A (right/bottom edge center of card) */}
            <circle cx={w.x1} cy={w.y1} r="6" fill={w.color} opacity="0.15" filter={`url(#${fx})`}/>
            <circle cx={w.x1} cy={w.y1} r="3.5" fill={w.color} opacity="0.85"/>
            <circle cx={w.x1} cy={w.y1} r="1.5" fill="white" opacity="0.9"/>

            {/* Node at B (left/top edge center of card) */}
            <circle cx={w.x2} cy={w.y2} r="6" fill={w.color} opacity="0.15" filter={`url(#${fx})`}/>
            <circle cx={w.x2} cy={w.y2} r="3.5" fill={w.color} opacity="0.85"/>
            <circle cx={w.x2} cy={w.y2} r="1.5" fill="white" opacity="0.9"/>
          </g>
        );
      })}
    </svg>
  );
}

// ─── Card ───────────────────────────────────────────────────────────────────
const Card = React.forwardRef<HTMLDivElement, { project: Project }>(({ project }, ref) => {
  const [hovered, setHovered] = useState(false);
  const localRef = useRef<HTMLDivElement>(null);
  const theme = T[project.theme];

  const setRefs = useCallback((node: HTMLDivElement | null) => {
    (localRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
  }, [ref]);

  return (
    <div
      ref={setRefs}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered
          ? `linear-gradient(135deg, ${theme.bg} 0%, rgba(6,10,20,0.92) 100%)`
          : "rgba(6, 10, 20, 0.85)",
        border: `1.5px solid ${hovered ? theme.border : "rgba(255,255,255,0.08)"}`,
        boxShadow: hovered ? theme.hoverShadow : theme.shadow,
        transform: hovered ? "translateY(-4px) scale(1.015)" : "translateY(0px) scale(1)",
        transition: [
          "transform 0.35s cubic-bezier(0.34,1.56,0.64,1)",
          "box-shadow 0.30s cubic-bezier(0.22,1,0.36,1)",
          "border-color 0.25s ease",
          "background 0.30s ease",
        ].join(", "),
        zIndex: hovered ? 10 : 2,
        position: "relative",
      }}
      className="rounded-2xl overflow-hidden flex flex-row gap-0 cursor-pointer select-none h-full"
    >
      {/* ── Left: Icon box ── */}
      <div
        className="flex-shrink-0 flex items-center justify-center p-4"
        style={{ width: "100px", minWidth: "100px" }}
      >
        <div
          className="rounded-2xl flex items-center justify-center"
          style={{
            width: "72px",
            height: "72px",
            background: `rgba(6,10,20,0.90)`,
            border: `1.5px solid ${hovered ? theme.iconBorder : "rgba(255,255,255,0.08)"}`,
            boxShadow: hovered ? `0 0 24px ${theme.glow}, inset 0 0 16px ${theme.iconGlow}` : "none",
            transition: "box-shadow 0.30s ease, border-color 0.25s ease",
            padding: "14px",
          }}
        >
          <project.Icon color={theme.border} />
        </div>
      </div>

      {/* ── Right: Content ── */}
      <div className="flex flex-col justify-between py-5 pr-5 flex-1 min-w-0">
        {/* Title */}
        <div>
          <h3
            className="font-bold text-base leading-snug text-slate-900 mb-2"
            style={{
              textShadow: hovered ? `0 0 20px ${theme.glow}` : "none",
              transition: "text-shadow 0.3s ease",
            }}
          >
            {project.title}
          </h3>
          {/* Description */}
          <p className="text-slate-700 text-[12px] leading-relaxed mb-3">
            {project.desc}
          </p>
          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {project.tags.map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 rounded-md border text-[10px] font-mono tracking-wide"
                style={{
                  borderColor: "rgba(255,255,255,0.12)",
                  background: "rgba(255,255,255,0.04)",
                  color: "rgba(255,255,255,0.60)",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Learn more */}
        <div
          className="flex items-center gap-1.5 text-[12px] font-semibold"
          style={{
            color: theme.link,
            opacity: hovered ? 1 : 0.7,
            transition: "opacity 0.25s ease",
          }}
        >
          Learn more
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </div>
  );
});
Card.displayName = "Card";

// ─── Main ───────────────────────────────────────────────────────────────────
const COLS = 3;

export default function HolographicGridImageReplica() {
  const gridRef  = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [rects, setRects] = useState<CRect[]>([]);

  const measure = useCallback(() => {
    const parent = gridRef.current;
    if (!parent) return;
    const pb = parent.getBoundingClientRect();
    setRects(
      cardRefs.current.map((el) => {
        if (!el) return { x: 0, y: 0, w: 0, h: 0 };
        const r = el.getBoundingClientRect();
        return { x: r.left - pb.left, y: r.top - pb.top, w: r.width, h: r.height };
      })
    );
  }, []);

  useEffect(() => {
    const t = setTimeout(measure, 80);
    const ro = new ResizeObserver(measure);
    if (gridRef.current) ro.observe(gridRef.current);
    window.addEventListener("resize", measure);
    return () => { clearTimeout(t); ro.disconnect(); window.removeEventListener("resize", measure); };
  }, [measure]);

  return (
    <div
      className="relative w-full min-h-screen overflow-hidden flex items-center justify-center"
      style={{ background: "linear-gradient(160deg, #06080f 0%, #080b16 50%, #050810 100%)" }}
    >
      {/* Sparkles */}
      <div className="absolute inset-0 z-0"><ProjectSparkles maxOpacity={0.7} /></div>

      {/* Soft radial glow blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[10%] left-[15%] w-[450px] h-[450px] rounded-full bg-green-500/[0.025] blur-[140px]"/>
        <div className="absolute top-[10%] right-[15%] w-[400px] h-[400px] rounded-full bg-blue-500/[0.025] blur-[140px]"/>
        <div className="absolute bottom-[10%] left-[30%] w-[400px] h-[400px] rounded-full bg-purple-500/[0.025] blur-[140px]"/>
      </div>

      {/* Grid + Connections */}
      <div className="relative z-10 w-full max-w-6xl px-6 py-14">
        <div ref={gridRef} className="relative">

          {/* Connection wires (behind cards) */}
          <Connections rects={rects} projects={PROJECTS} cols={COLS} />

          {/* Cards grid */}
          <div
            className="grid gap-5"
            style={{
              gridTemplateColumns: `repeat(${COLS}, 1fr)`,
              gridAutoRows: "1fr",
            }}
          >
            {PROJECTS.map((prj, i) => (
              <Card
                key={prj.id}
                project={prj}
                ref={(el) => { cardRefs.current[i] = el; }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
