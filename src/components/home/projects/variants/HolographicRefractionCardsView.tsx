"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Smartphone, Database, Zap, Layers, Github, ExternalLink, X, Search, Filter } from "lucide-react";

// Inline SVGs for authentic tech logos matching the image
const SVG_ICONS = {
  pytorch: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#EE4C2C]">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5h-2v-2h2v2zm0-4h-2v-5h2v5z"/>
    </svg>
  ),
  python: (
    <svg viewBox="0 0 24 24" className="w-4 h-4">
      <path fill="#3776AB" d="M11.9 2c-2.7 0-4.9.2-4.9 2.5v1.6h5v.7h-7c-2.3 0-2.5 2.1-2.5 4.8v3.2c0 2.7.2 4.9 2.5 4.9h1.6v-2.3c0-2 1.6-3.7 3.6-3.7h5c2 0 3.7-1.6 3.7-3.7V6.9c0-2.7-.2-4.9-2.5-4.9H11.9z"/>
      <path fill="#FFD343" d="M12.1 22c2.7 0 4.9-.2 4.9-2.5v-1.6h-5v-.7h7c2.3 0 2.5-2.1 2.5-4.8v-3.2c0-2.7-.2-4.9-2.5-4.9h-1.6v2.3c0 2-1.6 3.7-3.6 3.7h-5c-2 0-3.7 1.6-3.7 3.7v3.2c0 2.7.2 4.9 2.5 4.9h4.5z"/>
    </svg>
  ),
  react: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-[#61DAFB] stroke-2">
      <ellipse rx="10" ry="4.5" transform="rotate(0)"/>
      <ellipse rx="10" ry="4.5" transform="rotate(60)"/>
      <ellipse rx="10" ry="4.5" transform="rotate(120)"/>
      <circle cx="0" cy="0" r="2" className="fill-[#61DAFB]"/>
    </svg>
  ),
  threejs: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-white stroke-2">
      <polygon points="12,2 22,8 22,16 12,22 2,16 2,8"/>
      <line x1="12" y1="2" x2="12" y2="22"/>
      <line x1="2" y1="8" x2="22" y2="8"/>
      <line x1="2" y1="16" x2="22" y2="16"/>
    </svg>
  ),
  js: (
    <div className="bg-[#F7DF1E] text-black text-[9px] font-black w-4 h-4 flex items-center justify-center rounded-sm leading-none">
      JS
    </div>
  ),
  figma: (
    <svg viewBox="0 0 24 24" className="w-4 h-4">
      <path fill="#F24E1E" d="M12 2a3 3 0 0 0-3 3v2h3V2z"/>
      <path fill="#A259FF" d="M9 7a3 3 0 0 0-3 3 3 3 0 0 0 3 3h3V7H9z"/>
      <path fill="#1ABC9C" d="M12 12h3a3 3 0 0 0-3-3v3z"/>
      <path fill="#0ACF83" d="M9 12a3 3 0 0 0-3 3 3 3 0 0 0 3 3h3v-6H9z"/>
      <path fill="#18A0FB" d="M15 15a3 3 0 0 0-3 3v3a3 3 0 0 0 3-3v-3z"/>
    </svg>
  ),
  css: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#1572B6]">
      <polygon points="2,2 22,2 20.2,20 12,22 3.8,20"/>
      <polygon fill="#33A9FF" points="12,3.8 12,20.2 18.5,18.4 20,3.8"/>
      <path fill="white" d="M12,9 L15.8,9 L15.5,12 L12,12 L12,14.5 L15.2,14.5 L14.9,17.2 L12,18 L12,18 L9.1,17.2 L8.9,14.5 L11.4,14.5 L11.4,12 L8.6,12 L8.2,7 L12,7"/>
    </svg>
  ),
  solidity: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">
      <polygon points="12,2 18.5,8.5 12,15 5.5,8.5"/>
      <polygon points="12,9 18.5,15.5 12,22 5.5,15.5"/>
    </svg>
  ),
  ethereum: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#C0C0C0]">
      <polygon points="12,2 12,11.5 19,8.5"/>
      <polygon points="12,2 5,8.5 12,11.5"/>
      <polygon points="12,13 12,22 19,15.5"/>
      <polygon points="12,22 5,15.5 12,13"/>
    </svg>
  ),
};

interface CustomProject {
  id: string;
  title: string;
  tags: string[];
  description: string;
  theme: "green" | "pink" | "blue";
  techIcons: (keyof typeof SVG_ICONS)[];
  githubUrl: string;
  demoUrl: string;
}

