"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github, ExternalLink, Star, Search,
  Globe, Smartphone, Database, Zap, X,
  CheckCircle, Filter, ArrowUpRight, Sparkles, Layers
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

export default function GlassmorphicBentoProjectsView({
  layout,
  setLayout
}: {
  layout: "asymmetric" | "split" | "3d";
  setLayout: (layout: "asymmetric" | "split" | "3d") => void;
}) {
  const [category, setCategory] = useState<"all" | Project["category"]>("all");
  const [search, setSearch] = useState("");
  const [hoveredIndex, setHoveredIndex] = useState<number>(0);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const filtered = PROJECTS.filter(p => {
    const catOk = category === "all" || p.category === category;
    const q = search.toLowerCase();
    const srchOk = !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.tags.some(t => t.toLowerCase().includes(q));
    return catOk && srchOk;
  });

  // Track scroll position to auto-select the project in the middle of the viewport
  useEffect(() => {
    const handleScroll = () => {
      const container = scrollContainerRef.current;
      if (!container) return;

      // Only run auto-selection on desktop (lg layout)
      if (window.innerWidth < 1024) return;

      const cardElements = container.querySelectorAll(".project-card");
      let closestIndex = 0;
      let closestDistance = Infinity;
      const containerRect = container.getBoundingClientRect();
      const containerCenter = containerRect.top + container.clientHeight / 2;

      cardElements.forEach((el, index) => {
        const rect = el.getBoundingClientRect();
        const cardCenter = rect.top + rect.height / 2;
        const distance = Math.abs(cardCenter - containerCenter);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setHoveredIndex(closestIndex);
    };

    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener("scroll", handleScroll);
    }
    return () => {
      if (container) {
        container.removeEventListener("scroll", handleScroll);
      }
    };
  }, [filtered.length]);

  // Reset scroll position and active index when filter changes
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
    setHoveredIndex(0);
  }, [category, search]);

  const activeProject = filtered.length > 0 && hoveredIndex < filtered.length ? filtered[hoveredIndex] : null;

  return (
    <section id="projects" className="relative bg-white text-slate-900 py-24 sm:py-32 overflow-hidden select-none">
      {/* Custom scrollbar styling block */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(63, 63, 70, 0.4);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(163, 230, 53, 0.6);
        }
      `}} />

      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-1/4 -right-40 w-[600px] h-[600px] rounded-full bg-lime-500/[0.015] blur-[150px]" />
        <div className="absolute bottom-1/4 -left-40 w-[600px] h-[600px] rounded-full bg-blue-500/[0.015] blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* ================= LEFT SIDE STICKY STAGE (DESKTOP ONLY) ================= */}
          <div className="hidden lg:flex lg:col-span-5 flex-col sticky top-24 h-[calc(100vh-140px)] justify-center gap-6">
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border border-slate-200/80 bg-slate-50/40 backdrop-blur-md shadow-2xl flex flex-col">
              
              {/* Browser control bar */}
              <div className="h-10 bg-slate-100/40 border-b border-slate-200/60 px-4 flex items-center justify-between gap-4 select-none">
                <div className="flex gap-1.5 shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex-1 max-w-[200px] h-6 bg-slate-50/80 border border-slate-200/40 rounded-md px-3 flex items-center justify-start text-[9px] font-mono text-slate-600 select-all overflow-hidden truncate">
                  {activeProject ? `https://lavudyaraja.in/projects/${activeProject.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}` : "https://lavudyaraja.in/projects"}
                </div>
                <div className="w-8 shrink-0" />
              </div>

              {/* Viewport content */}
              <div className="flex-1 w-full h-full relative overflow-hidden bg-slate-50 flex items-center justify-center">
                {activeProject ? (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeProject.id}
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.03 }}
                      transition={{ duration: 0.22, ease: "easeInOut" }}
                      className="absolute inset-0 w-full h-full"
                    >
                      <img
                        src={activeProject.imageUrl}
                        alt={activeProject.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent pointer-events-none" />
                    </motion.div>
                  </AnimatePresence>
                ) : (
                  <div className="text-slate-500 text-xs font-mono">Select a project to inspect</div>
                )}
              </div>

              {/* Dynamic ambient glow based on project theme */}
              {activeProject && (
                <div className="absolute -inset-10 -z-10 pointer-events-none overflow-hidden blur-[120px] opacity-60 transition-all duration-500">
                  <div className={`absolute inset-0 rounded-full bg-gradient-to-tr ${getProjectThemeColors(activeProject).glow}`} />
                </div>
              )}
            </div>

            {/* Spec details card */}
            {activeProject && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="space-y-4 bg-slate-50/35 border border-slate-200/50 rounded-2xl p-5 backdrop-blur-md"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-slate-900 tracking-wider uppercase font-mono flex items-center gap-1.5">
                      <Sparkles size={11} className="text-lime-700" />
                      Product Specs
                    </h4>
                    <span className={`px-2.5 py-0.5 border rounded-full font-mono text-[9px] uppercase font-bold tracking-wider ${STATUS_STYLE[activeProject.status || "completed"]}`}>
                      {(activeProject.status || "completed").replace("-", " ")}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-x-4 gap-y-3 font-mono text-[10px]">
                    <div>
                      <span className="text-slate-600 block uppercase tracking-wider text-[8px] mb-0.5 font-bold">Timeline</span>
                      <span className="text-slate-700">{activeProject.date} ({activeProject.duration || "N/A"})</span>
                    </div>
                    <div>
                      <span className="text-slate-600 block uppercase tracking-wider text-[8px] mb-0.5 font-bold">Role</span>
                      <span className="text-slate-700">Creator & Lead</span>
                    </div>
                    <div>
                      <span className="text-slate-600 block uppercase tracking-wider text-[8px] mb-0.5 font-bold">Team Size</span>
                      <span className="text-slate-700">{activeProject.teamSize || 1} Developer</span>
                    </div>
                    <div>
                      <span className="text-slate-600 block uppercase tracking-wider text-[8px] mb-0.5 font-bold font-mono">Category</span>
                      <span className={`font-bold ${getProjectThemeColors(activeProject).accent} px-2 py-0.5 rounded border inline-block`}>
                        {activeProject.category.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  {activeProject.achievements && activeProject.achievements.length > 0 && (
                    <div className="pt-3 border-t border-slate-200/60 space-y-1.5">
                      <span className="text-slate-500 block uppercase tracking-wider text-[8px] font-mono font-bold">Key Milestone</span>
                      <div className="flex items-start gap-2 text-slate-700 leading-normal text-[10px]">
                        <CheckCircle size={12} className="text-lime-700 shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{activeProject.achievements[0]}</span>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            )}
          </div>

          {/* ================= RIGHT SIDE SCROLLABLE FEED ================= */}
          <div 
            ref={scrollContainerRef}
            className="col-span-1 lg:col-span-7 flex flex-col gap-6 lg:max-h-[calc(100vh-140px)] lg:overflow-y-auto lg:pr-3 custom-scrollbar scroll-smooth"
          >
            
            {/* Header section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-lime-455 animate-pulse" />
                <span className="font-mono text-xs text-slate-600 tracking-widest uppercase">03 — Projects Gallery</span>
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

              {/* Category Tabs */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200/40 pb-4 shrink-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <Filter size={12} className="text-slate-500 shrink-0 mr-1" />
                  {CATEGORIES.map(({ id, label, icon: Ic }) => {
                    const active = category === id;
                    return (
                      <button
                        key={id}
                        onClick={() => setCategory(id as typeof category)}
                        className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl font-mono text-[11px] tracking-wide transition-all duration-300 border ${
                          active
                            ? "bg-lime-400 text-black border-lime-400 shadow-md shadow-lime-400/10 font-bold"
                            : "bg-slate-50/40 border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300"
                        }`}
                      >
                        <Ic size={11} className={active ? "text-black" : "text-slate-500"} />
                        {label}
                      </button>
                    );
                  })}
                  {(search || category !== "all") && (
                    <button onClick={() => { setSearch(""); setCategory("all"); }}
                      className="flex items-center gap-1 px-2.5 py-1.5 rounded-2xl font-mono text-[10px] border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300 transition-all duration-200">
                      <X size={9} />
                      Clear
                    </button>
                  )}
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

            {/* Catalog list feed */}
            {filtered.length > 0 ? (
              <div className="flex flex-col gap-6 pb-6">
                {filtered.map((project, idx) => {
                  const active = hoveredIndex === idx;
                  const themeColors = getProjectThemeColors(project);
                  
                  return (
                    <div
                      key={project.id}
                      onMouseEnter={() => setHoveredIndex(idx)}
                      className={`project-card group relative rounded-3xl border transition-all duration-300 flex flex-col justify-between gap-5 p-6 ${
                        active 
                          ? "border-slate-200 bg-[#0e121c]/40 shadow-xl" 
                          : "border-slate-200 bg-[#07090e]/15 hover:border-slate-200"
                      }`}
                    >
                      {/* Left border highlight on hover */}
                      <div className={`absolute left-0 top-6 bottom-6 w-1 rounded-r-full transition-all duration-300 ${active ? `${themeColors.dot} opacity-100` : "bg-transparent opacity-0"}`} />

                      {/* Title & badge header */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1.5 pl-2">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[9px] text-slate-600 uppercase tracking-widest font-bold">
                              {String(idx + 1).padStart(2, "0")} / {String(filtered.length).padStart(2, "0")}
                            </span>
                            {active && (
                              <span className={`w-1.5 h-1.5 rounded-full ${themeColors.dot} animate-pulse`} />
                            )}
                          </div>
                          <h3 className="text-lg sm:text-xl font-black text-slate-900 group-hover:text-lime-700 transition-colors tracking-tight">
                            {project.title}
                          </h3>
                        </div>
                        {project.featured && (
                          <span className="flex items-center gap-1 bg-yellow-500/10 border border-yellow-500/20 px-2 py-0.5 rounded-full text-yellow-500 font-mono text-[8px] uppercase font-bold tracking-wider shrink-0">
                            <Star size={8} className="fill-yellow-500" />
                            Featured
                          </span>
                        )}
                      </div>

                      {/* Mobile screenshot view (inline under lg breakpoint) */}
                      {project.imageUrl && (
                        <div className="lg:hidden rounded-2xl overflow-hidden aspect-video border border-slate-200/80 bg-slate-50 shadow-inner relative mt-1 select-none">
                          <img
                            src={project.imageUrl}
                            alt={project.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent pointer-events-none" />
                          
                          <div className="absolute bottom-3 left-3 flex items-center gap-2">
                            <span className={`inline-flex items-center px-2 py-0.5 border rounded-full font-mono text-[7px] uppercase font-bold tracking-wider ${STATUS_STYLE[project.status || "completed"]}`}>
                              {(project.status || "completed").replace("-", " ")}
                            </span>
                            <span className="font-mono text-[7px] text-slate-700 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded">
                              {project.date}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Description */}
                      <p className="text-slate-700 text-xs sm:text-[13px] leading-relaxed font-sans pl-2">
                        {project.description}
                      </p>

                      {/* Mobile achievements list (only on mobile where specs card is hidden) */}
                      {project.achievements && project.achievements.length > 0 && (
                        <div className="lg:hidden pl-2 space-y-1.5">
                          <span className="text-slate-500 block uppercase tracking-wider text-[8px] font-mono font-bold">Key Achievement</span>
                          <div className="flex items-start gap-2 text-slate-600 leading-normal text-[10px]">
                            <CheckCircle size={11} className="text-lime-700 shrink-0 mt-0.5" />
                            <span>{project.achievements[0]}</span>
                          </div>
                        </div>
                      )}

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 pl-2">
                        {project.tags.map(tag => (
                          <ProjectTag key={tag} tag={tag} />
                        ))}
                      </div>

                      {/* Action Links */}
                      <div className="flex items-center justify-between pt-4 border-t border-slate-200/60 pl-2">
                        <div className="flex gap-2.5">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 font-mono text-[9px] font-bold transition-all shadow-inner"
                          >
                            <Github size={11} />
                            Code
                          </a>
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-lime-400 hover:bg-lime-300 text-black font-mono text-[9px] font-bold transition-all shadow-md"
                          >
                            <ExternalLink size={11} />
                            Launch
                          </a>
                        </div>
                        {active && (
                          <span className="hidden sm:flex items-center gap-1 font-mono text-[9px] text-slate-600 group-hover:text-lime-700/80 transition-colors select-none">
                            View specs
                            <ArrowUpRight size={10} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 gap-3 border border-dashed border-slate-200 rounded-3xl bg-slate-50/10">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center">
                  <Search size={16} className="text-slate-500" />
                </div>
                <p className="font-mono text-xs text-slate-600">No projects match your filters</p>
                <button
                  onClick={() => { setSearch(""); setCategory("all"); }}
                  className="bg-lime-450 hover:bg-lime-400 text-black text-[10px] font-bold px-4 py-2 rounded-xl transition-all"
                >
                  Reset filters
                </button>
              </div>
            )}

          </div>

        </div>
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
