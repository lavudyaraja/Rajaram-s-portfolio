"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const plain = (path: string) => path.replace(/\/+$/, "") || "/";

/** Section links scroll as usual, but the address stays "/" instead of "/#projects". */
export default function CleanAddress() {
  const path = usePathname();

  useEffect(() => {
    function click(event: MouseEvent) {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest?.<HTMLAnchorElement>("a[href*='#']");
      if (!link || link.target === "_blank" || link.origin !== location.origin || plain(link.pathname) !== plain(location.pathname)) return;
      const section = document.getElementById(decodeURIComponent(link.hash.slice(1)));
      if (!section) return;
      event.preventDefault();
      section.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      // Keyboard and screen reader users carry on from the section.
      if (!section.hasAttribute("tabindex")) section.setAttribute("tabindex", "-1");
      section.focus({ preventScroll: true });
    }
    document.addEventListener("click", click, true);
    return () => document.removeEventListener("click", click, true);
  }, []);

  // Arriving with a section name: let the jump happen, then tidy the address.
  useEffect(() => {
    let timer = 0;
    function tidy() {
      window.clearTimeout(timer);
      if (location.hash) timer = window.setTimeout(() => history.replaceState(history.state, "", location.pathname + location.search), 900);
    }
    tidy();
    window.addEventListener("hashchange", tidy);
    return () => { window.clearTimeout(timer); window.removeEventListener("hashchange", tidy); };
  }, [path]);

  return null;
}
