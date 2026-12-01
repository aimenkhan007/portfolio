import type { ReactNode } from "react";
import Reveal from "./Reveal";

type Props = {
  id: string;
  /* Two-digit index, e.g. "01". */
  index: string;
  /* Short mono label, e.g. "About". */
  label: string;
  title: string;
  lead?: string;
  children: ReactNode;
  /* Remove the inner padding so children can draw their own shared-border grid. */
  flush?: boolean;
};

/*
  Section = full-width hairline rule, then a 12-column editorial header:
  index + label on the left, heading (and lead) on the right. Children sit
  inside the framed column.
*/
export default function Section({ id, index, label, title, lead, children, flush = false }: Props) {
  return (
    <section id={id} className="scroll-mt-16 border-t border-line">
      <div className="frame">
        <Reveal className="cross grid gap-6 px-5 pt-10 pb-12 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:pt-14 lg:pb-16">
          <div className="flex items-start gap-4 lg:col-span-4">
            <span className="index">({index})</span>
            <span className="label pt-px">{label}</span>
          </div>
          <div className="lg:col-span-8">
            <h2 className="mask max-w-3xl text-3xl font-medium tracking-[-0.03em] text-fg sm:text-4xl lg:text-[3rem] lg:leading-[1.05]">
              <span className="mask-in">{title}</span>
            </h2>
            {lead && <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{lead}</p>}
          </div>
        </Reveal>
        <div className={flush ? "" : "px-5 pb-20 sm:px-8 lg:pb-28"}>{children}</div>
      </div>
    </section>
  );
}
