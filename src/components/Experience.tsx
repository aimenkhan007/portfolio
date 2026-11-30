import { experience } from "@/data/profile";
import Section from "./Section";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="04 — Experience" title="Where I've worked.">
      <ol className="relative ml-2 border-l border-line pl-8 sm:ml-4">
        {experience.map((job) => (
          <li key={`${job.company}-${job.period}`} className="relative pb-12 last:pb-0" data-reveal>
            <span
              className="absolute top-1.5 -left-[2.3rem] size-3 rounded-full border-2 border-canvas bg-accent shadow-md shadow-accent/40"
              aria-hidden="true"
            />
            <p className="font-mono text-xs text-accent">{job.period}</p>
            <h3 className="mt-1 text-xl font-semibold text-fg">
              {job.role} <span className="text-muted">· {job.company}</span>
            </h3>
            <p className="mt-2 text-muted">{job.summary}</p>
            <ul className="mt-4 space-y-2 text-muted">
              {job.bullets.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="mt-2.5 size-1 shrink-0 rounded-full bg-line-strong" aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
