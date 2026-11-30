import type { ReactNode } from "react";
import Reveal from "./Reveal";

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  children: ReactNode;
  className?: string;
  /* Put the lead beside the heading on wide screens (default: below it). */
  split?: boolean;
};

/* Standard page section: eyebrow, heading, optional lead, content. */
export default function Section({ id, eyebrow, title, lead, children, className = "", split = false }: Props) {
  return (
    <section id={id} className={`scroll-mt-24 py-24 sm:py-32 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal className={`mb-14 ${split ? "grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end" : "max-w-2xl"}`}>
          <div>
            <p className="eyebrow mb-4">{eyebrow}</p>
            <h2 className="text-3xl font-semibold tracking-[-0.02em] text-fg sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">{title}</h2>
          </div>
          {lead && <p className={`text-lg text-muted ${split ? "lg:pb-1" : "mt-5"}`}>{lead}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
