"use client";

import { useRef, type MouseEvent } from "react";

/*
  The name split into letters. Each letter rises out of the line's mask with a
  small stagger on load, and letters near the pointer get heavier (Geist is a
  variable font). Fine pointers only; static under reduced motion (CSS).
*/
export default function KineticName({ text, baseDelay = 60 }: { text: string; baseDelay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const enabled = useRef<boolean | null>(null);

  function onMove(e: MouseEvent<HTMLSpanElement>) {
    const el = ref.current;
    if (!el) return;
    if (enabled.current === null) {
      enabled.current =
        window.matchMedia("(hover: hover) and (pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    if (!enabled.current) return;
    for (const letter of el.querySelectorAll<HTMLElement>(".k-letter")) {
      const r = letter.getBoundingClientRect();
      const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      const w = 500 + Math.max(0, 1 - d / 220) * 300;
      letter.style.fontVariationSettings = `"wght" ${w.toFixed(0)}`;
    }
  }

  function onLeave() {
    ref.current?.querySelectorAll<HTMLElement>(".k-letter").forEach((l) => (l.style.fontVariationSettings = ""));
  }

  return (
    <span ref={ref} className="mask k-shift-l" onMouseMove={onMove} onMouseLeave={onLeave}>
      {/* Assistive tech and crawlers read this; the animated letters below are hidden from them. */}
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split("").map((ch, i) => (
          <span key={i} className="k-letter mask-in inline-block" style={{ "--delay": `${baseDelay + i * 35}ms` } as React.CSSProperties}>
            {ch === " " ? "\u00A0" : ch}
          </span>
        ))}
      </span>
    </span>
  );
}
