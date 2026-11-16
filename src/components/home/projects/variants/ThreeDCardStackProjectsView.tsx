"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github, ExternalLink, Star, Search,
  Globe, Smartphone, Database, Zap, X,
  CheckCircle, Filter, ArrowLeft, ArrowRight, Sparkles, Layers, Award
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
      glow: "from-rose-500/20 to-orange-500/10",
      accent: "text-rose-700 border-rose-500/30 bg-rose-500/10",
      dot: "bg-rose-500",
    };
  }
  if (tagsStr.includes("ai") || tagsStr.includes("groq") || tagsStr.includes("ocr")) {
    return {
      glow: "from-violet-500/20 to-purple-500/10",
      accent: "text-violet-700 border-violet-500/30 bg-violet-500/10",
      dot: "bg-violet-500",
    };
  }
  if (tagsStr.includes("fastapi") || tagsStr.includes("python") || tagsStr.includes("streamlit") || tagsStr.includes("scikit-learn")) {
    return {
      glow: "from-amber-500/20 to-yellow-500/10",
      accent: "text-amber-700 border-amber-500/30 bg-amber-500/10",
      dot: "bg-amber-500",
    };
  }
  if (tagsStr.includes("lms") || tagsStr.includes("education") || tagsStr.includes("nextauth") || tagsStr.includes("mongodb")) {
    return {
      glow: "from-sky-500/20 to-blue-500/10",
      accent: "text-sky-700 border-sky-500/30 bg-sky-500/10",
      dot: "bg-sky-500",
    };
  }
  return {
    glow: "from-lime-500/20 to-emerald-500/10",
    accent: "text-lime-700 border-lime-500/30 bg-lime-500/10",
    dot: "bg-lime-400",
  };
};

