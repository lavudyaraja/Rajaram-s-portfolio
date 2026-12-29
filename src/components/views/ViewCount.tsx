"use client";

import { Eye } from "lucide-react";
import { useEffect, useState } from "react";

/** The total number of visits. Shows nothing until the counter is connected. */
export default function ViewCount() {
  const [views, setViews] = useState<number | null>(null);
  useEffect(() => {
    const raise = (value: unknown) => { if (typeof value === "number") setViews(old => Math.max(old ?? 0, value)); };
    const listen = (event: Event) => raise((event as CustomEvent).detail);
    window.addEventListener("views", listen);
    fetch("/api/views/").then(response => response.json()).then(data => raise(data.views)).catch(() => undefined);
    return () => window.removeEventListener("views", listen);
  }, []);
  if (!views) return null;
  return <p className="inline-flex items-center gap-2 font-medium text-slate-600"><Eye size={16} aria-hidden="true" />{views.toLocaleString("en-IN")} {views === 1 ? "view" : "views"}</p>;
}
