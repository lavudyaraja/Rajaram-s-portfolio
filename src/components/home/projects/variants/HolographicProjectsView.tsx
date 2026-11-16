"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github, ExternalLink, Star, Search,
  Globe, Smartphone, Database, Zap, X,
  CheckCircle, Filter, ArrowUpRight, Award, Layers, Eye
} from "lucide-react";
import { Project } from "@/types/project";
import { PROJECTS } from "@/data/projects";
import { getRealIconUrl } from "@/utils/realTechIcons";

const STATUS_STYLE: Record<string, string> = {
  completed:    "bg-emerald-500/10 text-emerald-700 border-emerald-500/20",
  "in-progress": "bg-sky-500/10 text-sky-700 border-sky-500/20",
  planned:      "bg-slate-200 text-slate-700 border-slate-300",
};

const CATEGORIES = [
  { id: "all",       label: "All Works",  icon: Layers },
  { id: "web",       label: "Web Apps",   icon: Globe },
  { id: "mobile",    label: "Mobile",     icon: Smartphone },
  { id: "ai",        label: "AI / ML",    icon: Zap },
  { id: "fullstack", label: "Full-Stack", icon: Database },
];

const getProjectThemeColors = (project: Project) => {
  const tagsStr = project.tags.join(" ").toLowerCase();
  const titleStr = project.title.toLowerCase();
  if (titleStr.includes("tomatoguard") || tagsStr.includes("pathology") || tagsStr.includes("vision transformers")) {
    return {
      glow: "from-rose-500/25 via-pink-500/10 to-transparent",
      border: "hover:border-rose-550/40",
      accent: "text-rose-700 border-rose-500/30 bg-rose-500/10",
      sheen: "rgba(244, 63, 94, 0.15)",
      dot: "bg-rose-500",
    };
  }
  if (tagsStr.includes("ai") || tagsStr.includes("groq") || tagsStr.includes("ocr")) {
    return {
      glow: "from-violet-500/25 via-purple-500/10 to-transparent",
      border: "hover:border-violet-550/40",
      accent: "text-violet-700 border-violet-500/30 bg-violet-500/10",
      sheen: "rgba(139, 92, 246, 0.15)",
      dot: "bg-violet-500",
    };
  }
  if (tagsStr.includes("fastapi") || tagsStr.includes("python") || tagsStr.includes("streamlit") || tagsStr.includes("scikit-learn")) {
    return {
      glow: "from-amber-500/25 via-orange-500/10 to-transparent",
      border: "hover:border-amber-550/40",
      accent: "text-amber-700 border-amber-500/30 bg-amber-500/10",
      sheen: "rgba(245, 158, 11, 0.15)",
      dot: "bg-amber-500",
    };
  }
  if (tagsStr.includes("lms") || tagsStr.includes("education") || tagsStr.includes("nextauth") || tagsStr.includes("mongodb")) {
    return {
      glow: "from-sky-500/25 via-blue-500/10 to-transparent",
      border: "hover:border-sky-550/40",
      accent: "text-sky-700 border-sky-500/30 bg-sky-500/10",
      sheen: "rgba(14, 165, 233, 0.15)",
      dot: "bg-sky-500",
    };
  }
  return {
    glow: "from-lime-500/25 via-emerald-500/10 to-transparent",
    border: "hover:border-lime-550/40",
    accent: "text-lime-700 border-lime-500/30 bg-lime-500/10",
    sheen: "rgba(132, 204, 22, 0.15)",
    dot: "bg-lime-400",
  };
};

