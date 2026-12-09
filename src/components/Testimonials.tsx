import { testimonials } from "@/data/testimonials";
import Section from "./Section";
import Reveal from "./Reveal";

/* Renders nothing until src/data/testimonials.ts has at least one real quote. */
export default function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <Section id="testimonials" index="—" label="Clients" title="What clients say." flush>
      <ul className="grid border-t border-line md:grid-cols-2">
        {testimonials.map((t, i) => (
          <Reveal as="li" key={t.name + i} delay={i * 60} className="cell flex flex-col justify-between gap-8 p-6 sm:p-8">
            <blockquote className="text-lg leading-relaxed text-fg">“{t.quote}”</blockquote>
            <p className="text-sm">
              <span className="block font-medium text-fg">{t.name}</span>
              <span className="text-muted">{t.role}</span>
              {t.source && (
                <a href={t.source.href} target="_blank" rel="noreferrer" className="link label mt-2 block w-fit hover:text-fg">
                  {t.source.label} ↗
                </a>
              )}
            </p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
