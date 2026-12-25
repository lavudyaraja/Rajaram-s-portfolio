"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

export type Shape = "leaf" | "network" | "device" | "database";
type Point = { x: number; y: number; tone: number };

const COUNT = 1500;
const SIZE = 240;
const TONES = ["163,230,53", "56,189,248", "251,146,60", "226,232,240"];

function draw(shape: Shape, g: CanvasRenderingContext2D) {
  const tone = (value: number, alpha = 1) => `rgba(${TONES[value]},${alpha})`;
  g.lineCap = "round";
  g.lineJoin = "round";
  if (shape === "leaf") {
    g.translate(120, 120); g.rotate(0.55);
    g.beginPath(); g.moveTo(0, -104); g.bezierCurveTo(78, -58, 72, 48, 0, 92); g.bezierCurveTo(-72, 48, -78, -58, 0, -104);
    g.fillStyle = tone(0); g.fill();
    g.globalCompositeOperation = "destination-out"; g.lineWidth = 5;
    g.beginPath(); g.moveTo(0, -88); g.lineTo(0, 92);
    for (const y of [-46, -10, 26]) { g.moveTo(0, y + 16); g.lineTo(44, y - 12); g.moveTo(0, y + 16); g.lineTo(-44, y - 12); }
    g.stroke(); g.globalCompositeOperation = "source-over";
    g.beginPath(); g.moveTo(0, 96); g.lineTo(0, 114); g.lineWidth = 6; g.strokeStyle = tone(0); g.stroke();
    // The hot spot a Grad-CAM heatmap would show.
    g.globalCompositeOperation = "source-atop"; g.fillStyle = tone(2);
    g.beginPath(); g.arc(26, -18, 24, 0, Math.PI * 2); g.fill();
  } else if (shape === "network") {
    const layers = [[30, [60, 120, 180]], [90, [36, 92, 148, 204]], [150, [36, 92, 148, 204]], [210, [90, 150]]] as const;
    g.lineWidth = 1.6; g.strokeStyle = tone(3);
    layers.slice(0, -1).forEach(([x, ys], i) => ys.forEach(y => layers[i + 1][1].forEach(next => { g.beginPath(); g.moveTo(x, y); g.lineTo(layers[i + 1][0], next); g.stroke(); })));
    layers.forEach(([x, ys], i) => ys.forEach(y => { g.fillStyle = tone(i === 3 ? 0 : 1); g.beginPath(); g.arc(x, y, 13, 0, Math.PI * 2); g.fill(); }));
  } else if (shape === "device") {
    g.strokeStyle = tone(3); g.lineWidth = 7; g.beginPath(); g.roundRect(66, 10, 108, 220, 20); g.stroke();
    g.fillStyle = tone(3); g.fillRect(104, 22, 32, 6);
    g.fillStyle = tone(1);
    // A QR code: scan, pay, print.
    for (const [x, y] of [[84, 48], [130, 48], [84, 94]]) { g.fillRect(x, y, 26, 26); g.clearRect(x + 6, y + 6, 14, 14); g.fillRect(x + 9, y + 9, 8, 8); }
    for (const [x, y] of [[116, 52], [118, 68], [116, 84], [130, 94], [146, 88], [140, 108], [118, 108], [100, 82]]) g.fillRect(x, y, 9, 9);
    g.fillStyle = tone(0); g.beginPath(); g.roundRect(84, 172, 72, 26, 13); g.fill();
    g.fillStyle = tone(3); g.fillRect(84, 138, 72, 5); g.fillRect(84, 151, 46, 5);
  } else {
    [44, 104, 164].forEach((y, i) => {
      g.fillStyle = tone(i === 0 ? 0 : 1);
      g.beginPath(); g.ellipse(120, y, 78, 21, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = tone(3); g.lineWidth = 5;
      g.beginPath(); g.moveTo(42, y + 9); g.lineTo(42, y + 34); g.ellipse(120, y + 34, 78, 21, 0, Math.PI, 0, true); g.lineTo(198, y + 9); g.stroke();
    });
  }
}

function sample(shape: Shape): Point[] {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIZE;
  const g = canvas.getContext("2d", { willReadFrequently: true });
  if (!g) return [];
  draw(shape, g);
  const { data } = g.getImageData(0, 0, SIZE, SIZE);
  const palette = TONES.map(value => value.split(",").map(Number));
  const found: Point[] = [];
  for (let y = 0; y < SIZE; y += 2) for (let x = 0; x < SIZE; x += 2) {
    const i = (y * SIZE + x) * 4;
    if (data[i + 3] < 130) continue;
    let tone = 0, best = Infinity;
    palette.forEach(([r, gr, b], index) => {
      const distance = Math.abs(data[i] - r) + Math.abs(data[i + 1] - gr) + Math.abs(data[i + 2] - b);
      if (distance < best) { best = distance; tone = index; }
    });
    found.push({ x: x / SIZE, y: y / SIZE, tone });
  }
  // A fixed stride spreads the dots evenly and gives the same picture each time.
  return Array.from({ length: COUNT }, (_, i) => found[Math.floor((i * 0.61803398875 % 1) * found.length)]);
}

export default function ParticleMorph({ shape, className }: { shape: Shape; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const goal = useRef<Shape>(shape);
  const retarget = useRef<(() => void) | null>(null);
  const inView = useInView(canvas, { amount: 0.1 });
  const reducedMotion = useReducedMotion();

  useEffect(() => { goal.current = shape; retarget.current?.(); }, [shape]);

  useEffect(() => {
    const element = canvas.current;
    const g = element?.getContext("2d");
    if (!element || !g || !inView) return;
    const cache = new Map<Shape, Point[]>();
    const get = (name: Shape) => { if (!cache.has(name)) cache.set(name, sample(name)); return cache.get(name) ?? []; };
    let target = get(goal.current);
    if (!target.length || !target[0]) return;
    const dots = target.map((point, i) => {
      const angle = i * 2.39996, radius = 0.25 + (i % 97) / 200;
      return reducedMotion ? { x: point.x, y: point.y, vx: 0, vy: 0 } : { x: 0.5 + Math.cos(angle) * radius, y: 0.5 + Math.sin(angle) * radius, vx: 0, vy: 0 };
    });
    const pointer = { x: -9, y: -9 };
    let frame = 0, side = 0, left = 0, top = 0;

    function paint(time: number) {
      if (!g || !element) return;
      g.clearRect(0, 0, element.width, element.height);
      const dot = Math.max(1.1, side / 230);
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i], p = target[i];
        if (reducedMotion) { d.x = p.x; d.y = p.y; }
        else {
          const sway = Math.sin(time / 1400 + i * 0.7) * 0.0022;
          const ease = 0.018 + (i % 11) * 0.0022;
          d.vx = (d.vx + (p.x + sway - d.x) * ease) * 0.84;
          d.vy = (d.vy + (p.y + sway - d.y) * ease) * 0.84;
          const dx = d.x - pointer.x, dy = d.y - pointer.y, near = dx * dx + dy * dy;
          if (near < 0.012 && near > 0) { const push = (0.012 - near) * 0.28 / Math.sqrt(near); d.vx += dx * push; d.vy += dy * push; }
          d.x += d.vx; d.y += d.vy;
        }
        g.fillStyle = `rgba(${TONES[p.tone]},${0.62 + (i % 5) * 0.09})`;
        g.beginPath(); g.arc(left + d.x * side, top + d.y * side, dot * (0.75 + (i % 3) * 0.2), 0, Math.PI * 2); g.fill();
      }
      if (!reducedMotion) frame = requestAnimationFrame(paint);
    }
    function resize() {
      if (!element) return;
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      const box = element.getBoundingClientRect();
      element.width = Math.round(box.width * ratio);
      element.height = Math.round(box.height * ratio);
      side = Math.min(element.width, element.height) * 0.92;
      left = (element.width - side) / 2; top = (element.height - side) / 2;
      if (reducedMotion) paint(0);
    }
    function move(event: PointerEvent) {
      if (!element || event.pointerType === "touch") return;
      const box = element.getBoundingClientRect(), ratio = element.width / box.width;
      pointer.x = ((event.clientX - box.left) * ratio - left) / side;
      pointer.y = ((event.clientY - box.top) * ratio - top) / side;
    }
    const leave = () => { pointer.x = pointer.y = -9; };
    retarget.current = () => { target = get(goal.current); if (reducedMotion) paint(0); };
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();
    element.addEventListener("pointermove", move);
    element.addEventListener("pointerleave", leave);
    if (!reducedMotion) frame = requestAnimationFrame(paint);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      retarget.current = null;
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerleave", leave);
    };
  }, [inView, reducedMotion]);

  return <canvas ref={canvas} className={className} aria-hidden="true" />;
}