export default function ThreeDCardStackProjectsView({
  layout,
  setLayout
}: {
  layout: "asymmetric" | "split" | "3d";
  setLayout: (layout: "asymmetric" | "split" | "3d") => void;
}) {
  const [category, setCategory] = useState<"all" | Project["category"]>("all");
  const [search, setSearch] = useState("");
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const filtered = PROJECTS.filter(p => {
    const catOk = category === "all" || p.category === category;
    const q = search.toLowerCase();
    const srchOk = !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.tags.some(t => t.toLowerCase().includes(q));
    return catOk && srchOk;
  });

  useEffect(() => {
    setActiveIndex(0);
  }, [category, search]);

  const handleNext = () => {
    if (filtered.length <= 1) return;
    setActiveIndex(prev => (prev + 1) % filtered.length);
  };

  const handlePrev = () => {
    if (filtered.length <= 1) return;
    setActiveIndex(prev => (prev - 1 + filtered.length) % filtered.length);
  };

  const activeProject = filtered.length > 0 && activeIndex < filtered.length ? filtered[activeIndex] : null;
  const themeColors = activeProject ? getProjectThemeColors(activeProject) : null;

  return (
    <section id="projects" className="relative bg-white text-slate-900 py-24 sm:py-32 overflow-hidden select-none">
      {/* Dynamic Background Ambient Glow based on Active Stack Theme */}
      {themeColors && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 blur-[150px] opacity-40 transition-all duration-700">
          <div className={`absolute top-1/3 left-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-tr ${themeColors.glow}`} />
        </div>
      )}

      {/* Static background elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-1/4 -right-40 w-[600px] h-[600px] rounded-full bg-lime-500/[0.01] blur-[150px]" />
        <div className="absolute bottom-1/4 -left-40 w-[600px] h-[600px] rounded-full bg-blue-500/[0.01] blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* ================= HEADER & FILTERS ================= */}
        <div className="space-y-4 mb-16">
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-lime-400 animate-pulse" />
            <span className="font-mono text-xs text-slate-600 tracking-widest uppercase">03 — Depth Showcase</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200/60">
            <div>
              <h2 className="font-black tracking-tight leading-none text-slate-900 text-4xl sm:text-5xl">
                Selected <span className="bg-gradient-to-r from-lime-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">Works.</span>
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

          {/* Category Filters */}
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
                onClick={() => setLayout("asymmetric")}
                className={`px-3 py-1 rounded-lg font-mono text-[9px] font-bold transition-all ${
                  layout === "asymmetric" ? "bg-lime-400 text-black shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Gallery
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

        {/* ================= MAIN 3D SHOWCASE SECTION ================= */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center min-h-[460px]">
            
            {/* LEFT SIDE: 3D CARD STACK VIEWPORT */}
            <div className="col-span-1 lg:col-span-6 flex flex-col items-center justify-center gap-10">
              <div className="relative w-[290px] sm:w-[420px] aspect-[4/3] flex items-center justify-center">
                {/* 3D Stack Render */}
                {filtered.map((project, idx) => {
                  const N = filtered.length;
                  // Calculate stack diff relative to active index
                  const diff = (idx - activeIndex + N) % N;
                  const isVisible = diff < Math.min(3, N);
                  
                  if (!isVisible) return null;

                  const cardColors = getProjectThemeColors(project);

                  // Variants mapping positions based on depth
                  const cardVariants = {
                    front: {
                      x: 0,
                      y: 0,
                      scale: 1,
                      zIndex: 30,
                      opacity: 1,
                      rotate: 0,
                      filter: "blur(0px)",
                    },
                    middle: {
                      x: 0,
                      y: -25,
                      scale: 0.92,
                      zIndex: 20,
                      opacity: 0.7,
                      rotate: -1.5,
                      filter: "blur(0.5px)",
                    },
                    back: {
                      x: 0,
                      y: -50,
                      scale: 0.84,
                      zIndex: 10,
                      opacity: 0.35,
                      rotate: -3,
                      filter: "blur(1px)",
                    }
                  };

                  const stateStr = diff === 0 ? "front" : diff === 1 ? "middle" : "back";

                  return (
                    <motion.div
                      key={project.id}
                      style={{ transformOrigin: "bottom center" }}
                      variants={cardVariants}
                      animate={stateStr}
                      transition={{ type: "spring", stiffness: 300, damping: 28 }}
                      drag={diff === 0 && N > 1 ? "x" : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.6}
                      onDragEnd={(e, info) => {
                        if (info.offset.x < -100) handleNext();
                        else if (info.offset.x > 100) handlePrev();
                      }}
                      onClick={() => {
                        if (diff > 0) setActiveIndex(idx);
                      }}
                      className={`absolute w-full h-full rounded-[1.8rem] bg-white/90 border ${
                        diff === 0 ? "border-slate-200 shadow-2xl cursor-grab active:cursor-grabbing" : "border-slate-200/60 cursor-pointer shadow-md"
                      } backdrop-blur-md p-4 flex flex-col justify-between overflow-hidden select-none`}
                    >
                      {/* Card mock browser header */}
                      <div className="flex items-center justify-between h-7 border-b border-slate-200/60 pb-2 select-none">
                        <div className="flex gap-1 shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-500/80" />
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500/80" />
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80" />
                        </div>
                        <span className="font-mono text-[8px] text-slate-600 tracking-wider">
                          {String(idx + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
                        </span>
                        <span className={`px-1.5 py-0.5 border rounded-full font-mono text-[7px] uppercase font-bold tracking-wider ${STATUS_STYLE[project.status || "completed"]}`}>
                          {project.category}
                        </span>
                      </div>

                      {/* Card visual showcase */}
                      <div className="flex-1 w-full relative overflow-hidden rounded-xl bg-slate-50 border border-slate-200/60 mt-3 aspect-video">
                        <img
                          src={project.imageUrl}
                          alt={project.title}
                          className="w-full h-full object-cover select-none pointer-events-none"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                      </div>

                      {/* Card label */}
                      <div className="pt-3 flex items-center justify-between select-none">
                        <h4 className="font-black text-slate-900 text-xs sm:text-sm tracking-tight truncate max-w-[70%]">
                          {project.title}
                        </h4>
                        <span className="font-mono text-[8px] text-slate-600">
                          {project.date}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Navigation Stack Controls */}
              {filtered.length > 1 && (
                <div className="flex items-center gap-6 select-none">
                  <button
                    onClick={handlePrev}
                    className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 flex items-center justify-center transition-all hover:bg-slate-100"
                  >
                    <ArrowLeft size={16} />
                  </button>

                  <div className="flex items-center gap-1.5">
                    {filtered.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveIndex(i)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          activeIndex === i ? `w-6 ${themeColors?.dot || "bg-lime-400"}` : "w-1.5 bg-slate-200 hover:bg-slate-200"
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    onClick={handleNext}
                    className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 flex items-center justify-center transition-all hover:bg-slate-100"
                  >
                    <ArrowRight size={16} />
                  </button>
                </div>
              )}
            </div>

            {/* RIGHT SIDE: ACTIVE PROJECT SPEC DETAILS */}
            <div className="col-span-1 lg:col-span-6 space-y-6">
              {activeProject && (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="space-y-6"
                  >
                    {/* Meta tags row */}
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className={`px-3 py-1 border rounded-full font-mono text-[9px] uppercase font-bold tracking-wider ${STATUS_STYLE[activeProject.status || "completed"]}`}>
                        {(activeProject.status || "completed").replace("-", " ")}
                      </span>
                      <span className="font-mono text-[9px] text-slate-600 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-md">
                        {activeProject.date}
                      </span>
                      {activeProject.featured && (
                        <span className="flex items-center gap-1 bg-yellow-500/10 border border-yellow-500/20 px-2.5 py-1 rounded-full text-yellow-500 font-mono text-[8px] uppercase font-bold tracking-wider">
                          <Star size={9} className="fill-yellow-500" />
                          Featured
                        </span>
                      )}
                    </div>

                    {/* Title & Category info */}
                    <div className="space-y-2">
                      <span className={`font-mono text-[9px] uppercase tracking-widest font-bold ${themeColors?.accent} px-2 py-0.5 border rounded`}>
                        {activeProject.category.toUpperCase()} WORK
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight tracking-tight">
                        {activeProject.title}
                      </h3>
                    </div>

                    {/* Detailed Description */}
                    <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-sans">
                      {activeProject.longDescription || activeProject.description}
                    </p>

                    {/* Milestones / Achievements */}
                    {activeProject.achievements && activeProject.achievements.length > 0 && (
                      <div className="space-y-2">
                        <p className="font-mono text-[8px] uppercase tracking-widest text-slate-600 font-bold flex items-center gap-1.5">
                          <Award size={10} className={themeColors?.accent.split(" ")[0] || "text-lime-700"} />
                          Key Achievements & Metrics
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {activeProject.achievements.slice(0, 4).map((achievement, i) => (
                            <div key={i} className="flex items-start gap-2 bg-slate-50/30 border border-slate-200/40 rounded-xl p-2.5 shadow-inner">
                              <CheckCircle size={12} className="text-lime-700 shrink-0 mt-0.5" />
                              <span className="font-mono text-[9px] text-slate-700 leading-normal">{achievement}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Technologies list */}
                    <div className="space-y-2">
                      <p className="font-mono text-[8px] uppercase tracking-widest text-slate-600 font-bold flex items-center gap-1.5">
                        <Layers size={10} className="text-slate-600" />
                        Technology Stack
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {activeProject.tags.map(tag => (
                          <ProjectTag key={tag} tag={tag} />
                        ))}
                      </div>
                    </div>

                    {/* Action Links */}
                    <div className="pt-4 border-t border-slate-200/60 flex gap-3">
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 px-4 h-11 bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 font-mono text-[10px] font-bold rounded-xl transition-all shadow-inner"
                      >
                        <Github size={13} />
                        View Code
                      </a>
                      <a
                        href={activeProject.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 px-4 h-11 bg-lime-450 hover:bg-lime-400 text-black font-mono text-[10px] font-bold rounded-xl transition-all shadow-md"
                      >
                        <ExternalLink size={13} />
                        Launch Project
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>
              )}
            </div>

          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 gap-3 border border-dashed border-slate-200 rounded-3xl bg-slate-50/10">
            <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center shadow-inner">
              <Search size={18} className="text-slate-500" />
            </div>
            <p className="font-mono text-xs text-slate-600">No projects match your search filters</p>
            <button
              onClick={() => { setSearch(""); setCategory("all"); }}
              className="bg-lime-400 hover:bg-lime-300 text-black text-[10px] font-bold px-5 py-2.5 rounded-xl transition-all shadow-md"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}

// ================= Declarative ProjectTag component with error handling =================
function ProjectTag({ tag }: { tag: string }) {
  const [imgError, setImgError] = useState(false);

  return (
    <span className="flex items-center gap-1 font-mono text-[8px] sm:text-[9px] text-slate-700 bg-slate-50/80 border border-slate-200 px-2 py-0.5 rounded-md select-none shrink-0">
      {!imgError ? (
        <img
          src={getRealIconUrl(tag)}
          alt={tag}
          className="w-3 h-3 object-contain"
          onError={() => setImgError(true)}
        />
      ) : null}
      {tag}
    </span>
  );
}