const CUSTOM_PROJECTS: CustomProject[] = [
  {
    id: "proj-1",
    title: "NEURAL NET VISUALIZER",
    tags: ["ML/AI", "Python", "PyTorch", "React"],
    description: "Neural net visualization serious function and art, and internet in rural areas.",
    theme: "green",
    techIcons: ["pytorch", "python", "react"],
    githubUrl: "https://github.com",
    demoUrl: "https://demo.com",
  },
  {
    id: "proj-2",
    title: "AETHOS UI FRAMEWORK",
    tags: ["WebXR", "Three.js", "JS"],
    description: "Design are a great interface with rather attention to details and movements.",
    theme: "pink",
    techIcons: ["threejs", "js", "react"],
    githubUrl: "https://github.com",
    demoUrl: "https://demo.com",
  },
  {
    id: "proj-3",
    title: "CHRONOS UI",
    tags: ["Design System", "CSS", "Vite", "Figma"],
    description: "Design System has main Vite and Vite systems, autonomous communications.",
    theme: "blue",
    techIcons: ["figma", "react", "css"],
    githubUrl: "https://github.com",
    demoUrl: "https://demo.com",
  },
  {
    id: "proj-4",
    title: "QUANTUM",
    tags: ["Blockchain", "Solidity", "Web3"],
    description: "Blockchain, solidity and allocators blockchain ledger.",
    theme: "green",
    techIcons: ["ethereum", "solidity", "react"],
    githubUrl: "https://github.com",
    demoUrl: "https://demo.com",
  },
  {
    id: "proj-5",
    title: "CHRONOS UI FRAMEWORK",
    tags: ["Design System", "Three.js", "JS"],
    description: "Design System generator and options optimizer with Three.js.",
    theme: "pink",
    techIcons: ["threejs", "js", "react"],
    githubUrl: "https://github.com",
    demoUrl: "https://demo.com",
  },
  {
    id: "proj-6",
    title: "AETHER WEB AR",
    tags: ["WebGL", "React", "WebXR"],
    description: "Reather web AR and developers showcase manifests, and as second-generation.",
    theme: "blue",
    techIcons: ["figma", "react", "css"],
    githubUrl: "https://github.com",
    demoUrl: "https://demo.com",
  },
];

