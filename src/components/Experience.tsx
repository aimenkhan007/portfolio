import { experience } from "@/data/profile";
import Section from "./Section";
import Reveal from "./Reveal";

/* Editorial table: period | role + company | summary + bullets. */
export default function Experience() {
  return (
    <Section id="experience" index="04" label="Experience" title="Where I've worked." flush>
      <ol className="border-t border-line">
        {experience.map((job, i) => (
          <Reveal
            as="li"
            key={`${job.company}-${job.period}`}
            delay={i * 90}
            className="grid gap-4 border-b border-line px-5 py-8 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:py-10"
          >
            <div className="flex items-start gap-4 lg:col-span-4">
              <span className="index">({String(i + 1).padStart(2, "0")})</span>
              <p className="font-mono text-xs tracking-[0.08em] text-fg uppercase">{job.period}</p>
            </div>
            <div className="lg:col-span-8">
              <h3 className="text-xl font-medium tracking-tight text-fg sm:text-2xl">{job.role}</h3>
              <p className="label mt-2">{job.company}</p>
              <p className="mt-5 max-w-2xl text-muted">{job.summary}</p>
              <ul className="mt-5 max-w-2xl space-y-2 text-sm text-muted">
                {job.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-2 size-1 shrink-0 bg-accent" aria-hidden="true" />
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
