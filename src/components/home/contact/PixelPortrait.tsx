"use client";

import { useEffect, useRef } from "react";
import styles from "./ContactCTA.module.css";

// Same palette as the particles in the Skills section: shirt, hair, and skin.
const TONES: Record<number, string> = { 0: "#a3e635", 1: "#38bdf8", 3: "#e2e8f0" };

/**
 * Rajaram's photo as particles. /portrait.bin holds the photo already reduced to
 * dots: grid width, grid height, then x, y, tone for each dot. The visitor's
 * browser never downloads or processes the photo itself.
 */
export default function PixelPortrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const g = canvas?.getContext("2d");
    if (!canvas || !g) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const abort = new AbortController();
    const pointer = { x: -9, y: -9 };
    let frame = 0, visible = false, requested = false;
    let cols = 1, rows = 1, side = 0, left = 0, top = 0;
    let homeX = new Float32Array(0), homeY = homeX, x = homeX, y = homeX, vx = homeX, vy = homeX;
    const groups = new Map<number, number[]>();

    function step(time: number) {
      const still = reduced.matches;
      for (let i = 0; i < x.length; i++) {
        if (still) { x[i] = homeX[i]; y[i] = homeY[i]; continue; }
        const sway = Math.sin(time / 1500 + homeX[i] * 7 + homeY[i] * 5) * 0.0026;
        const pull = 0.014 + (i % 13) * 0.0019;
        vx[i] = (vx[i] + (homeX[i] + sway - x[i]) * pull) * 0.85;
        vy[i] = (vy[i] + (homeY[i] + sway - y[i]) * pull) * 0.85;
        const dx = x[i] - pointer.x, dy = y[i] - pointer.y, near = dx * dx + dy * dy;
        if (near < 0.02 && near > 0) {
          const push = (0.02 - near) * 0.24 / Math.sqrt(near);
          vx[i] += dx * push; vy[i] += dy * push;
        }
        x[i] += vx[i]; y[i] += vy[i];
      }
    }
    function paint(time: number) {
      frame = 0;
      if (!g || !canvas || !x.length) return;
      step(time);
      g.clearRect(0, 0, canvas.width, canvas.height);
      const dot = side / cols * 0.4;
      groups.forEach((members, tone) => {
        g.fillStyle = TONES[tone];
        g.beginPath();
        for (const i of members) {
          const px = left + x[i] * side, py = top + y[i] * side, r = dot * (0.82 + (i % 4) * 0.09);
          g.moveTo(px + r, py);
          g.arc(px, py, r, 0, Math.PI * 2);
        }
        g.fill();
      });
      if (!reduced.matches && visible) frame = requestAnimationFrame(paint);
    }
    const wake = () => { if (!frame && visible && x.length) frame = requestAnimationFrame(paint); };

    async function load() {
      const response = await fetch("/portrait.bin", { signal: abort.signal });
      if (!response.ok) return;
      const data = new Uint8Array(await response.arrayBuffer());
      cols = data[0]; rows = data[1];
      const count = Math.floor((data.length - 2) / 3);
      homeX = new Float32Array(count); homeY = new Float32Array(count);
      vx = new Float32Array(count); vy = new Float32Array(count);
      x = new Float32Array(count); y = new Float32Array(count);
      for (let i = 0; i < count; i++) {
        homeX[i] = (data[2 + i * 3] + 0.5) / cols;
        homeY[i] = (data[3 + i * 3] + 0.5) / cols;
        const tone = data[4 + i * 3];
        if (!groups.has(tone)) groups.set(tone, []);
        groups.get(tone)?.push(i);
        // Start as a loose cloud, then gather into the face.
        const angle = i * 2.39996, radius = 0.2 + (i % 101) / 130;
        x[i] = 0.5 + Math.cos(angle) * radius; y[i] = 0.6 + Math.sin(angle) * radius;
      }
      resize();
    }
    function resize() {
      if (!canvas) return;
      const box = canvas.getBoundingClientRect(), ratio = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(box.width * ratio);
      canvas.height = Math.round(box.height * ratio);
      side = Math.min(canvas.width, canvas.height * cols / rows);
      left = (canvas.width - side) / 2;
      top = canvas.height - side * rows / cols;
      wake();
    }
    function move(event: PointerEvent) {
      if (!canvas || !side) return;
      const box = canvas.getBoundingClientRect(), ratio = canvas.width / box.width;
      pointer.x = ((event.clientX - box.left) * ratio - left) / side;
      pointer.y = ((event.clientY - box.top) * ratio - top) / side;
    }
    // A click or tap blows the dots apart; the springs bring the face back.
    function burst(event: MouseEvent) {
      if (!canvas || !side || reduced.matches) return;
      const box = canvas.getBoundingClientRect(), ratio = canvas.width / box.width;
      const cx = ((event.clientX - box.left) * ratio - left) / side, cy = ((event.clientY - box.top) * ratio - top) / side;
      for (let i = 0; i < x.length; i++) {
        const dx = x[i] - cx, dy = y[i] - cy, away = Math.hypot(dx, dy) || 1;
        const kick = 0.045 / (0.35 + away) * (0.5 + (i % 7) / 7);
        vx[i] += dx / away * kick; vy[i] += dy / away * kick;
      }
      wake();
    }
    const leave = () => { pointer.x = pointer.y = -9; };

    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !requested) { requested = true; load().catch(() => undefined); }
      wake();
    }, { rootMargin: "120px" });
    const sized = new ResizeObserver(resize);
    seen.observe(canvas);
    sized.observe(canvas);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("click", burst);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointercancel", leave);
    reduced.addEventListener("change", wake);
    return () => {
      abort.abort();
      cancelAnimationFrame(frame);
      seen.disconnect();
      sized.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("click", burst);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointercancel", leave);
      reduced.removeEventListener("change", wake);
    };
  }, []);

  return <figure className={styles.portrait}>
    <canvas ref={canvasRef} className={styles.canvas} role="img" aria-label="Portrait of Rajaram Lavudya, drawn with particles" />
  </figure>;
}
