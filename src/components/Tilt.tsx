"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /* Maximum rotation in degrees. */
  max?: number;
  perspective?: number;
  /* Scale applied while hovered. */
  scale?: number;
};

/*
  Mouse-tracking 3D tilt. Children with translateZ() float at different depths.
  Only active on fine pointers with motion allowed; otherwise it's a plain div.
*/
export default function Tilt({ children, className = "", max = 10, perspective = 1000, scale = 1 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  /* null = not checked yet; checked on first mouse move, which only fires on pointer devices anyway. */
  const enabled = useRef<boolean | null>(null);

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    if (enabled.current === null) {
      enabled.current =
        window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    if (!enabled.current) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.classList.add("is-tilting");
    el.style.transform = `perspective(${perspective}px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg) scale(${scale})`;
  }

  function onLeave() {
    const el = ref.current;
    if (!el) return;
    el.classList.remove("is-tilting");
    el.style.transform = "";
  }

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className={`tilt ${className}`}>
      {children}
    </div>
  );
}
