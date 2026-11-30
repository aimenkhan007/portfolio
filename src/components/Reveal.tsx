"use client";

import { useEffect, useState, type FormEventHandler, type ReactNode } from "react";

type Props = {
  /* Element to render. Defaults to a div. */
  as?: "div" | "li" | "ul" | "ol" | "aside" | "form" | "section";
  /* Stagger in ms; pass index * 70 for items in a list. */
  delay?: number;
  className?: string;
  children?: ReactNode;
  onSubmit?: FormEventHandler<HTMLFormElement>;
};

/*
  Fades its element in once it scrolls into view. React owns the class and the
  delay, so the server HTML and the hydrated tree always match. Reduced motion
  is handled in CSS ([data-reveal] is simply visible there).
*/
export default function Reveal({ as: Tag = "div", delay = 0, className = "", children, onSubmit }: Props) {
  const [node, setNode] = useState<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [node]);

  return (
    <Tag
      ref={setNode}
      data-reveal=""
      /* Only the form variant wires this; widened so the union of tags accepts it. */
      onSubmit={onSubmit as FormEventHandler<HTMLElement> | undefined}
      className={`${className} ${visible ? "is-visible" : ""}`.trim()}
      style={{ "--delay": `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}
