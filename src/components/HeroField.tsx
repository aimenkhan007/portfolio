"use client";

import { useEffect, useRef } from "react";

/*
  Dot-matrix field behind the hero. Dots brighten and push away from the
  pointer, and a slow scanline sweeps down the grid. Canvas 2D, runs only
  while the hero is on screen; draws one static frame under reduced motion.
*/
export default function HeroField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const GAP = 28;
    let w = 0, h = 0, dpr = 1, cols = 0, rows = 0;
    let px = -9999, py = -9999;
    let raf = 0, visible = true;
    const t0 = performance.now();

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / GAP) + 1;
      rows = Math.ceil(h / GAP) + 1;
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      const scanY = reduced ? -1 : ((now - t0) / 9000 % 1) * (h + 160) - 80;
      const fg = getComputedStyle(canvas).color; // currentColor from CSS
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * GAP, y = j * GAP;
          const dx = x - px, dy = y - py;
          const d = Math.hypot(dx, dy);
          const near = Math.max(0, 1 - d / 200);
          const scan = Math.max(0, 1 - Math.abs(y - scanY) / 70);
          const a = 0.09 + near * 0.55 + scan * 0.22;
          const push = near * near * 10;
          const ox = d > 0 ? (dx / d) * push : 0;
          const oy = d > 0 ? (dy / d) * push : 0;
          const s = 1 + near * 1.2;
          ctx.globalAlpha = Math.min(1, a);
          ctx.fillStyle = fg;
          ctx.fillRect(x + ox - s / 2, y + oy - s / 2, s, s);
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      draw(now);
      if (visible) raf = requestAnimationFrame(loop);
    };

    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
    };
    const onLeave = () => { px = -9999; py = -9999; };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    if (reduced) {
      draw(performance.now());
    } else {
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); }
      });
      io.observe(canvas);
      if (fine) {
        window.addEventListener("mousemove", onMove, { passive: true });
        document.documentElement.addEventListener("mouseleave", onLeave);
      }
      return () => {
        io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf);
        window.removeEventListener("mousemove", onMove);
        document.documentElement.removeEventListener("mouseleave", onLeave);
      };
    }
    return () => ro.disconnect();
  }, []);

  return <canvas ref={ref} className="field" aria-hidden="true" />;
}
