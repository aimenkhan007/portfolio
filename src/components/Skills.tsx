import { skills } from "@/data/profile";
import Section from "./Section";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="06 — Technology"
      title="The engineering stack."
      lead="Organised the way a product is built: interface, mobile, backend, data and infrastructure, and the practices that keep it reliable."
      split
    >
      <div className="panel divide-y divide-line overflow-hidden rounded-xl">
        {skills.map((group, gi) => (
          <Reveal key={group.title} delay={gi * 60} className="grid gap-4 p-6 md:grid-cols-[14rem_1fr] md:gap-8 sm:p-7">
            <div className="flex items-baseline gap-3 md:block">
              <span className="font-mono text-xs text-accent">0{gi + 1}</span>
              <h3 className="font-semibold text-fg md:mt-2">{group.title}</h3>
            </div>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-muted sm:grid-cols-3">
              {group.items.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="size-1 shrink-0 rounded-full bg-accent/60" aria-hidden="true" />
                  <span className="transition-colors hover:text-fg">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
