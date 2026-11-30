import type { ReactNode } from "react";

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  children: ReactNode;
  className?: string;
};

/* Standard page section: numbered eyebrow, heading, optional lead, content. */
export default function Section({ id, eyebrow, title, lead, children, className = "" }: Props) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 sm:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl" data-reveal>
          <p className="mb-3 font-mono text-sm text-accent">{eyebrow}</p>
          <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{title}</h2>
          {lead && <p className="mt-4 text-lg text-muted">{lead}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
