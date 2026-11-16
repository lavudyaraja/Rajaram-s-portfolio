"use client";

import { useEffect, useRef } from "react";
import styles from "./footer.module.css";

type Pixel = { x: number; y: number; color: string; size: number; phase: number; light: number };

export default function PixelPortrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const image = new window.Image();
    let disposed = false;
    let frame = 0;
    let visible = false;
    let start = 0;
    let lastPointer = 0;
    let lastDraw = 0;
    let pixels: Pixel[] = [];
    const pointer = { x: -1000, y: -1000 };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const width = 360;
    const height = 450;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * scale;
    canvas.height = height * scale;
    context.scale(scale, scale);

    function draw(now: number) {
      frame = 0;
      if (disposed || !visible || document.hidden || !context) return;
      const animated = !reduced.matches;
      if (animated && now - lastDraw < 1000 / 30) {
        frame = requestAnimationFrame(draw);
        return;
      }
      lastDraw = now;
      const reveal = animated ? Math.min(1, (now - start) / 1100) : 1;
      const force = animated ? Math.max(0, 1 - (now - lastPointer) / 1400) : 0;
      const time = animated ? now / 1000 : 0;
      const lightPosition = ((time * 45) % (height + 140)) - 70;
      context.clearRect(0, 0, width, height);
      for (const pixel of pixels) {
        const dx = pixel.x - pointer.x;
        const dy = pixel.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        const influence = Math.max(0, 1 - distance / 85) * force;
        const scatter = (1 - reveal) ** 3;
        const waveX = animated ? Math.sin(pixel.y * .025 + time * 1.4) * 2.4 + Math.cos(pixel.x * .02 - time) * 1.3 : 0;
        const waveY = animated ? Math.cos(pixel.x * .024 + time * 1.1) * 1.8 : 0;
        const ripple = Math.sin(distance * .09 - time * 7) * influence * 9;
        const x = pixel.x + waveX + Math.cos(pixel.phase) * scatter * 55 - dy * influence * .32 + dx / (distance || 1) * ripple;
        const y = pixel.y + waveY + Math.sin(pixel.phase) * scatter * 55 + dx * influence * .32 + dy / (distance || 1) * ripple;
        context.globalAlpha = .45 + reveal * .55;
        const band = animated ? Math.exp(-((pixel.y - lightPosition + Math.sin(pixel.x * .018 + time) * 30) ** 2) / 1400) : 0;
        const light = Math.min(1, band * .8 + influence);
        context.fillStyle = light > .08 ? `rgb(${Math.round(65 + pixel.light * .5 + light * 75)},${Math.round(55 + pixel.light * .43 + light * 90)},${Math.round(85 + pixel.light * .6 + light * 70)})` : pixel.color;
        if (light > .7 && pixel.phase > 5.9) {
          context.shadowColor = "#a6b6e8";
          context.shadowBlur = 5;
        }
        context.fillRect(x, y, pixel.size, pixel.size);
        context.shadowBlur = 0;
      }
      context.globalAlpha = 1;
      if (animated) frame = requestAnimationFrame(draw);
    }
    function schedule() {
      if (!frame && visible) frame = requestAnimationFrame(draw);
    }
    function move(event: PointerEvent) {
      if (reduced.matches) return;
      const bounds = canvas!.getBoundingClientRect();
      pointer.x = (event.clientX - bounds.left) / bounds.width * width;
      pointer.y = (event.clientY - bounds.top) / bounds.height * height;
      lastPointer = performance.now();
      schedule();
    }
    const observer = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      if (visible) {
        if (!start) start = performance.now();
        if (pixels.length) schedule();
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });
    observer.observe(canvas);
    image.onload = () => {
      if (disposed) return;
      const sample = document.createElement("canvas");
      sample.width = width;
      sample.height = height;
      const sampleContext = sample.getContext("2d");
      if (!sampleContext) return;
      const ratio = Math.max(width / image.width, height / image.height);
      sampleContext.drawImage(image, (width - image.width * ratio) / 2, 0, image.width * ratio, image.height * ratio);
      const data = sampleContext.getImageData(0, 0, width, height).data;
      pixels = [];
      for (let y = 0; y < height; y += 3) {
        for (let x = 0; x < width; x += 3) {
          const offset = (y * width + x) * 4;
          const r = data[offset], g = data[offset + 1], b = data[offset + 2];
          // The source portrait has a near-white backdrop; omit its brightest samples.
          if (Math.min(r, g, b) > 232 || !data[offset + 3]) continue;
          const light = (r + g + b) / 3;
          const hash = ((x * 73 + y * 37) % 101) / 101;
          // Deep violet and slate retain contrast against the white footer.
          const brightness = Math.min(170, 25 + light * .57);
          pixels.push({ x, y, color: light > 155 ? `rgb(${brightness * .9},${brightness * .78},${brightness})` : `rgb(${brightness * .64},${brightness * .62},${Math.min(170, brightness * 1.1)})`, size: 1.2 + hash * 1.2, phase: hash * Math.PI * 2, light });
        }
      }
      start = performance.now();
      schedule();
    };
    canvas.addEventListener("pointermove", move);
    reduced.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    image.src = "/Rajaimage.jpg";
    return () => {
      disposed = true;
      image.onload = null;
      observer.disconnect();
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointermove", move);
      reduced.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, []);

  return <figure className={styles.portrait}>
    <canvas ref={canvasRef} className={styles.canvas} role="img" aria-label="Pixel portrait of Rajaram Lavudya" />
    <figcaption><span>RAJARAM LAVUDYA</span><span>ENGINEER & BUILDER</span></figcaption>
  </figure>;
}
