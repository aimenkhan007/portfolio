"use client";

import { useEffect, useRef, useState } from "react";

/*
  Counts from 0 to `value` once the element is on screen. The final value is
  server-rendered, so there is nothing to mismatch on hydration.
*/
export default function CountUp({ value, duration = 1200, pad = 2, delay = 0 }: { value: number; duration?: number; pad?: number; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now() + delay;
        const step = (now: number) => {
          const t = Math.min(1, Math.max(0, (now - start) / duration));
          const eased = 1 - Math.pow(1 - t, 3);
          setShown(Math.round(value * eased));
          if (t < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration, delay]);

  return (
    <span ref={ref} className="tabular-nums">
      {String(shown).padStart(pad, "0")}
    </span>
  );
}
