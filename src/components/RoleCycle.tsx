"use client";

import { useEffect, useState } from "react";

/*
  Cycles through phrases with the masked rise. The first phrase is server-
  rendered (it is the real job title, so it is what crawlers read); later
  phrases animate in with no intro delay. Stays on the first under reduced motion.
*/
export default function RoleCycle({ phrases, every = 2800 }: { phrases: string[]; every?: number }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (phrases.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const intro = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--intro")) || 0;
    let id = 0;
    const start = window.setTimeout(() => {
      id = window.setInterval(() => setIndex((i) => (i + 1) % phrases.length), every);
    }, intro + every);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
  }, [phrases.length, every]);

  const vars: Record<string, string> = index === 0 ? { "--delay": "180ms" } : { "--delay": "0ms", "--intro": "0ms" };

  return (
    <span className="mask k-shift-r mt-3 block text-muted lg:mt-4" aria-live="off">
      <span key={index} className="mask-in" style={vars as React.CSSProperties}>
        {phrases[index]}
      </span>
    </span>
  );
}
