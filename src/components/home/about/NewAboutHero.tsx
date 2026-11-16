"use client";

import React, { useState, useEffect } from "react";
import { PROJECTS } from "@/data/projects";
import ProjectSparkles from "@/components/home/projects/ProjectSparkles";
import { Download, ArrowRight, MessageCircle, Github, Linkedin, Twitter, Sun, Moon } from "lucide-react";

/* ──────────────────────────────────────────────────────────── */
/* Sparkles                                                      */
/* ──────────────────────────────────────────────────────────── */
const TECH = [
  { label: "React",      bg: "#f8fafc", border: "#61DAFB55", color: "#61DAFB",
    icon: <svg viewBox="0 0 24 24" fill="currentColor" style={{width:18,height:18}}><path d="M12 10.11a1.87 1.87 0 1 1 0 3.74 1.87 1.87 0 0 1 0-3.74m0-4C8.52 2.5 5.66 4.36 5.66 6.61c0 2.47 3.63 4.28 6.34 4.28s6.34-1.81 6.34-4.28C18.34 4.36 15.48 2.5 12 2.5m0 11.9c-2.71 0-6.34 1.81-6.34 4.28 0 2.25 2.86 4.11 6.34 4.11s6.34-1.86 6.34-4.11c0-2.47-3.63-4.28-6.34-4.28m-8.35-.38C2.26 15.14 1 17 1 18.61 1 20.86 3.86 22.5 7.66 22.5c1.09 0 2.12-.19 3.03-.52C9.27 20.84 8.48 19.38 8.48 18.79c0-.73.65-1.62 1.75-2.38-2.21-.71-4.67-1.27-6.58-1.79m16.7 0c-1.91.52-4.37 1.08-6.58 1.79 1.1.76 1.75 1.65 1.75 2.38 0 .59-.79 2.05-2.21 3.19.91.33 1.94.52 3.03.52 3.8 0 6.66-1.64 6.66-3.89 0-1.61-1.26-3.47-2.65-4.99"/></svg> },
  { label: "Next.js",    bg: "#f8fafc", border: "#ffffff30", color: "#0f172a",
    icon: <span style={{fontWeight:900,fontSize:16}}>N</span> },
  { label: "TypeScript", bg: "#f8fafc", border: "#3b82f660", color: "#3b82f6",
    icon: <span style={{fontWeight:800,fontSize:11}}>TS</span> },
  { label: "Node.js",    bg: "#f8fafc", border: "#4ade8060", color: "#4ade80",
    icon: <svg viewBox="0 0 24 24" fill="currentColor" style={{width:18,height:18}}><path d="M12 1.85c-.27 0-.55.07-.78.2L3 6.57c-.48.28-.78.8-.78 1.36v7.14c0 .56.3 1.08.78 1.36l8.22 4.52c.23.13.5.2.78.2s.55-.07.78-.2l8.22-4.52c.48-.28.78-.8.78-1.36V7.93c0-.56-.3-1.08-.78-1.36L12.78 2.05c-.23-.13-.5-.2-.78-.2m0 1.79l7.44 4.09-2.95 1.62-4.49-2.47V4.65zM5.56 7.73L12 11.82v3.24l-2.95-1.62V9.35L5.56 7.73zm12.88 0L14.95 9.35v4.09L12 14.06v3.24l6.44-3.54V7.73z"/></svg> },
  { label: "Tailwind",   bg: "#f8fafc", border: "#22d3ee60", color: "#22d3ee",
    icon: <svg viewBox="0 0 24 24" fill="currentColor" style={{width:18,height:18}}><path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.5 6 12 6m-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 17.85 9.5 19 12 19c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.5 12 7 12z"/></svg> },
  { label: "MongoDB",    bg: "#f8fafc", border: "#4ade8055", color: "#4ade80",
    icon: <svg viewBox="0 0 24 24" fill="currentColor" style={{width:18,height:18}}><path d="M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0 1 11.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 0 0 3.639-8.464c.01-.814-.103-1.662-.197-2.218z"/></svg> },
  { label: "Framer",     bg: "#f8fafc", border: "#7b2ff755", color: "#a78bfa",
    icon: <svg viewBox="0 0 24 24" fill="currentColor" style={{width:18,height:18}}><path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z"/></svg> },
];

/* ──────────────────────────────────────────────────────────── */
/* Right stat cards                                              */
/* ──────────────────────────────────────────────────────────── */
const STAT_CARDS = [
  { label: "Work", value: "KatterPrint", sub: "Full-stack software development",      color: "#00e676" },
  { label: "Projects", value: String(PROJECTS.length), sub: "Selected web and AI applications",  color: "#40c4ff" },
  { label: "Focus",      value: "Clean Code", sub: "Performance & User Experience",             color: "#e040fb" },
];

/* ──────────────────────────────────────────────────────────── */
/* Bottom stats                                                  */
/* ──────────────────────────────────────────────────────────── */
const BOTTOM_STATS = [
  { emoji: "🚀",   value: String(PROJECTS.length), label: "Selected Projects" },
  { emoji: "👥",   value: "BasicRoom", label: "Technical Content" },
  { code:  "</>",  value: "AI + Web", label: "Engineering Focus" },
  { emoji: "☕",   value: "3", label: "AI Workflow Tools" },
];

/* ──────────────────────────────────────────────────────────── */
/* NavLink                                                       */
/* ──────────────────────────────────────────────────────────── */
function NavLink({ label, active }: { label: string; active?: boolean }) {
  return (
    <a href="#"
      style={{
        color: active ? "#00d2ff" : "rgba(15,23,42,0.60)",
        fontSize: 14, fontWeight: 500, textDecoration: "none",
        position: "relative",
      }}
    >
      {label}
      {active && (
        <span style={{
          position: "absolute", bottom: -4, left: "50%", transform: "translateX(-50%)",
          width: 4, height: 4, borderRadius: "50%", background: "#00d2ff",
        }} />
      )}
    </a>
  );
}

/* ──────────────────────────────────────────────────────────── */
/* Main Component                                               */
/* ──────────────────────────────────────────────────────────── */
export default function NewAboutHero() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <div style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      background: "linear-gradient(160deg, #f8fafc 0%, #f8fafc 60%, #f8fafc 100%)",
      position: "relative", overflow: "hidden", fontFamily: "Inter, system-ui, sans-serif",
    }}>
      {/* Global keyframes */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Dancing+Script:wght@700&display=swap');
        @keyframes ringRotate { to { transform: translateX(-50%) translateY(-50%) rotate(360deg); } }
        @keyframes platformPulse { 0%,100% { opacity:0.7; } 50% { opacity:1; } }
        @keyframes floatCard { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-6px); } }
        @keyframes bounceDown { 0%,100%{transform:translateY(0)}50%{transform:translateY(4px)} }
      `}</style>

      {/* Sparkles */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}><ProjectSparkles /></div>

      {/* Ambient blobs */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "-15%", left: "28%", width: 700, height: 700, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,44,238,0.13) 0%, transparent 70%)", filter: "blur(40px)" }}/>
        <div style={{ position: "absolute", top: "15%", right: "-8%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,210,255,0.09) 0%, transparent 70%)", filter: "blur(40px)" }}/>
        <div style={{ position: "absolute", bottom: "0%", left: "5%", width: 600, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,45,120,0.07) 0%, transparent 70%)", filter: "blur(40px)" }}/>
      </div>

      {/* ── NAVBAR ─────────────────────────────────────────────────────── */}
      <nav style={{
        position: "relative", zIndex: 50,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "14px 48px",
        background: scrolled ? "rgba(255,255,255,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(15,23,42,0.06)" : "none",
        transition: "background 0.3s",
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, color: "white", fontWeight: 700, fontSize: 18 }}>
          <span style={{ color: "#00d2ff", fontFamily: "monospace" }}>&lt;/&gt;</span>
          CodeLoom
        </div>

        {/* Nav links */}
        <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
          {["Home","About","Skills","Projects","Experience","Contact"].map((l,i) => (
            <NavLink key={l} label={l} active={i === 0} />
          ))}
        </div>

        {/* Right actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <a href="/Rajaram-resume.pdf" download style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: "8px 18px", borderRadius: 8, fontSize: 13, fontWeight: 600,
            border: "1.5px solid #00e676", color: "#00e676",
            background: "transparent", textDecoration: "none",
            transition: "background 0.2s",
          }}>
            Download CV <Download size={14} />
          </a>
          <button style={{
            width: 36, height: 36, borderRadius: 8, border: "1px solid rgba(15,23,42,0.12)",
            background: "transparent", color: "#9ca3af", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Sun size={16} />
          </button>
        </div>
      </nav>

      {/* ── HERO ───────────────────────────────────────────────────────── */}
      <div style={{
        position: "relative", zIndex: 10, flex: 1,
        display: "flex", alignItems: "center",
        maxWidth: 1300, margin: "0 auto", width: "100%",
        padding: "16px 48px",
        gap: 0,
      }}>

        {/* ── LEFT CONTENT ── */}
        <div style={{ flex: "0 0 auto", width: 400, paddingRight: 20 }}>
          
          {/* Badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "6px 16px", borderRadius: 999, marginBottom: 28,
            background: "rgba(0,230,118,0.10)", border: "1px solid rgba(0,230,118,0.30)",
          }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#00e676", boxShadow: "0 0 8px #00e676", flexShrink: 0, animation: "platformPulse 2s infinite" }}/>
            <span style={{ color: "#00e676", fontSize: 12, fontWeight: 500, letterSpacing: "0.02em" }}>
              Available for new opportunities
            </span>
          </div>

          {/* Hi I'm */}
          <h1 style={{ margin: 0, padding: 0 }}>
            <span style={{ display: "block", color: "white", fontWeight: 900, fontSize: 58, lineHeight: 1.05, marginBottom: 4 }}>
              Hi, I&apos;m
            </span>
            <span style={{
              display: "block", fontWeight: 900, fontSize: 62, lineHeight: 1.0,
              background: "linear-gradient(120deg, #00d2ff 0%, #7b2ff7 45%, #ff2d78 100%)",
              WebkitBackgroundClip: "text", backgroundClip: "text",
              WebkitTextFillColor: "transparent", color: "transparent",
              marginBottom: 16,
            }}>
              Your Name
            </span>
          </h1>

          {/* Role */}
          <p style={{ color: "rgba(15,23,42,0.65)", fontSize: 17, fontWeight: 500, margin: "0 0 18px", letterSpacing: "0.01em" }}>
            Full Stack Developer &amp; UI/UX Enthusiast
          </p>

          {/* Description */}
          <p style={{ color: "rgba(15,23,42,0.40)", fontSize: 14, lineHeight: 1.75, margin: "0 0 32px", maxWidth: 360 }}>
            I build modern, scalable and high-performance web applications that deliver
            exceptional user experiences. Passionate about clean code, innovative solutions
            and turning ideas into reality.
          </p>

          {/* Buttons */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 40 }}>
            <a href="#" style={{
              display: "flex", alignItems: "center", gap: 8, padding: "12px 24px",
              borderRadius: 10, fontSize: 14, fontWeight: 700, color: "white",
              border: "1.5px solid #00e676", background: "rgba(0,230,118,0.12)",
              textDecoration: "none", boxShadow: "0 0 28px rgba(0,230,118,0.20)",
              transition: "all 0.2s",
            }}>
              View My Work <ArrowRight size={16} />
            </a>
            <a href="#" style={{
              display: "flex", alignItems: "center", gap: 8, padding: "12px 24px",
              borderRadius: 10, fontSize: 14, fontWeight: 600, color: "rgba(15,23,42,0.70)",
              border: "1.5px solid rgba(15,23,42,0.15)", background: "rgba(15,23,42,0.04)",
              textDecoration: "none",
            }}>
              Contact Me <MessageCircle size={14} />
            </a>
          </div>

          {/* Tech stack */}
          <p style={{ color: "rgba(15,23,42,0.30)", fontSize: 12, fontWeight: 500, marginBottom: 12, letterSpacing: "0.04em" }}>
            I work with
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            {TECH.map(t => (
              <div key={t.label} title={t.label}
                style={{
                  width: 44, height: 44, borderRadius: 10,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: t.bg, border: `1.5px solid ${t.border}`,
                  color: t.color, cursor: "default",
                  boxShadow: `0 0 14px ${t.color}18`,
                  transition: "transform 0.2s",
                }}
              >
                {t.icon}
              </div>
            ))}
          </div>
        </div>

        {/* ── CENTER + RIGHT: Holographic card + stat cards ── */}
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
          
          {/* Holographic main card */}
          <div style={{
            position: "relative", width: 440, height: 490, flexShrink: 0,
            borderRadius: 24,
            background: "rgba(6, 9, 28, 0.75)",
            border: "1.5px solid rgba(0, 210, 255, 0.38)",
            backdropFilter: "blur(20px)",
            overflow: "hidden",
            boxShadow: [
              "0 0 70px rgba(0, 210, 255, 0.20)",
              "0 0 140px rgba(99, 44, 238, 0.14)",
              "inset 0 0 80px rgba(0, 210, 255, 0.04)",
            ].join(", "),
            animation: "floatCard 4s ease-in-out infinite",
          }}>

            {/* ── Circuit lines background ── */}
            <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.14, pointerEvents: "none" }}>
              {/* Verticals */}
              {[15, 35, 65, 85].map(x => (
                <line key={x} x1={`${x}%`} y1="0" x2={`${x}%`} y2="100%"
                  stroke="#00d2ff" strokeWidth="0.6" strokeDasharray="8 14"/>
              ))}
              {/* Horizontals */}
              {[18, 42, 70].map(y => (
                <line key={y} x1="0" y1={`${y}%`} x2="100%" y2={`${y}%`}
                  stroke="#00d2ff" strokeWidth="0.6" strokeDasharray="8 14"/>
              ))}
              {/* Dot nodes */}
              {[[15,18],[65,18],[35,42],[85,42],[15,70],[65,70]].map(([x,y],i) => (
                <circle key={i} cx={`${x}%`} cy={`${y}%`} r="3" fill="#00d2ff" opacity="0.9"/>
              ))}
            </svg>

            {/* ── Neon CIRCULAR RING (behind person) ── */}
            <div style={{
              position: "absolute",
              width: 310, height: 310,
              top: "12%", left: "50%",
              transform: "translateX(-50%)",
              borderRadius: "50%",
              background: "transparent",
              border: "2.5px solid transparent",
              backgroundImage: "conic-gradient(from 0deg, #00d2ff, #7b2ff7, #ff2d78, #00d2ff)",
              backgroundOrigin: "border-box",
              WebkitMask: "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "destination-out",
              maskComposite: "exclude",
              boxShadow: "0 0 40px rgba(0,210,255,0.50), 0 0 80px rgba(99,44,238,0.30), inset 0 0 40px rgba(0,210,255,0.08)",
              animation: "ringRotate 10s linear infinite",
            }}/>

            {/* ── Outer ring (static, subtle) ── */}
            <div style={{
              position: "absolute",
              width: 340, height: 340,
              top: "10.5%", left: "50%",
              transform: "translateX(-50%)",
              borderRadius: "50%",
              border: "1px solid rgba(0,210,255,0.18)",
              boxShadow: "0 0 50px rgba(0,210,255,0.18)",
            }}/>

            {/* ── Inner ring glow fill ── */}
            <div style={{
              position: "absolute",
              width: 280, height: 280,
              top: "14.5%", left: "50%",
              transform: "translateX(-50%)",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(99,44,238,0.22) 0%, rgba(0,210,255,0.10) 50%, transparent 80%)",
              boxShadow: "inset 0 0 60px rgba(99,44,238,0.25)",
            }}/>

            {/* ── Person / Avatar (fills the card, no circle crop) ── */}
            <img
              src="/dev-avatar.png"
              alt="Developer Avatar"
              style={{
                position: "absolute",
                bottom: 100,
                left: "50%",
                transform: "translateX(-50%)",
                height: "75%",
                width: "auto",
                objectFit: "contain",
                zIndex: 3,
                filter: "drop-shadow(0 0 30px rgba(0,210,255,0.40)) drop-shadow(0 0 60px rgba(99,44,238,0.25))",
              }}
            />

            {/* ── Holographic platform disc ── */}
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0,
              height: 120, pointerEvents: "none", zIndex: 2,
            }}>
              {/* Main disc glow */}
              <div style={{
                position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)",
                width: "130%", height: 80,
                background: "radial-gradient(ellipse 80% 55% at 50% 100%, rgba(99,44,238,0.75) 0%, rgba(0,210,255,0.30) 45%, transparent 75%)",
                animation: "platformPulse 2.5s ease-in-out infinite",
              }}/>
              {/* Bright center line */}
              <div style={{
                position: "absolute", bottom: 18, left: "50%", transform: "translateX(-50%)",
                width: "60%", height: 3,
                background: "radial-gradient(ellipse 80% 50% at 50% 50%, rgba(0,210,255,0.90) 0%, transparent 75%)",
                borderRadius: "50%",
              }}/>
              {/* Rings */}
              {[95, 72, 50].map((w, i) => (
                <div key={i} style={{
                  position: "absolute", bottom: 10 + i*5, left: "50%", transform: "translateX(-50%)",
                  width: `${w}%`, height: i === 0 ? 16 : 10,
                  border: `0.5px solid rgba(0,210,255,${0.20 - i*0.05})`,
                  borderRadius: "50%",
                }}/>
              ))}
            </div>

            {/* ── Full Stack Developer glass card ── */}
            <div style={{
              position: "absolute", bottom: 110, left: 20, right: 20, zIndex: 5,
              background: "rgba(4, 6, 20, 0.82)",
              border: "1px solid rgba(0,210,255,0.28)",
              borderRadius: 12, padding: "12px 16px",
              backdropFilter: "blur(16px)",
              boxShadow: "0 0 30px rgba(0,210,255,0.10)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 8, flexShrink: 0,
                  background: "rgba(0,210,255,0.14)", border: "1px solid rgba(0,210,255,0.35)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#00d2ff", fontFamily: "monospace", fontSize: 11, fontWeight: 800,
                }}>
                  &lt;/&gt;
                </div>
                <div>
                  <p style={{ margin: 0, color: "white", fontWeight: 700, fontSize: 14, lineHeight: 1.3 }}>Full Stack Developer</p>
                  <p style={{ margin: "2px 0 0", color: "rgba(15,23,42,0.45)", fontSize: 10.5 }}>Building the future, one line of code at a time.</p>
                </div>
              </div>
            </div>

            {/* ── Signature ── */}
            <div style={{
              position: "absolute", bottom: 68, right: 18, zIndex: 6,
              fontFamily: "'Dancing Script', cursive",
              fontSize: 24, fontWeight: 700,
              color: "#ff2d78",
              textShadow: "0 0 24px rgba(255,45,120,0.65), 0 0 50px rgba(255,45,120,0.30)",
              letterSpacing: "0.04em",
              transform: "rotate(-4deg)",
            }}>
              Your Name
            </div>
          </div>

          {/* ── STAT CARDS (right side, overlapping card) ── */}
          <div style={{
            position: "absolute",
            right: 0,
            top: "50%",
            transform: "translateY(-50%)",
            display: "flex", flexDirection: "column", gap: 12,
            width: 192,
          }}>
            {STAT_CARDS.map(s => (
              <div key={s.label} style={{
                background: "rgba(6,9,28,0.82)",
                border: `1.5px solid ${s.color}28`,
                borderRadius: 14,
                padding: "14px 16px",
                backdropFilter: "blur(18px)",
                boxShadow: `0 0 28px ${s.color}14`,
              }}>
                <p style={{ margin: "0 0 4px", fontSize: 10, fontFamily: "monospace", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: s.color }}>
                  {s.label}
                </p>
                <p style={{ margin: "0 0 4px", fontSize: s.value === "Clean Code" ? 18 : 24, fontWeight: 900, color: "white", lineHeight: 1.1 }}>
                  {s.value}
                </p>
                <p style={{ margin: 0, fontSize: 10.5, color: "rgba(15,23,42,0.42)", lineHeight: 1.5 }}>
                  {s.sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── BOTTOM STATS BAR ─────────────────────────────────────────────── */}
      <div style={{ position: "relative", zIndex: 10, padding: "0 48px 24px", display: "flex", alignItems: "center", gap: 24, maxWidth: 1300, margin: "0 auto", width: "100%" }}>
        
        {/* Stats glass bar */}
        <div style={{
          flex: 1,
          display: "flex", alignItems: "center",
          background: "rgba(6,9,28,0.78)",
          border: "1.5px solid rgba(15,23,42,0.08)",
          borderRadius: 18, padding: "18px 32px",
          backdropFilter: "blur(20px)",
          boxShadow: "0 0 50px rgba(0,0,0,0.50)",
          gap: 0,
        }}>
          {BOTTOM_STATS.map((s, i) => (
            <React.Fragment key={s.label}>
              <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 14 }}>
                {/* Icon */}
                <div style={{
                  width: 42, height: 42, borderRadius: 10, flexShrink: 0,
                  background: "rgba(15,23,42,0.05)",
                  border: "1.5px solid rgba(15,23,42,0.10)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: s.code ? 12 : 20,
                  fontFamily: s.code ? "monospace" : "inherit",
                  fontWeight: s.code ? 800 : "normal",
                  color: s.code ? "#00e676" : undefined,
                }}>
                  {s.code ?? s.emoji}
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: 22, fontWeight: 900, color: "white", lineHeight: 1.1 }}>{s.value}</p>
                  <p style={{ margin: "2px 0 0", fontSize: 11, color: "rgba(15,23,42,0.40)", letterSpacing: "0.02em" }}>{s.label}</p>
                </div>
              </div>
              {i < BOTTOM_STATS.length - 1 && (
                <div style={{ width: 1, height: 44, background: "rgba(15,23,42,0.08)", flexShrink: 0, margin: "0 4px" }}/>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Follow me on (outside the bar) */}
        <div style={{ flexShrink: 0 }}>
          <p style={{ margin: "0 0 10px", fontSize: 11, color: "rgba(15,23,42,0.38)", letterSpacing: "0.08em", textTransform: "uppercase" }}>Follow me on</p>
          <div style={{ display: "flex", gap: 8 }}>
            {[
              { Icon: Github,    href: "https://github.com/lavudyaraja" },
              { Icon: Linkedin,  href: "#" },
              { Icon: Twitter,   href: "#" },
            ].map(({ Icon, href }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" style={{
                width: 36, height: 36, borderRadius: 8, display: "flex",
                alignItems: "center", justifyContent: "center",
                background: "rgba(15,23,42,0.06)",
                border: "1px solid rgba(15,23,42,0.12)",
                color: "rgba(15,23,42,0.75)", textDecoration: "none",
                transition: "all 0.2s",
              }}>
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ── SCROLL INDICATOR ─────────────────────────────────────────────── */}
      <div style={{
        position: "relative", zIndex: 10,
        display: "flex", flexDirection: "column", alignItems: "center", paddingBottom: 20, gap: 6,
      }}>
        <div style={{
          width: 30, height: 30, borderRadius: "50%",
          border: "1.5px solid rgba(15,23,42,0.20)",
          display: "flex", alignItems: "center", justifyContent: "center",
          animation: "bounceDown 1.8s ease-in-out infinite",
        }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 4l4 4 4-4" stroke="rgba(15,23,42,0.55)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <span style={{ fontSize: 10, color: "rgba(15,23,42,0.28)", letterSpacing: "0.12em", textTransform: "uppercase" }}>Scroll Down</span>
      </div>
    </div>
  );
}