export default function HolographicRefractionCardsView({
  layout,
  setLayout
}: {
  layout: "holographic" | "split" | "3d";
  setLayout: (layout: "holographic" | "split" | "3d") => void;
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="projects" className="relative bg-white text-slate-900 py-24 sm:py-32 overflow-hidden select-none min-h-screen">
      
      {/* Cyber Grid Lines Background mimicking the reference image */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-20">
        {/* Horizontal Laser Lines */}
        <div className="absolute top-[20%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00ff88]/30 to-transparent" />
        <div className="absolute top-[45%] left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-[#ff0066]/20 to-transparent" />
        <div className="absolute top-[75%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00ccff]/30 to-transparent" />
        {/* Glowing Matrix Grid dots */}
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "32px 32px"
        }} />
      </div>

      {/* Dynamic blurred ambient lights */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] rounded-full bg-[#00ff88]/[0.015] blur-[150px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-[#ff0066]/[0.015] blur-[150px] animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* ================= HEADER ================= */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-slate-200/80 mb-16">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="h-1.5 w-1.5 rounded-full bg-lime-400 animate-pulse" />
              <span className="font-mono text-xs text-slate-600 tracking-widest uppercase">03 — Immersive Showcase</span>
            </div>
            <h2 className="font-black tracking-tight leading-none text-slate-900 text-4xl sm:text-5xl">
              Immersive <span className="bg-gradient-to-r from-emerald-400 via-pink-400 to-sky-400 bg-clip-text text-transparent">Grid.</span>
            </h2>
          </div>

          {/* Switcher to swap layouts */}
          <div className="flex items-center bg-slate-50/80 border border-slate-200 rounded-xl p-0.5 self-start lg:self-auto gap-0.5">
            <button
              onClick={() => setLayout("holographic")}
              className={`px-3 py-1.5 rounded-lg font-mono text-[9px] font-bold transition-all ${
                layout === "holographic" ? "bg-white text-black shadow-md" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Hologram
            </button>
            <button
              onClick={() => setLayout("split")}
              className={`px-3 py-1.5 rounded-lg font-mono text-[9px] font-bold transition-all ${
                layout === "split" ? "bg-white text-black shadow-md" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Split
            </button>
            <button
              onClick={() => setLayout("3d")}
              className={`px-3 py-1.5 rounded-lg font-mono text-[9px] font-bold transition-all ${
                layout === "3d" ? "bg-white text-black shadow-md" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              3D Stack
            </button>
          </div>
        </div>

        {/* ================= TILTED 3D GRID PERSPECTIVE CONTAINER ================= */}
        <div className="w-full flex items-center justify-center pb-24 overflow-visible">
          <div className="w-full max-w-5xl" style={{ perspective: "1500px" }}>
            <div 
              style={{
                transform: "rotateX(12deg) rotateY(-8deg) rotateZ(3deg)",
                transformStyle: "preserve-3d"
              }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 items-start"
            >
              {CUSTOM_PROJECTS.map((project, idx) => (
                <ImageReplicationCard
                  key={project.id}
                  project={project}
                  index={idx}
                  isHovered={hoveredId === project.id}
                  onHoverChange={(h) => setHoveredId(h ? project.id : null)}
                />
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

// ================= Card Replication Component =================
function ImageReplicationCard({
  project, index, isHovered, onHoverChange
}: {
  project: CustomProject;
  index: number;
  isHovered: boolean;
  onHoverChange: (hovered: boolean) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  // Border theme colors mapping exactly to the reference image colors
  const themeStyles = {
    green: {
      shadow: "shadow-[0_0_40px_rgba(0,255,136,0.15)]",
      borderGlow: "rgba(0, 255, 136, 0.45)",
      glowClass: "from-[#00ff88]/30 via-transparent to-transparent",
      accentText: "text-[#00ff88]",
      bgGlow: "bg-[#00ff88]/[0.08]"
    },
    pink: {
      shadow: "shadow-[0_0_40px_rgba(255,0,102,0.15)]",
      borderGlow: "rgba(255, 0, 102, 0.45)",
      glowClass: "from-[#ff0066]/30 via-transparent to-transparent",
      accentText: "text-[#ff0066]",
      bgGlow: "bg-[#ff0066]/[0.08]"
    },
    blue: {
      shadow: "shadow-[0_0_40px_rgba(0,204,255,0.15)]",
      borderGlow: "rgba(0, 204, 255, 0.45)",
      glowClass: "from-[#00ccff]/30 via-transparent to-transparent",
      accentText: "text-[#00ccff]",
      bgGlow: "bg-[#00ccff]/[0.08]"
    }
  }[project.theme];

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => {
        onHoverChange(false);
        setMousePos({ x: 50, y: 50 });
      }}
      style={{
        transformStyle: "preserve-3d",
        transform: isHovered 
          ? "translateZ(30px) scale(1.04) rotateX(-2deg) rotateY(2deg)" 
          : "translateZ(0px) scale(1) rotateX(0deg) rotateY(0deg)",
        transition: "transform 0.3s cubic-bezier(0.25, 1, 0.5, 1)",
      }}
      className={`relative w-full aspect-[1.1] rounded-[2rem] bg-slate-200/[0.02] backdrop-blur-2xl border border-slate-300/[0.08] p-6 flex flex-col justify-between overflow-hidden shadow-2xl transition-all duration-300 ${isHovered ? themeStyles.shadow : ""}`}
    >
      
      {/* Corner Refraction Glows reflecting off card edges (exact replicate of image overlay) */}
      <div 
        className={`absolute top-0 left-0 w-24 h-24 bg-gradient-to-br ${themeStyles.glowClass} rounded-full blur-xl pointer-events-none transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-70"}`} 
      />
      <div 
        className={`absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl ${themeStyles.glowClass} rounded-full blur-xl pointer-events-none transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-70"}`} 
      />

      {/* Holographic shifting rainbow reflection sheen (Color-Dodge layer) */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 mix-blend-color-dodge z-10"
        style={{
          background: `
            radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(255, 255, 255, 0.16) 0%, transparent 60%),
            linear-gradient(135deg, rgba(255, 0, 128, 0.05) ${mousePos.x}%, rgba(0, 255, 255, 0.05) ${mousePos.y}%, rgba(255, 255, 0, 0.05))
          `,
          opacity: isHovered ? 1 : 0.4,
        }}
      />

      {/* Card Header Title */}
      <div className="space-y-3">
        <h3 className={`text-2xl font-black tracking-wide leading-tight ${themeStyles.accentText} uppercase`}>
          {project.title}
        </h3>

        {/* Small Capsule Tags */}
        <div className="flex flex-wrap gap-1.5 select-none">
          {project.tags.map(tag => (
            <span 
              key={tag} 
              className="px-2.5 py-0.5 rounded-full border border-slate-300/[0.08] bg-slate-200/[0.04] text-[9px] font-mono text-slate-700 tracking-wide font-bold"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Description text matches design layout */}
      <p className="text-slate-700 text-xs sm:text-[13px] leading-relaxed font-sans mt-2 pr-4 font-medium">
        {project.description}
      </p>

      {/* Bottom Technical Icons Row (rounded black boxes matching the image logo strip) */}
      <div className="flex items-center gap-2 pt-4 border-t border-slate-300/[0.04] select-none">
        {project.techIcons.map((iconKey, idx) => (
          <div 
            key={idx} 
            className="w-7 h-7 rounded-lg bg-slate-200/70 border border-slate-300/[0.06] flex items-center justify-center shadow-inner hover:scale-110 transition-transform duration-200"
          >
            {SVG_ICONS[iconKey]}
          </div>
        ))}
      </div>

    </div>
  );
}
