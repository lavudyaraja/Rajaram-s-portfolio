"use client";

import { useEffect } from "react";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Plays an entrance on headings and [data-reveal] elements the first time they
 * scroll into view. Everything is visible by default, so the page still reads
 * without JavaScript or with reduced motion.
 */
export default function MotionLayer() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        const element = entry.target as HTMLElement;
        if (element.dataset.reveal === "shot") {
          element.animate([{ clipPath: "inset(14% 8% 14% 8% round 18px)" }, { clipPath: "inset(0 0 0 0 round 0px)" }], { duration: 1000, easing: EASE });
          element.querySelector("img")?.animate([{ transform: "scale(1.14)" }, { transform: "scale(1)" }], { duration: 1300, easing: EASE });
        } else {
          element.animate([{ opacity: 0, transform: "translateY(26px)", filter: "blur(7px)" }, { opacity: 1, transform: "none", filter: "blur(0)" }], { duration: 750, easing: EASE });
        }
      }
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll("main h2, main [data-reveal]").forEach(element => {
      if (element.getBoundingClientRect().top > window.innerHeight) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);
  return null;
}
