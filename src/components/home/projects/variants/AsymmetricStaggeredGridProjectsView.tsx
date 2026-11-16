"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github, ExternalLink, Star, Search,
  Globe, Smartphone, Database, Zap, X,
  CheckCircle, Filter, ArrowUpRight, Award, Layers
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

export default function AsymmetricStaggeredGridProjectsView({
  layout,
  setLayout
}: {
  layout: "asymmetric" | "split" | "3d";
  setLayout: (layout: "asymmetric" | "split" | "3d") => void;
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
    <section id="projects" className="relative bg-white text-slate-900 py-24 sm:py-32 overflow-hidden select-none">
      
      {/* Background glow backdrops */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-1/4 -right-40 w-[600px] h-[600px] rounded-full bg-lime-500/[0.012] blur-[150px]" />
        <div className="absolute bottom-1/4 -left-40 w-[600px] h-[600px] rounded-full bg-blue-500/[0.012] blur-[150px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* ================= HEADER & FILTERS ================= */}
        <div className="space-y-4 mb-16">
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-lime-400 animate-pulse" />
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
                className="w-full h-11 pl-11 pr-4 bg-slate-50/60 backdrop-blur-md border border-slate-200/80 hover:border-slate-200 focus:border-lime-500/50 focus:outline-none rounded-2xl font-mono text-xs text-slate-900 placeholder-slate-555 transition-all shadow-inner"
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

        {/* ================= ASYMMETRIC STAGGERED GRID ================= */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 items-start">
            
            {/* Column 1 (Static) */}
            <div className="flex flex-col gap-16">
              {filtered.filter((_, i) => i % 2 === 0).map((project, idx) => (
                <ProjectGridCard
                  key={project.id}
                  project={project}
                  index={idx * 2 + 1}
                  onSelect={setSelectedProject}
                />
              ))}
            </div>

            {/* Column 2 (Offset downwards on Desktop) */}
            <div className="flex flex-col gap-16 md:mt-24">
              {filtered.filter((_, i) => i % 2 === 1).map((project, idx) => (
                <ProjectGridCard
                  key={project.id}
                  project={project}
                  index={idx * 2 + 2}
                  onSelect={setSelectedProject}
                />
              ))}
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
              className="bg-lime-450 hover:bg-lime-400 text-black text-[10px] font-bold px-5 py-2.5 rounded-xl transition-all shadow-md"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* ================= DETAILED PROJECT MODAL OVERLAY ================= */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>

    </section>
  );
}

// ================= Staggered Grid Card Component =================
function ProjectGridCard({
  project, index, onSelect
}: {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}) {
  return (
    <div 
      onClick={() => onSelect(project)}
      className="group flex flex-col gap-4 cursor-pointer"
    >
      {/* Visual Image container with Parallax Zoom frame */}
      <div className="w-full aspect-[16/10] rounded-[2rem] overflow-hidden border border-slate-200 bg-slate-50 shadow-lg relative">
        <img
          src={project.imageUrl}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-104 select-none"
        />
        
        {/* Hover overlay sheen */}
        <div className="absolute inset-0 bg-slate-50/65 backdrop-blur-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="flex items-center gap-1 px-4 py-2 bg-lime-400 text-black font-mono text-[10px] font-bold rounded-xl shadow-lg translate-y-2 group-hover:translate-y-0 transition-transform duration-350">
            View Project Details
            <ArrowUpRight size={12} />
          </div>
        </div>

        {project.featured && (
          <div className="absolute top-4 right-4 z-10 flex items-center bg-yellow-500/10 border border-yellow-500/20 backdrop-blur-md px-2 py-0.5 rounded-full text-yellow-500 font-mono text-[8px] uppercase tracking-wider font-bold">
            <Star size={9} className="fill-yellow-500" />
            Featured
          </div>
        )}
      </div>

      {/* Content description */}
      <div className="space-y-1.5 px-2">
        <div className="flex items-center gap-2 font-mono text-[9px] text-slate-600 font-bold uppercase tracking-wider">
          <span>{String(index).padStart(2, "0")} /</span>
          <span className="text-slate-600">{project.category}</span>
          <span className="text-slate-500">•</span>
          <span>{project.date}</span>
        </div>

        <h3 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 group-hover:text-lime-700 transition-colors">
          {project.title}
        </h3>

        <div className="flex flex-wrap gap-1.5 pt-1.5 select-none">
          {project.tags.slice(0, 3).map(tag => (
            <span key={tag} className="font-mono text-[8px] text-slate-600 bg-slate-50 border border-slate-200/60 px-2 py-0.5 rounded-md">
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && (
            <span className="font-mono text-[8px] text-slate-500 bg-slate-50 border border-slate-200/40 px-2 py-0.5 rounded-md">
              +{project.tags.length - 3}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// ================= Fullscreen Spec Detail Modal =================
function ProjectDetailModal({
  project, onClose
}: {
  project: Project;
  onClose: () => void;
}) {
  useEffect(() => {
    // Prevent background scrolling when modal is open
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const colors = getProjectThemeColors(project);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-200/80 backdrop-blur-md overflow-hidden select-text"
    >
      {/* Background click target */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Card container */}
      <motion.div
        initial={{ scale: 0.96, y: 15 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.96, y: 15 }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        className="relative max-w-4xl w-full max-h-[85vh] overflow-y-auto bg-slate-50/90 border border-slate-200 rounded-[2.5rem] shadow-2xl flex flex-col p-6 sm:p-10 relative z-10 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent"
      >
        {/* Floating Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors z-50 shadow-md"
        >
          <X size={16} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Visual stage (Left Column) */}
          <div className="md:col-span-6 space-y-4">
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 shadow-inner relative select-none">
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Spec metrics grid */}
            <div className="grid grid-cols-2 gap-4 font-mono text-[10px] bg-slate-50/40 border border-slate-200/50 rounded-2xl p-4 shadow-inner">
              <div>
                <span className="text-slate-600 block uppercase tracking-wider text-[7px] mb-0.5 font-bold">Release</span>
                <span className="text-slate-700">{project.date}</span>
              </div>
              <div>
                <span className="text-slate-500 block uppercase tracking-wider text-[7px] mb-0.5 font-bold">Timeline</span>
                <span className="text-slate-700">{project.duration || "3 months"}</span>
              </div>
              <div>
                <span className="text-slate-600 block uppercase tracking-wider text-[7px] mb-0.5 font-bold">Role</span>
                <span className="text-slate-700">Lead Developer</span>
              </div>
              <div>
                <span className="text-slate-500 block uppercase tracking-wider text-[7px] mb-0.5 font-bold font-mono">Status</span>
                <span className={`font-bold ${colors.accent} px-2 py-0.5 rounded border inline-block`}>
                  {project.status?.toUpperCase() ?? "UNKNOWN"}
                </span>
              </div>
            </div>
          </div>

          {/* Details catalog (Right Column) */}
          <div className="md:col-span-6 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[9px] uppercase tracking-widest font-bold text-slate-600">PROJECT METRICS</span>
                <span className="w-1.5 h-1.5 rounded-full bg-lime-450 animate-pulse" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight tracking-tight">
                {project.title}
              </h3>
            </div>

            <p className="text-slate-700 text-xs sm:text-[13px] leading-relaxed font-sans">
              {project.longDescription || project.description}
            </p>

            {/* Achievements */}
            {project.achievements && project.achievements.length > 0 && (
              <div className="space-y-2.5">
                <span className="font-mono text-[8px] uppercase tracking-widest text-slate-600 font-bold flex items-center gap-1.5">
                  <Award size={10} className={colors.accent.split(" ")[0]} />
                  Key Achievements & Metrics
                </span>
                <div className="space-y-2">
                  {project.achievements.slice(0, 4).map((achievement, i) => (
                    <div key={i} className="flex items-start gap-2 bg-slate-50/30 border border-slate-200/40 rounded-xl p-2.5 shadow-inner">
                      <CheckCircle size={11} className="text-lime-700 shrink-0 mt-0.5" />
                      <span className="font-mono text-[9px] text-slate-600 leading-normal">{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Technologies */}
            <div className="space-y-2">
              <span className="font-mono text-[8px] uppercase tracking-widest text-slate-600 font-bold block">
                Technology Stack
              </span>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map(tag => (
                  <ProjectTag key={tag} tag={tag} />
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-4 border-t border-slate-200/60 flex gap-3 select-none">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 h-11 bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 font-mono text-[10px] font-bold rounded-xl transition-all shadow-inner"
              >
                <Github size={12} />
                View Code
              </a>
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 h-11 bg-lime-450 hover:bg-lime-400 text-black font-mono text-[10px] font-bold rounded-xl transition-all shadow-md"
              >
                <ExternalLink size={12} />
                Launch Live
              </a>
            </div>

          </div>

        </div>

      </motion.div>
    </motion.div>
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

// ================= Theme color mapping helper =================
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
