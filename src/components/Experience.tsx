import { experience } from "@/data/profile";
import Section from "./Section";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="04 — Experience" title="Where I've worked.">
      <ol className="relative">
        {/* Vertical line through the timeline nodes */}
        <span className="absolute top-2 bottom-2 left-[5px] w-px bg-line md:left-[calc(11rem+5px)]" aria-hidden="true" />

        {experience.map((job, i) => (
          <Reveal as="li" key={`${job.company}-${job.period}`} delay={i * 90} className="relative grid gap-4 pb-12 pl-8 last:pb-0 md:grid-cols-[11rem_1fr] md:gap-8 md:pl-0">
            <span
              className="absolute top-1.5 left-0 size-[11px] rounded-full border-2 border-canvas bg-accent shadow-[0_0_0_3px_color-mix(in_oklab,var(--accent)_25%,transparent)] md:left-[11rem]"
              aria-hidden="true"
            />
            <p className="font-mono text-xs leading-6 tracking-wide text-accent uppercase md:text-right md:pr-8">{job.period}</p>

            <div className="panel rounded-xl p-6 sm:p-7">
              <h3 className="text-xl font-semibold tracking-tight text-fg">{job.role}</h3>
              <p className="mt-1 text-sm text-muted">{job.company}</p>
              <p className="mt-4 text-muted">{job.summary}</p>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                {job.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-accent/70" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
