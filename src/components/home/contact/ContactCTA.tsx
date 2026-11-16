"use client";

import {
  Mail, Phone, MessageCircle, Calendar,
  Github, Linkedin, Twitter, Youtube, Briefcase,
  ArrowUpRight, MapPin, Clock, CheckCircle,
  Zap, Terminal, Send, ChevronRight,
  Globe, Copy, ExternalLink, Coffee,
  Users, Code2, GitCommit, Star
} from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { PROFILE } from "@/data/profile";
import { portfolioBody, portfolioDisplay } from "@/lib/fonts";
import styles from "./ContactCTA.module.css";

// ─── Data ─────────────────────────────────────────────────────────────────────

const CONTACT_METHODS = [
  {
    id: "email",
    icon: Mail,
    label: "Email",
    value: "codeml862@gmail.com",
    subtext: "Preferred channel · Reply within 24h",
    href: "mailto:codeml862@gmail.com",
    accent: "text-lime-700",
    border: "border-lime-500/20",
    bg: "bg-lime-500/8",
    hoverBorder: "hover:border-lime-500/40",
    copyable: true,
  },
  {
    id: "phone",
    icon: Phone,
    label: "Phone",
    value: "+91 70932 21536",
    subtext: "Calls & SMS welcome",
    href: "tel:+917093221536",
    accent: "text-sky-700",
    border: "border-sky-500/20",
    bg: "bg-sky-500/8",
    hoverBorder: "hover:border-sky-500/40",
    copyable: true,
  },
  {
    id: "whatsapp",
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat on WhatsApp",
    subtext: "Instant · End-to-end encrypted",
    href: "https://wa.me/917093221536?text=Hi%20Rajaram%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect!",
    accent: "text-emerald-700",
    border: "border-emerald-500/20",
    bg: "bg-emerald-500/8",
    hoverBorder: "hover:border-emerald-500/40",
    copyable: false,
  },
  {
    id: "schedule",
    icon: Calendar,
    label: "Schedule a Call",
    value: "Book via Calendly",
    subtext: "Pick a time that works for you",
    href: "https://calendly.com/raja",
    accent: "text-violet-700",
    border: "border-violet-500/20",
    bg: "bg-violet-500/8",
    hoverBorder: "hover:border-violet-500/40",
    copyable: false,
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function ContactCTA() {
  const [copied, setCopied]         = useState<string | null>(null);
  const [clock,  setClock]          = useState("");

  // Live clock
  useEffect(() => {
    const tick = () =>
      setClock(new Date().toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit" }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const copy = (value: string, id: string) => {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(id);
      setTimeout(() => setCopied(null), 2000);
    });
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className={`bg-white text-slate-900 ${portfolioBody.className}`}>

      {/* Glow blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-60 right-0 w-[500px] h-[500px] rounded-full bg-lime-500/4 blur-3xl" />
        <div className="absolute bottom-0 -left-60 w-[500px] h-[500px] rounded-full bg-sky-500/4  blur-3xl" />
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-14 py-12 space-y-5">

        {/* ══════════════════════════════════════════
            ROW 1 — Headline + status card
        ══════════════════════════════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

          {/* Giant headline — 2 cols */}
          <div className="lg:col-span-2 bg-slate-50 border border-slate-200 rounded-3xl p-8 md:p-12 flex flex-col justify-between min-h-[260px] relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-lime-500/0 via-lime-500/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />

            <div className="flex items-center gap-3">
              <div className="h-px w-8 bg-lime-400" />
              <span className="text-[11px] text-slate-600 font-semibold tracking-[0.09em] uppercase">05 — Contact</span>
            </div>

            <div>
              <h2 id="contact-heading" className={`${styles.heading} ${portfolioDisplay.className}`}>
                Let's build<br />
                <span>something great.</span>
              </h2>
              <p className="text-slate-500 text-sm mt-5 max-w-lg leading-7">
                Have a project, a role, or just want to talk tech? 
                Pick a channel and reach out — I respond within 24 hours.
              </p>
            </div>
          </div>

          {/* Status card — 1 col */}
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-7 flex flex-col justify-between gap-5">
            {/* Availability indicator */}
            <div>
              <div className="flex items-center justify-between mb-5 pb-5 border-b border-slate-200">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime-400 opacity-50" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-lime-400" />
                  </span>
                  <span className="text-[11px] text-lime-700 uppercase font-semibold tracking-[0.09em]">Available</span>
                </div>
                <span className="text-[11px] text-slate-500 tabular-nums">{clock}</span>
              </div>

              <div className="space-y-2.5">
                {[
                  { ic: MapPin,  t: "Delhi, IN"             },
                  { ic: Globe,   t: "Remote / Hybrid / On-site" },
                  { ic: Coffee,  t: "Immediate start possible"  },
                  { ic: Clock,   t: "Replies within 24h"        },
                ].map(({ ic: Ic, t }) => (
                  <div key={t} className="flex items-center gap-2.5">
                    <Ic size={12} className="text-slate-500 shrink-0" />
                    <span className="text-[11px] text-slate-600">{t}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Primary CTA */}
            <div className="flex flex-col gap-2">
              <a href="mailto:codeml862@gmail.com"
                className="group flex items-center justify-center gap-2 h-11 bg-lime-400 hover:bg-lime-300 text-black text-sm font-semibold rounded-xl transition-all duration-200 hover:-translate-y-px hover:shadow-xl hover:shadow-lime-400/25">
                <Mail size={14} />
                Email Me Now
                <ArrowUpRight size={13} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <Link href="/hireme"
                className="group flex items-center justify-center gap-2 h-11 border border-slate-200 hover:border-lime-500/30 hover:bg-lime-500/5 text-slate-700 hover:text-slate-900 text-sm font-medium rounded-xl transition-all duration-200">
                <Zap size={13} className="text-slate-600 group-hover:text-lime-700 transition-colors" />
                Why Hire Me
                <ChevronRight size={12} className="text-slate-500 group-hover:text-lime-700 transition-colors" />
              </Link>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════
            ROW 2 — 4 contact method cards
        ══════════════════════════════════════════ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CONTACT_METHODS.map(({ id, icon: Ic, label, value, subtext, href, accent, border, bg, hoverBorder, copyable }) => (
            <div key={id} className={`group bg-slate-50 border border-slate-200 ${hoverBorder} rounded-2xl p-6 flex flex-col gap-4 transition-all duration-200 hover:-translate-y-1`}>
              {/* Icon */}
              <div className={`w-10 h-10 rounded-xl ${bg} border ${border} flex items-center justify-center`}>
                <Ic size={16} className={accent} />
              </div>

              {/* Label + value */}
              <div className="flex-1">
                <p className="text-[11px] text-slate-600 uppercase font-semibold tracking-[0.09em] mb-1">{label}</p>
                <p className={`font-semibold text-sm text-slate-900 leading-tight mb-1.5`}>{value}</p>
                <p className="text-[11px] text-slate-500 leading-5">{subtext}</p>
              </div>

              {/* Actions */}
              <div className="flex gap-2 mt-auto">
                <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                  className={`group/btn flex-1 flex items-center justify-center gap-1.5 h-9 ${bg} border ${border} ${accent} rounded-xl text-xs font-semibold transition-all duration-200 hover:opacity-80`}>
                  {href.startsWith("http") ? <ExternalLink size={11} /> : <ArrowUpRight size={11} />}
                  Open
                </a>
                {copyable && (
                  <button
                    onClick={() => copy(value, id)}
                    className="w-9 h-9 bg-slate-100 border border-slate-200 hover:border-slate-300 rounded-xl flex items-center justify-center text-slate-600 hover:text-slate-900 transition-all duration-200"
                    title="Copy">
                    {copied === id
                      ? <CheckCircle size={12} className="text-lime-700" />
                      : <Copy size={12} />
                    }
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* ══════════════════════════════════════════
            ROW 4 — Full-width CTA split banner
        ══════════════════════════════════════════ */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">

            {/* Left — message */}
            <div className="p-8 md:p-12 flex flex-col justify-between gap-8 border-b lg:border-b-0 lg:border-r border-slate-200">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="h-px w-8 bg-lime-400" />
                  <span className="text-[11px] text-slate-600 uppercase font-semibold tracking-[0.09em]">Start a Conversation</span>
                </div>
                <h3 className={`${styles.subheading} ${portfolioDisplay.className}`}>
                  Have a project<br />
                  <span>in mind?</span>
                </h3>
                <p className="text-slate-500 text-sm leading-7 max-w-sm">
                  Whether it's an ML system, a full-stack product, or a tough engineering
                  problem — I'm ready to dig in. Let's talk through it.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a href="mailto:codeml862@gmail.com"
                  className="group flex items-center gap-2 bg-lime-400 hover:bg-lime-300 text-black font-semibold text-sm px-6 py-3 rounded-xl transition-all duration-200 hover:-translate-y-px hover:shadow-xl hover:shadow-lime-400/25">
                  <Mail size={14} />
                  Send an Email
                  <ArrowUpRight size={13} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a href="https://wa.me/917093221536" target="_blank" rel="noreferrer"
                  className="group flex items-center gap-2 border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 text-sm font-medium px-6 py-3 rounded-xl transition-all duration-200 hover:bg-slate-100">
                  <MessageCircle size={14} className="text-slate-600 group-hover:text-emerald-700 transition-colors" />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Right — quick facts */}
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <span className="text-[11px] text-slate-600 uppercase font-semibold tracking-[0.09em] mb-6">What to expect</span>
              <div className="space-y-3">
                {[
                  "Reply within 24 hours — always",
                  "Clear communication from day one",
                  "I ask the right questions upfront",
                  "Honest about timelines and trade-offs",
                  "You'll see work before the deadline",
                  "No ghost, no ghost revisions",
                  "Available across time zones",
                  "Code you can read, extend & maintain",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 group">
                    <div className="w-5 h-5 rounded-md bg-lime-400/10 border border-lime-500/25 flex items-center justify-center shrink-0 transition-colors group-hover:bg-lime-400/20">
                      <CheckCircle size={11} className="text-lime-700" />
                    </div>
                    <span className="text-slate-500 group-hover:text-slate-900 text-sm transition-colors">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
