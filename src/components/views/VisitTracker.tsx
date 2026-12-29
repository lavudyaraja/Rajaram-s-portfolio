"use client";

import { useEffect } from "react";

const OWNER = "site-owner";

/**
 * Reports one visit per browser session. Rajaram opens the site once with ?owner=on
 * in each of his browsers, and that browser is never counted again (?owner=off undoes it).
 */
export default function VisitTracker() {
  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      const owner = url.searchParams.get("owner");
      if (owner === "on") localStorage.setItem(OWNER, "1");
      if (owner === "off") localStorage.removeItem(OWNER);
      if (owner) { url.searchParams.delete("owner"); window.history.replaceState(window.history.state, "", url); }
      if (localStorage.getItem(OWNER) || sessionStorage.getItem("visited") || navigator.webdriver) return;
      // Work on this computer is not a visit.
      if (/^(localhost|127\.|192\.168\.|100\.)/.test(url.hostname)) return;
      sessionStorage.setItem("visited", "1");
    } catch { return; }
    fetch("/api/views/", { method: "POST" })
      .then(response => response.json())
      .then(({ views }) => window.dispatchEvent(new CustomEvent("views", { detail: views })))
      .catch(() => undefined);
  }, []);
  return null;
}