export default function HolographicProjectsView({
  layout,
  setLayout
}: {
  layout: "holographic" | "split" | "3d";
  setLayout: (layout: "holographic" | "split" | "3d") => void;
}) {
  const [category, setCategory] = useState<"all" | Project["category"]>("all");
  const [search, setSearch] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered = PROJECTS.filter(p => {
    const catOk = category === "all" || p.category === category;
    const q = search.toLowerCase();
    const srchOk = !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.tags.some(t => t.toLowerCase().includes(q));
    return catOk && srchOk;
  });

  return (
    <section id="projects" className="relative bg-[#020306] text-slate-900 py-24 sm:py-32 overflow-hidden select-none">
      
      {/* Background radial space gradients */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-1/4 -right-40 w-[600px] h-[600px] rounded-full bg-lime-500/[0.015] blur-[160px]" />
        <div className="absolute bottom-1/4 -left-40 w-[600px] h-[600px] rounded-full bg-indigo-500/[0.015] blur-[160px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* ================= HEADER & FILTERS ================= */}
        <div className="space-y-4 mb-16">
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-lime-400 animate-pulse" />
            <span className="font-mono text-xs text-slate-600 tracking-widest uppercase">03 — Projects Portfolio</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200/60">
            <div>
              <h2 className="font-black tracking-tight leading-none text-slate-900 text-4xl sm:text-5xl xl:text-6xl">
                Featured <span className="bg-gradient-to-r from-lime-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">Projects.</span>
              </h2>
            </div>

            {/* Live Search */}
            <div className="relative w-full md:w-72 shrink-0">
              <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search stack, names..."
                className="w-full h-11 pl-11 pr-4 bg-slate-50/60 backdrop-blur-md border border-slate-200/80 hover:border-slate-200 focus:border-lime-500/50 focus:outline-none rounded-2xl font-mono text-xs text-slate-900 placeholder-slate-550 transition-all shadow-inner"
              />
              {search && (
                <button onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-slate-700 hover:text-slate-900 transition-colors">
                  <X size={12} />
                </button>
              )}
            </div>
          </div>

          {/* Category Filters & Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200/40 pb-4">
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-none select-none py-1">
              <Filter size={11} className="text-slate-500 shrink-0 mr-1" />
              {CATEGORIES.map(({ id, label, icon: Ic }) => {
                const active = category === id;
                return (
                  <button
                    key={id}
                    onClick={() => setCategory(id as typeof category)}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl font-mono text-[10px] tracking-wide transition-all duration-300 border shrink-0 ${
                      active
                        ? "bg-lime-400 text-black border-lime-400 shadow-md shadow-lime-400/10 font-bold"
                        : "bg-slate-50/40 border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300"
                    }`}
                  >
                    <Ic size={10} className={active ? "text-black" : "text-slate-600"} />
                    {label}
                  </button>
                );
              })}
            </div>
            
            {/* Interactive Layout Switcher */}
            <div className="flex items-center bg-slate-50/80 border border-slate-200 rounded-xl p-0.5 self-start lg:self-auto gap-0.5 select-none">
              <button
                type="button"
                onClick={() => setLayout("holographic")}
                className={`px-3 py-1 rounded-lg font-mono text-[9px] font-bold transition-all ${
                  layout === "holographic" ? "bg-lime-400 text-black shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Hologram
              </button>
              <button
                type="button"
                onClick={() => setLayout("split")}
                className={`px-3 py-1 rounded-lg font-mono text-[9px] font-bold transition-all ${
                  layout === "split" ? "bg-lime-400 text-black shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Split
              </button>
              <button
                type="button"
                onClick={() => setLayout("3d")}
                className={`px-3 py-1 rounded-lg font-mono text-[9px] font-bold transition-all ${
                  layout === "3d" ? "bg-lime-400 text-black shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                3D Stack
              </button>
            </div>
          </div>
        </div>

        {/* ================= HOLOGRAPHIC CARD GRID ================= */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project, i) => (
              <HolographicCard
                key={project.id}
                project={project}
                index={i}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 gap-3 border border-dashed border-slate-200 rounded-3xl bg-slate-50/10">
            <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center shadow-inner">
              <Search size={18} className="text-slate-500" />
            </div>
            <p className="font-mono text-xs text-slate-600">No projects match your filters</p>
            <button
              onClick={() => { setSearch(""); setCategory("all"); }}
              className="bg-lime-400 hover:bg-lime-300 text-black text-[10px] font-bold px-5 py-2.5 rounded-xl transition-all shadow-md"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* ================= DETAILED SPECIFICATION DRAWER PANEL ================= */}
      <AnimatePresence>
        {selectedProject && (
          <SlideOutPanel
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>

    </section>
  );
}

// ================= Holographic Card Component =================
function HolographicCard({
  project, index, onSelect
}: {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const colors = getProjectThemeColors(project);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !glowRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Normalised coordinate values
    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;

    // 3D Tilt rotation calculations
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    const rotX = -(y - yc) / 12; // tilt depth limit
    const rotY = (x - xc) / 12;

    // Update style variables dynamically
    card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02, 1.02, 1.02)`;
    card.style.setProperty("--mouse-x", `${px}%`);
    card.style.setProperty("--mouse-y", `${py}%`);
    card.style.setProperty("--sheen-opacity", "1");

    // Dynamic glow tracker coordinate transform
    glowRef.current.style.transform = `translate3d(${x - 200}px, ${y - 200}px, 0)`;
  };

  const handleMouseEnter = () => {
    if (glowRef.current) glowRef.current.style.opacity = "1";
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    card.style.setProperty("--sheen-opacity", "0");
    if (glowRef.current) glowRef.current.style.opacity = "0";
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(project)}
      style={{
        transform: "perspective(1000px) rotateX(0deg) rotateY(0deg)",
        transition: "transform 0.15s ease-out, border-color 0.4s",
        willChange: "transform",
      }}
      className={`group relative bg-slate-50/40 backdrop-blur-xl border border-slate-200 ${colors.border} rounded-[2rem] p-5 flex flex-col gap-4 cursor-pointer overflow-hidden shadow-xl select-none`}
    >
      {/* Dynamic tracking backdrop glow */}
      <div
        ref={glowRef}
        className="absolute pointer-events-none opacity-0 transition-opacity duration-300 w-[400px] h-[400px] rounded-full blur-[90px] -z-10"
        style={{
          background: `radial-gradient(circle, ${colors.sheen} 0%, transparent 70%)`,
          top: 0,
          left: 0,
          willChange: "transform",
        }}
      />

      {/* Holographic shifting rainbow reflection sheen */}
      <div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 mix-blend-color-dodge"
        style={{
          background: `
            radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255, 255, 255, 0.18) 0%, transparent 50%),
            linear-gradient(135deg, rgba(255, 0, 128, 0.08) var(--mouse-x, 50%), rgba(0, 255, 255, 0.08) var(--mouse-y, 50%), rgba(255, 255, 0, 0.08))
          `,
          opacity: "var(--sheen-opacity, 0)",
          transition: "opacity 0.3s ease",
        }}
      />

      {/* Featured ribbon tag */}
      {project.featured && (
        <div className="absolute top-4 right-4 z-20 flex items-center gap-1 bg-yellow-500/10 border border-yellow-500/20 backdrop-blur-md px-2.5 py-0.5 rounded-full text-yellow-500 font-mono text-[9px] font-bold uppercase tracking-wider">
          <Star size={9} className="fill-yellow-500" />
          Featured
        </div>
      )}

      {/* Thumbnail Frame */}
      {project.imageUrl && (
        <div className="relative rounded-[1.5rem] overflow-hidden aspect-video border border-slate-200 shrink-0 w-full bg-slate-50 overflow-hidden">
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103 pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          
          <div className="absolute bottom-3 left-3">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full border font-mono text-[8px] uppercase font-bold tracking-wider ${STATUS_STYLE[project.status || "completed"]}`}>
              {(project.status || "completed").replace("-", " ")}
            </span>
          </div>
        </div>
      )}

      {/* Description Info Content */}
      <div className="flex flex-col justify-between flex-grow min-w-0 px-1 pt-1 space-y-4">
        <div className="space-y-2">
          <h3 className="font-black text-slate-900 text-lg tracking-tight leading-tight group-hover:text-lime-700 transition-colors">
            {project.title}
          </h3>
          <p className="text-slate-700 text-xs leading-relaxed line-clamp-3 font-sans">
            {project.description}
          </p>
        </div>

        {/* Technical stack tags */}
        <div className="space-y-4 pt-3 border-t border-slate-200/60 mt-auto z-20">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map(tag => (
              <ProjectTag key={tag} tag={tag} />
            ))}
            {project.tags.length > 3 && (
              <span className="font-mono text-[9px] text-slate-600 bg-slate-100/40 border border-slate-200 px-2 py-0.5 rounded-md">
                +{project.tags.length - 3}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] text-slate-600 font-bold uppercase tracking-wider">{project.date}</span>
            <div className="flex items-center gap-2" onClick={e => e.stopPropagation()}>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200 hover:border-slate-200 flex items-center justify-center text-slate-600 hover:text-slate-900 transition-colors"
              >
                <Github size={12} />
              </a>
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className={`w-8 h-8 rounded-lg bg-lime-400/10 border border-lime-400/20 hover:bg-lime-400 flex items-center justify-center text-lime-700 hover:text-black transition-all`}
              >
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ================= Detailed Info SlideOut Panel =================
function SlideOutPanel({
  project, onClose
}: {
  project: Project;
  onClose: () => void;
}) {
  useEffect(() => {
    // Disable background page scroll when panel is mounted
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const colors = getProjectThemeColors(project);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Background click target overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-slate-200/60 backdrop-blur-md"
      />

      {/* Slide-in panel window */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="relative w-full max-w-xl h-full bg-white/95 border-l border-slate-200 shadow-2xl flex flex-col z-10"
      >
        {/* Dynamic theme accent blur blob in top corner */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-lime-400/[0.03] rounded-full blur-[100px] pointer-events-none" />

        {/* Panel header */}
        <div className="px-6 py-5 border-b border-slate-200 bg-slate-50/40 flex items-center justify-between shrink-0 select-none">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-lime-400 animate-pulse" />
            <span className="font-mono text-xs font-bold text-slate-600 uppercase tracking-widest">Specs Details</span>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 hover:border-slate-300 flex items-center justify-center text-slate-700 hover:text-slate-900 transition-colors"
          >
            <X size={15} />
          </button>
        </div>

        {/* Panel contents */}
        <div className="flex-grow overflow-y-auto p-6 sm:p-8 space-y-6 scrollbar-thin scrollbar-thumb-zinc-850">
          
          {project.imageUrl && (
            <div className="rounded-2xl overflow-hidden aspect-video w-full border border-slate-200 bg-slate-50 relative shadow-lg">
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
            </div>
          )}

          <div className="space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`inline-flex items-center px-3 py-0.5 border rounded-full font-mono text-[9px] uppercase font-bold tracking-wider ${STATUS_STYLE[project.status || "completed"]}`}>
                {(project.status || "completed").replace("-", " ")}
              </span>
              <span className="font-mono text-[9px] text-slate-600 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded-md">
                {project.date}
              </span>
              {project.duration && (
                <span className="font-mono text-[9px] text-slate-600 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded-md">
                  Timeline: {project.duration}
                </span>
              )}
            </div>

            <h3 className="text-2xl font-black tracking-tight text-slate-900 leading-snug">
              {project.title}
            </h3>
          </div>

          <div className="space-y-2">
            <h4 className="font-mono text-[9px] uppercase tracking-widest text-slate-600 font-bold">Background & Overview</h4>
            <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-sans">
              {project.longDescription || project.description}
            </p>
          </div>

          {/* Achievements */}
          {Array.isArray(project.achievements) && project.achievements.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-mono text-[9px] uppercase tracking-widest text-slate-600 font-bold">Key Milestones</h4>
              <div className="space-y-2">
                {project.achievements.map((achievement, i) => (
                  <div key={i} className="flex items-start gap-3 bg-slate-50/40 border border-slate-200/60 rounded-xl p-3 shadow-inner">
                    <CheckCircle size={13} className="text-lime-700 shrink-0 mt-0.5" />
                    <span className="font-mono text-xs text-slate-600 leading-normal">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Technology Stack with Dynamic Tech Icon lookup */}
          <div className="space-y-4">
            <h4 className="font-mono text-[9px] uppercase tracking-widest text-slate-600 font-bold">Technology Stack</h4>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map(tag => (
                <ProjectTag key={tag} tag={tag} />
              ))}
            </div>
          </div>

          {/* Project statistics counts */}
          {project.stats && (
            <div className="space-y-3">
              <h4 className="font-mono text-[9px] uppercase tracking-widest text-slate-600 font-bold">Metrics</h4>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Stars", value: project.stats.stars ?? 0, icon: Star, color: "text-yellow-700" },
                  { label: "Forks", value: project.stats.forks ?? 0, icon: Globe, color: "text-sky-700" },
                  { label: "Issues", value: project.stats.issues ?? 0, icon: Eye, color: "text-rose-700" },
                ].map(({ label, value, icon: Ic, color }) => (
                  <div key={label} className="bg-slate-50/40 border border-slate-200/50 rounded-2xl p-3 text-center">
                    <Ic size={12} className={`${color} mx-auto mb-1`} />
                    <p className="font-black text-slate-900 text-base leading-none mb-1">{value}</p>
                    <p className="font-mono text-[9px] text-slate-600 uppercase tracking-wider">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Panel Footer Actions */}
        <div className="p-6 border-t border-slate-200 bg-white/90 backdrop-blur-md shrink-0 flex gap-3 select-none">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="flex-1 flex items-center justify-center gap-2 h-12 bg-slate-100 border border-slate-200 hover:border-slate-300 hover:bg-slate-200 text-slate-700 hover:text-slate-900 rounded-2xl font-mono text-xs font-bold transition-all"
          >
            <Github size={15} />
            Source Code
          </a>
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noreferrer"
            className="flex-1 flex items-center justify-center gap-2 h-12 bg-lime-400 hover:bg-lime-300 text-black rounded-2xl font-mono text-xs font-bold transition-all shadow-md shadow-lime-400/10"
          >
            <ExternalLink size={15} />
            Launch Live
          </a>
        </div>
      </motion.div>
    </div>
  );
}

// ================= Declarative ProjectTag component with error handling =================
function ProjectTag({ tag }: { tag: string }) {
  const [imgError, setImgError] = useState(false);

  return (
    <span className="flex items-center gap-1.5 font-mono text-[10px] text-slate-700 bg-slate-50/80 border border-slate-200/60 px-2.5 py-1 rounded-lg select-none shrink-0">
      {!imgError ? (
        <img
          src={getRealIconUrl(tag)}
          alt={tag}
          className="w-3.5 h-3.5 object-contain"
          onError={() => setImgError(true)}
        />
      ) : null}
      {tag}
    </span>
  );
}
